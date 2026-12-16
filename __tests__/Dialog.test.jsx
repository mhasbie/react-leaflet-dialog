import React, { createContext, createRef } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, render, screen, waitFor } from '@testing-library/react';
import L from 'leaflet';
import Dialog from '../src/Dialog';

vi.mock('react-leaflet', () => ({
	useMap: () => global.__leafletTestMap
}));

vi.mock('leaflet-dialog', () => ({}));

vi.mock('leaflet', () => {
	const leafletMock = {
		control: {
			dialog: vi.fn()
		}
	};
	return {
		...leafletMock,
		default: leafletMock
	};
});

describe('Dialog', () => {
	let control;
	let map;
	let contentHost;

	beforeEach(() => {
		contentHost = document.createElement('div');
		document.body.appendChild(contentHost);
		map = {
			on: vi.fn(),
			off: vi.fn()
		};
		global.__leafletTestMap = map;

		control = {
			setContent: vi.fn(function (content) {
				if (typeof content === 'string') {
					contentHost.innerHTML = content;
				} else {
					while (contentHost.firstChild) {
						contentHost.removeChild(contentHost.firstChild);
					}
					contentHost.appendChild(content);
				}
				return this;
			}),
			getElement: vi.fn(() => ({ style: { visibility: '' } })),
			addTo: vi.fn(function () { return this; }),
			remove: vi.fn(function () { return this; }),
			open: vi.fn(function () { return this; }),
			close: vi.fn(function () { return this; }),
			destroy: vi.fn(function () { return this; }),
			setLocation: vi.fn(function () { return this; }),
			setSize: vi.fn(function () { return this; }),
			lock: vi.fn(function () { return this; }),
			unlock: vi.fn(function () { return this; }),
			freeze: vi.fn(function () { return this; }),
			unfreeze: vi.fn(function () { return this; }),
			hideClose: vi.fn(function () { return this; }),
			showClose: vi.fn(function () { return this; }),
			hideResize: vi.fn(function () { return this; }),
			showResize: vi.fn(function () { return this; })
		};
		L.control.dialog.mockReset();
		L.control.dialog.mockReturnValue(control);
	});

	afterEach(async () => {
		await act(async () => {
			cleanup();
			await new Promise((resolve) => queueMicrotask(resolve));
		});
		document.body.innerHTML = '';
		delete global.__leafletTestMap;
	});

	it('creates and removes the Leaflet dialog control and event handlers', () => {
		const { unmount } = render(<Dialog />);

		expect(L.control.dialog).toHaveBeenCalled();
		expect(L.control.dialog).toHaveBeenCalledWith(expect.objectContaining({
			size: [300, 300],
			minSize: [100, 100],
			maxSize: [350, 350],
			anchor: [250, 250],
			position: 'topleft',
			initOpen: true
		}));
		expect(control.addTo).toHaveBeenCalledWith(map);

		unmount();
		expect(control.remove).toHaveBeenCalled();
		expect(map.off.mock.calls.map(([eventName]) => eventName).sort())
			.toEqual(map.on.mock.calls.map(([eventName]) => eventName).sort());
	});

	it('does not let the Leaflet control mutate array options', () => {
		const options = {
			size: [320, 240],
			minSize: [80, 90],
			maxSize: [420, 430],
			anchor: [25, 35]
		};
		const { rerender } = render(<Dialog {...options} />);
		const controlOptions = L.control.dialog.mock.calls[0][0];

		Object.keys(options).forEach((key) => {
			expect(controlOptions[key]).toEqual(options[key]);
			expect(controlOptions[key]).not.toBe(options[key]);
		});

		controlOptions.anchor[0] = 100;
		controlOptions.size[0] = 400;
		rerender(<Dialog {...options} />);

		expect(options.anchor).toEqual([25, 35]);
		expect(options.size).toEqual([320, 240]);
		expect(L.control.dialog).toHaveBeenCalledTimes(1);
	});

	it('renders empty and multiple children without a single-child invariant', async () => {
		const { rerender } = render(
			<Dialog ref={createRef()} id="dialog1" />
		);

		expect(L.control.dialog).toHaveBeenCalled();

		rerender(
			<Dialog>
				<div>First child</div>
				<div>Second child</div>
			</Dialog>
		);

		await waitFor(() => {
			expect(screen.getByText('First child')).toBeTruthy();
			expect(screen.getByText('Second child')).toBeTruthy();
		});
	});

	it('renders React content and forwards imperative methods', () => {
		const ref = createRef();
		render(
			<Dialog ref={ref} id="testDialog">
				<div>Dialog content</div>
			</Dialog>
		);

		expect(screen.getByText('Dialog content')).toBeTruthy();
		expect(ref.current.leafletElement).toBe(control);

		act(() => {
			ref.current.open();
			ref.current.close();
			ref.current.setLocation([10, 20]);
			ref.current.setSize([200, 150]);
		});

		expect(control.open).toHaveBeenCalled();
		expect(control.close).toHaveBeenCalled();
		expect(control.setLocation).toHaveBeenCalledWith([10, 20]);
		expect(control.setSize).toHaveBeenCalledWith([200, 150]);

		act(() => {
			ref.current.destroy();
			ref.current.lock();
			ref.current.unlock();
			ref.current.freeze();
			ref.current.unfreeze();
			ref.current.hideClose();
			ref.current.showClose();
			ref.current.hideResize();
			ref.current.showResize();
		});

		expect(control.destroy).toHaveBeenCalled();
		expect(control.lock).toHaveBeenCalled();
		expect(control.unlock).toHaveBeenCalled();
		expect(control.freeze).toHaveBeenCalled();
		expect(control.unfreeze).toHaveBeenCalled();
		expect(control.hideClose).toHaveBeenCalled();
		expect(control.showClose).toHaveBeenCalled();
		expect(control.hideResize).toHaveBeenCalled();
		expect(control.showResize).toHaveBeenCalled();
	});

	it('preserves React context for dialog children', () => {
		const DialogContext = createContext('default context');

		render(
			<DialogContext.Provider value="provided context">
				<Dialog>
					<DialogContext.Consumer>
						{(value) => <div>{value}</div>}
					</DialogContext.Consumer>
				</Dialog>
			</DialogContext.Provider>
		);

		expect(screen.getByText('provided context')).toBeTruthy();
	});

	it('renders string content through setContent', () => {
		const ref = createRef();
		render(<Dialog ref={ref} />);

		act(() => {
			ref.current.setContent('<strong>New content</strong>');
		});

		expect(control.setContent).toHaveBeenCalledWith(
			expect.stringContaining('<strong>New content</strong>')
		);
	});

	it('updates React content and removes it when children are cleared', async () => {
		const { rerender } = render(
			<Dialog><div>First content</div></Dialog>
		);

		expect(screen.getByText('First content')).toBeTruthy();

		rerender(<Dialog><div>Updated content</div></Dialog>);
		await waitFor(() => {
			expect(screen.queryByText('First content')).toBeNull();
			expect(screen.getByText('Updated content')).toBeTruthy();
		});

		rerender(<Dialog>Plain text content</Dialog>);
		await waitFor(() => {
			expect(screen.getByText('Plain text content')).toBeTruthy();
		});

		rerender(<Dialog />);
		await waitFor(() => {
			expect(screen.queryByText('Plain text content')).toBeNull();
		});
	});

	it('keeps the dialog closed when React content updates', async () => {
		const { rerender } = render(<Dialog><div>Before update</div></Dialog>);
		control.getElement.mockReturnValue({ style: { visibility: 'hidden' } });
		control.close.mockClear();

		rerender(<Dialog><div>After update</div></Dialog>);
		await waitFor(() => {
			expect(screen.getByText('After update')).toBeTruthy();
		});

		expect(control.close).toHaveBeenCalledTimes(1);
	});

	it('recreates the Leaflet control when options change', () => {
		const { rerender } = render(<Dialog position="topleft" />);
		rerender(<Dialog position="bottomright" />);

		expect(L.control.dialog).toHaveBeenNthCalledWith(1, expect.objectContaining({
			anchor: [250, 250],
			position: 'topleft'
		}));
		expect(L.control.dialog).toHaveBeenNthCalledWith(2, expect.objectContaining({
			anchor: [250, 250],
			position: 'bottomright'
		}));
		expect(control.remove).toHaveBeenCalledTimes(1);
	});

	it('uses updated event callbacks without recreating the control', () => {
		const firstOnOpened = vi.fn();
		const secondOnOpened = vi.fn();
		const { rerender } = render(<Dialog onOpened={firstOnOpened} />);
		const openedHandler = map.on.mock.calls.find(
			([eventName]) => eventName === 'dialog:opened'
		)[1];

		rerender(<Dialog onOpened={secondOnOpened} />);

		const event = { type: 'dialog:opened' };
		openedHandler(event);
		expect(firstOnOpened).not.toHaveBeenCalled();
		expect(secondOnOpened).toHaveBeenCalledWith(event);
		expect(L.control.dialog).toHaveBeenCalledTimes(1);
	});

	it('forwards every supported dialog event to its matching callback', () => {
		const bindings = [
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
		const props = Object.fromEntries(
			bindings.map(([, propName]) => [propName, vi.fn()])
		);

		render(<Dialog {...props} />);

		bindings.forEach(([eventName, propName]) => {
			const handler = map.on.mock.calls.find(
				([registeredEvent]) => registeredEvent === eventName
			)[1];
			const event = { type: eventName };

			expect(handler).toEqual(expect.any(Function));
			act(() => handler(event));
			expect(props[propName]).toHaveBeenCalledWith(event);
		});
	});

	it('defers React content cleanup until control teardown completes', async () => {
		const { unmount } = render(<Dialog><div>Unmounted content</div></Dialog>);

		expect(screen.getByText('Unmounted content')).toBeTruthy();

		await act(async () => {
			unmount();
			await new Promise((resolve) => queueMicrotask(resolve));
		});

		expect(screen.queryByText('Unmounted content')).toBeNull();
		expect(control.remove).toHaveBeenCalled();
	});

});
