import React, { useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { MapContainer } from 'react-leaflet';
import Dialog from '../../dist/index.js';

function App() {
	const dialogRef = useRef(null);
	const reportEvent = (name) => {
		document.querySelector('[data-testid="dialog-event"]').textContent = name;
	};

	return <>
		<div className="controls">
			<button onClick={() => dialogRef.current.open()}>Open dialog</button>
			<button onClick={() => dialogRef.current.close()}>Close dialog</button>
			<button onClick={() => dialogRef.current.setContent(
				<div data-testid="updated-content">Updated dialog content</div>
			)}>Update content</button>
			<output data-testid="dialog-event">none</output>
		</div>
		<MapContainer
			center={[0, 0]}
			zoom={2}
			minZoom={1}
			maxZoom={5}
			className="map"
		>
			<Dialog
				ref={dialogRef}
				size={[240, 180]}
				minSize={[100, 100]}
				maxSize={[400, 350]}
				onOpened={() => reportEvent('opened')}
				onClosed={() => reportEvent('closed')}
				onUpdated={() => reportEvent('updated')}
			>
				<div data-testid="dialog-content">Dialog content</div>
			</Dialog>
		</MapContainer>
	</>;
}

createRoot(document.getElementById('root')).render(<App />);
