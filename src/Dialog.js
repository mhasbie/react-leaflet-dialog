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
	const rootRef = useRef(null);
	const propsRef = useRef(props);
	const pendingContentRef = useRef(null);
	const scheduledContentRef = useRef(false);
	const contentRevisionRef = useRef(0);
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

	const commitContent = (content, control, revision) => {
		if (contentRevisionRef.current !== revision || controlRef.current !== control) return;
		const wasHidden = control.getElement?.()?.style.visibility === 'hidden';
		const setContent = (value) => {
			control.setContent(value);
			if (wasHidden) control.close();
		};

		if (typeof content === 'string') {
			setContent(
				`<div id="${containerIdRef.current}">${content}</div>`
			);
			return;
		}

		setContent(
			`<div id="${containerIdRef.current}"></div>`
		);
		const container = document.getElementById(containerIdRef.current);
		if (container && content != null) {
			rootRef.current = createRoot(container);
			rootRef.current.render(Children.only(content));
		}
	};

	const renderContent = (content) => {
		const control = controlRef.current;
		if (!control) return;

		const revision = ++contentRevisionRef.current;
		if (rootRef.current) {
			const root = rootRef.current;
			rootRef.current = null;
			pendingContentRef.current = { content, control, revision };
			if (!scheduledContentRef.current) {
				scheduledContentRef.current = true;
				queueMicrotask(() => {
					root.unmount();
					scheduledContentRef.current = false;
					const pending = pendingContentRef.current;
					pendingContentRef.current = null;
					if (pending) {
						commitContent(pending.content, pending.control, pending.revision);
					}
				});
			}
			return;
		}

		if (scheduledContentRef.current) {
			pendingContentRef.current = { content, control, revision };
			return;
		}

		commitContent(content, control, revision);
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
		const control = L.control.dialog({
			...getDefaultOptions(),
			...options
		}).setContent(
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
			contentRevisionRef.current += 1;
			pendingContentRef.current = null;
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
