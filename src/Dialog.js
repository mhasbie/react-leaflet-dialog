import React, { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet-dialog';
import 'leaflet-dialog/Leaflet.Dialog.css';

const EVENT_BINDINGS = [
	['dialog:opened', 'onOpened'],
	['dialog:closed', 'onClosed'],
	['dialog:destroyed', 'onDestroyed'],
	['dialog:locked', 'onLocked'],
	['dialog:unlocked', 'onUnlocked'],
	['dialog:frozen', 'onFrozen'],
	['dialog:unfrozen', 'onUnfrozen'],
	['dialog:updated', 'onUpdated'],
	['dialog:resizestart', 'onResizeStart'],
	['dialog:resizing', 'onResizing'],
	['dialog:resizeend', 'onResizeEnd'],
	['dialog:movestart', 'onMoveStart'],
	['dialog:moving', 'onMoving'],
	['dialog:moveend', 'onMoveEnd'],
	['dialog:closehidden', 'onCloseHidden'],
	['dialog:closeshown', 'onCloseShown'],
	['dialog:resizehidden', 'onResizeHidden'],
	['dialog:resizeshown', 'onResizeShown']
];

function generateId() {
	return (Math.random() * 1e20).toString(36);
}

function getDefaultOptions() {
	return {
		size: [300, 300],
		minSize: [100, 100],
		maxSize: [350, 350],
		anchor: [250, 250],
		position: 'topleft',
		initOpen: true
	};
}

const Dialog = forwardRef(function Dialog(props, ref) {
	const map = useMap();
	const controlRef = useRef(null);
	const propsRef = useRef(props);
	const idRef = useRef(props.id || generateId());
	const containerIdRef = useRef(`dialog-contents-${idRef.current}`);
	const [contentContainer, setContentContainer] = useState(null);
	const [renderedContent, setRenderedContent] = useState(props.children);
	propsRef.current = props;

	const renderContent = (content) => setRenderedContent(content);

	const getControl = () => controlRef.current;

	useImperativeHandle(ref, () => ({
		open: () => getControl()?.open(),
		close: () => getControl()?.close(),
		destroy: () => getControl()?.destroy(),
		setContent: renderContent,
		setLocation: (anchor) => getControl()?.setLocation(anchor),
		setSize: (size) => getControl()?.setSize(size),
		lock: () => getControl()?.lock(),
		unlock: () => getControl()?.unlock(),
		freeze: () => getControl()?.freeze(),
		unfreeze: () => getControl()?.unfreeze(),
		hideClose: () => getControl()?.hideClose(),
		showClose: () => getControl()?.showClose(),
		hideResize: () => getControl()?.hideResize(),
		showResize: () => getControl()?.showResize(),
		get leafletElement() {
			return getControl();
		}
	}), []);

	const {
		id,
		children,
		onOpened,
		onClosed,
		onDestroyed,
		onLocked,
		onUnlocked,
		onFrozen,
		onUnfrozen,
		onUpdated,
		onResizeStart,
		onResizing,
		onResizeEnd,
		onMoveStart,
		onMoving,
		onMoveEnd,
		onCloseHidden,
		onCloseShown,
		onResizeHidden,
		onResizeShown,
		...options
	} = props;

	delete options.leaflet;
	const optionKey = JSON.stringify(options);

	useEffect(() => {
		const controlOptions = {
			...getDefaultOptions(),
			...options
		};
		['size', 'minSize', 'maxSize', 'anchor'].forEach((key) => {
			if (Array.isArray(controlOptions[key])) {
				controlOptions[key] = [...controlOptions[key]];
			}
		});
		const control = L.control.dialog(controlOptions);
		const container = document.createElement('div');
		container.id = containerIdRef.current;
		control.setContent(container);
		controlRef.current = control;
		control.addTo(map);
		setContentContainer(container);

		const handlers = {};
		EVENT_BINDINGS.forEach(([eventName, propName]) => {
			handlers[eventName] = (event) => {
				const handler = propsRef.current[propName];
				if (typeof handler === 'function') handler(event);
			};
			map.on(eventName, handlers[eventName]);
		});

		return () => {
			EVENT_BINDINGS.forEach(([eventName]) => {
				map.off(eventName, handlers[eventName]);
			});
			control.remove();
			controlRef.current = null;
		};
		// Recreate only when Leaflet dialog options change.
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [map, optionKey]);

	useEffect(() => {
		setRenderedContent(children);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [children]);

	useEffect(() => {
		const control = controlRef.current;
		if (!control || !contentContainer) return;

		const wasHidden = control.getElement?.()?.style.visibility === 'hidden';
		control.setContent(
			typeof renderedContent === 'string'
				? `<div id="${containerIdRef.current}">${renderedContent}</div>`
				: contentContainer
		);
		if (wasHidden) control.close();
	}, [contentContainer, renderedContent]);

	if (!contentContainer || renderedContent == null || typeof renderedContent === 'string') {
		return null;
	}

	return createPortal(renderedContent, contentContainer);
});

export default Dialog;
