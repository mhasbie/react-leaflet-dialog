import React, { createRef } from 'react';
import { act, render, screen } from '@testing-library/react';
import L from 'leaflet';
import Dialog from '../src/Dialog';

jest.mock('react-leaflet', () => ({
	useMap: () => global.__leafletTestMap
}));

jest.mock('leaflet-dialog', () => ({}));

jest.mock('leaflet', () => ({
	control: {
		dialog: jest.fn()
	}
}));

describe('Dialog', () => {
	let control;
	let map;

	beforeEach(() => {
		map = {
			on: jest.fn(),
			off: jest.fn()
		};
		global.__leafletTestMap = map;

		control = {
			setContent: jest.fn(function (content) {
				const match = typeof content === 'string'
					? content.match(/id="([^"]+)"/)
					: null;
				if (match) {
					let container = document.getElementById(match[1]);
					if (!container) {
						container = document.createElement('div');
						container.id = match[1];
					}
					container.innerHTML = content
						.replace(/^<div[^>]*>/, '')
						.replace(/<\/div>$/, '');
					document.body.appendChild(container);
				}
				return this;
			}),
			addTo: jest.fn(function () { return this; }),
			remove: jest.fn(function () { return this; }),
			open: jest.fn(function () { return this; }),
			close: jest.fn(function () { return this; }),
			destroy: jest.fn(function () { return this; }),
			setLocation: jest.fn(function () { return this; }),
			setSize: jest.fn(function () { return this; }),
			lock: jest.fn(function () { return this; }),
			unlock: jest.fn(function () { return this; }),
			freeze: jest.fn(function () { return this; }),
			unfreeze: jest.fn(function () { return this; }),
			hideClose: jest.fn(function () { return this; }),
			showClose: jest.fn(function () { return this; }),
			hideResize: jest.fn(function () { return this; }),
			showResize: jest.fn(function () { return this; })
		};
		L.control.dialog.mockReset();
		L.control.dialog.mockReturnValue(control);
	});

	afterEach(() => {
		document.body.innerHTML = '';
		delete global.__leafletTestMap;
	});

	it('creates and removes the Leaflet dialog control', () => {
		const { unmount } = render(<Dialog />);

		expect(L.control.dialog).toHaveBeenCalled();
		expect(control.addTo).toHaveBeenCalledWith(map);

		unmount();
		expect(control.remove).toHaveBeenCalled();
	});

	it('renders React node content and exposes imperative methods', () => {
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

	it('registers and propagates dialog events', () => {
		const onOpened = jest.fn();
		render(<Dialog onOpened={onOpened} />);

		expect(map.on).toHaveBeenCalledWith('dialog:opened', expect.any(Function));
		const openedHandler = map.on.mock.calls.find(
			([eventName]) => eventName === 'dialog:opened'
	)[1];

		const event = { type: 'dialog:opened' };
		openedHandler(event);
		expect(onOpened).toHaveBeenCalledWith(event);
	});
});
