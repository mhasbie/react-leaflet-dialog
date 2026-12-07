import React, { Children, forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { createRoot } from 'react-dom/client';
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

const Dialog = forwardRef(function Dialog(props, ref) {
	const map = useMap();
	const controlRef = useRef(null);
	const rootRef = useRef(null);
	const propsRef = useRef(props);
	const idRef = useRef(props.id || generateId());
	const containerIdRef = useRef(`dialog-contents-${idRef.current}`);
	propsRef.current = props;

	const clearReactContent = (deferUnmount = false) => {
		if (rootRef.current) {
			const root = rootRef.current;
			if (deferUnmount) {
				queueMicrotask(() => root.unmount());
			} else {
				root.unmount();
			}
			rootRef.current = null;
		}
	};

	const renderContent = (content) => {
		clearReactContent();
		if (!controlRef.current) return;

		if (typeof content === 'string') {
			controlRef.current.setContent(
				`<div id="${containerIdRef.current}">${content}</div>`
			);
			return;
		}

		controlRef.current.setContent(
			`<div id="${containerIdRef.current}"></div>`
		);
		const container = document.getElementById(containerIdRef.current);
		if (container && content != null) {
			rootRef.current = createRoot(container);
			rootRef.current.render(Children.only(content));
		}
	};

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
		const control = L.control.dialog(options).setContent(
			`<div id="${containerIdRef.current}"></div>`
		);
		controlRef.current = control;
		control.addTo(map);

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
			clearReactContent(true);
			control.remove();
			controlRef.current = null;
		};
		// Recreate only when Leaflet dialog options change.
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [map, optionKey]);

	useEffect(() => {
		renderContent(children);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [children]);

	return null;
});

export default Dialog;
