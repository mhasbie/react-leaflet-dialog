import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { MapContainer, TileLayer } from 'react-leaflet';

const DEFAULT_OPTIONS = {
	position: 'topleft',
	size: [300, 300],
	minSize: [100, 100],
	maxSize: [350, 350],
	anchor: [250, 250],
	initOpen: true
};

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

const USAGE_EXAMPLE = `import { useRef } from 'react';
import { MapContainer, TileLayer } from 'react-leaflet';
import Dialog from 'react-leaflet-dialog';

function MapWithDialog() {
  const dialogRef = useRef(null);

  return (
    <MapContainer center={[2.938926, 101.483459]} zoom={12}>
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; OpenStreetMap contributors"
      />
      <Dialog
        ref={dialogRef}
        position="topleft"
        size={[300, 240]}
        minSize={[100, 100]}
        maxSize={[500, 500]}
        anchor={[250, 250]}
        initOpen
        onOpened={(event) => console.log('Dialog opened', event)}
        onClosed={(event) => console.log('Dialog closed', event)}
      >
        <h2>Dialog content</h2>
        <p>React content is rendered inside the Leaflet dialog.</p>
      </Dialog>
    </MapContainer>
  );
}`;

function App() {
	const dialogRef = useRef(null);
	const [Dialog, setDialog] = useState(null);
	const [dialogLoadError, setDialogLoadError] = useState('');
	const [options, setOptions] = useState(DEFAULT_OPTIONS);
	const [appliedOptions, setAppliedOptions] = useState(DEFAULT_OPTIONS);
	const [dialogKey, setDialogKey] = useState(0);
	const [dialogContent, setDialogContent] = useState('Content updated through the ref API.');
	const [events, setEvents] = useState([]);
	const [destroyed, setDestroyed] = useState(false);
	const controlsDisabled = !Dialog || destroyed;
	const demoDialogContent = useMemo(() => (
		<div>
			<h2>Dialog content</h2>
			<p>Drag the grabber to move this dialog, or use the resize handle.</p>
		</div>
	), []);

	useEffect(() => {
		let active = true;
		import('react-leaflet-dialog')
			.then((module) => {
				if (active) setDialog(() => module.default);
			})
			.catch((error) => {
				console.error('Failed to load react-leaflet-dialog.', error);
				if (active) setDialogLoadError(error.message || String(error));
			});

		return () => {
			active = false;
		};
	}, []);

	const applyOptions = (event) => {
		event.preventDefault();
		setAppliedOptions({
			...options,
			size: [...options.size],
			minSize: [...options.minSize],
			maxSize: [...options.maxSize],
			anchor: [...options.anchor]
		});
		setDialogKey((current) => current + 1);
		setDestroyed(false);
		setEvents([]);
	};

	const resetOptions = () => {
		setOptions(DEFAULT_OPTIONS);
		setAppliedOptions(DEFAULT_OPTIONS);
		setDialogKey((current) => current + 1);
		setDestroyed(false);
		setEvents([]);
	};

	const updateOption = (event) => {
		const { name, type, value, checked } = event.target;
		setOptions((current) => ({
			...current,
			[name]: type === 'checkbox' ? checked : value
		}));
	};

	const updateArrayOption = (name, index, event) => {
		const value = Number(event.target.value);
		setOptions((current) => ({
			...current,
			[name]: current[name].map((item, itemIndex) => (
				itemIndex === index ? value : item
			))
		}));
	};

	const logEvent = (name, event) => {
		const detail = {};
		if (event.latlng) {
			detail.latlng = { lat: event.latlng.lat, lng: event.latlng.lng };
		}
		if (event.size) detail.size = event.size;
		if (event.anchor) detail.anchor = event.anchor;

		setEvents((current) => [{
			time: new Date().toLocaleTimeString(),
			name,
			detail
		}, ...current]);

		if (name === 'dialog:destroyed') setDestroyed(true);
	};

	const eventHandlers = EVENT_BINDINGS.reduce((handlers, [name, prop]) => {
		handlers[prop] = (event) => logEvent(name, event);
		return handlers;
	}, {});

	const applyDialogContent = () => {
		dialogRef.current?.setContent(
			<div>
				<h2>Dialog content</h2>
				<p>{dialogContent || 'Content updated through the ref API.'}</p>
			</div>
		);
	};

	return (
		<>
			<section id="demo" className="row mb-4">
				<div className="col-md-8 mb-4">
					<div className="card h-100">
						<div className="card-body">
							<div className="d-flex justify-content-between align-items-center mb-3">
								<h2 className="h4 mb-0">Interactive demo</h2>
								<button type="button" className="btn btn-sm btn-outline-info" onClick={resetOptions}>
									<i className="fa fa-undo"></i> Reset
								</button>
							</div>
							{dialogLoadError ? (
								<div className="alert alert-warning" role="alert">
									Unable to load the dialog component. The react-leaflet-dialog@3.0.0 import is a placeholder until that package version is published. {dialogLoadError}
								</div>
							) : !Dialog ? (
								<div className="alert alert-info" role="status">Loading the dialog component...</div>
							) : null}
							<div className="dialog-actions mb-3" aria-label="Dialog controls">
								<button type="button" className="btn btn-sm btn-primary" disabled={controlsDisabled} onClick={() => dialogRef.current?.open()}>Open</button>
								<button type="button" className="btn btn-sm btn-primary" disabled={controlsDisabled} onClick={() => dialogRef.current?.close()}>Close</button>
								<button type="button" className="btn btn-sm btn-outline-secondary" disabled={controlsDisabled} onClick={() => dialogRef.current?.lock()}>Lock</button>
								<button type="button" className="btn btn-sm btn-outline-secondary" disabled={controlsDisabled} onClick={() => dialogRef.current?.unlock()}>Unlock</button>
								<button type="button" className="btn btn-sm btn-outline-secondary" disabled={controlsDisabled} onClick={() => dialogRef.current?.freeze()}>Freeze</button>
								<button type="button" className="btn btn-sm btn-outline-secondary" disabled={controlsDisabled} onClick={() => dialogRef.current?.unfreeze()}>Unfreeze</button>
								<button type="button" className="btn btn-sm btn-outline-secondary" disabled={controlsDisabled} onClick={() => dialogRef.current?.hideClose()}>Hide close</button>
								<button type="button" className="btn btn-sm btn-outline-secondary" disabled={controlsDisabled} onClick={() => dialogRef.current?.showClose()}>Show close</button>
								<button type="button" className="btn btn-sm btn-outline-secondary" disabled={controlsDisabled} onClick={() => dialogRef.current?.hideResize()}>Hide resize</button>
								<button type="button" className="btn btn-sm btn-outline-secondary" disabled={controlsDisabled} onClick={() => dialogRef.current?.showResize()}>Show resize</button>
								<button type="button" className="btn btn-sm btn-outline-secondary" disabled={controlsDisabled} onClick={() => dialogRef.current?.setLocation(appliedOptions.anchor)}>Set location</button>
								<button type="button" className="btn btn-sm btn-outline-secondary" disabled={controlsDisabled} onClick={() => dialogRef.current?.setSize(appliedOptions.size)}>Set size</button>
								<button type="button" className="btn btn-sm btn-danger" disabled={controlsDisabled} onClick={() => dialogRef.current?.destroy()}>Destroy</button>
							</div>
							<div className="form-inline mb-3">
								<label className="sr-only" htmlFor="dialog-content">Dialog content</label>
								<input
									id="dialog-content"
									className="form-control form-control-sm dialog-content-input mr-2 mb-2"
									type="text"
									value={dialogContent}
									onChange={(event) => setDialogContent(event.target.value)}
								/>
								<button type="button" className="btn btn-sm btn-outline-primary mb-2" disabled={controlsDisabled} onClick={applyDialogContent}>
									Set content
								</button>
							</div>
							<div className="map-frame">
								<MapContainer center={[2.938926, 101.483459]} zoom={12} className="h-100">
									<TileLayer
										attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
										url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
									/>
									{Dialog && (
										<Dialog
											key={dialogKey}
											ref={dialogRef}
											id="docs-dialog"
											{...appliedOptions}
											{...eventHandlers}
										>
											{demoDialogContent}
										</Dialog>
									)}
								</MapContainer>
							</div>
							<p className="small text-muted mt-3 mb-0">
								Drag the four-arrow handle to move the dialog and the diagonal handle to resize it.
								Applying options recreates the dialog and clears the event log.
							</p>
						</div>
					</div>
				</div>

				<div className="col-md-4 mb-4">
					<div className="card h-100">
						<div className="card-body">
							<h2 className="h4"><i className="fa fa-cogs"></i> Options</h2>
							<hr />
							<form onSubmit={applyOptions}>
								<div className="form-group">
									<label htmlFor="position">Position</label>
									<select className="form-control" id="position" name="position" value={options.position} onChange={updateOption}>
										<option value="topleft">Top left</option>
										<option value="topright">Top right</option>
										<option value="bottomleft">Bottom left</option>
										<option value="bottomright">Bottom right</option>
									</select>
								</div>
								<div className="form-row">
									<div className="form-group col">
										<label htmlFor="width">Width</label>
										<input className="form-control" id="width" type="number" min="1" value={options.size[0]} onChange={(event) => updateArrayOption('size', 0, event)} />
									</div>
									<div className="form-group col">
										<label htmlFor="height">Height</label>
										<input className="form-control" id="height" type="number" min="1" value={options.size[1]} onChange={(event) => updateArrayOption('size', 1, event)} />
									</div>
								</div>
								<div className="form-row">
									<div className="form-group col">
										<label htmlFor="min-width">Min width</label>
										<input className="form-control" id="min-width" type="number" min="1" value={options.minSize[0]} onChange={(event) => updateArrayOption('minSize', 0, event)} />
									</div>
									<div className="form-group col">
										<label htmlFor="min-height">Min height</label>
										<input className="form-control" id="min-height" type="number" min="1" value={options.minSize[1]} onChange={(event) => updateArrayOption('minSize', 1, event)} />
									</div>
								</div>
								<div className="form-row">
									<div className="form-group col">
										<label htmlFor="max-width">Max width</label>
										<input className="form-control" id="max-width" type="number" min="1" value={options.maxSize[0]} onChange={(event) => updateArrayOption('maxSize', 0, event)} />
									</div>
									<div className="form-group col">
										<label htmlFor="max-height">Max height</label>
										<input className="form-control" id="max-height" type="number" min="1" value={options.maxSize[1]} onChange={(event) => updateArrayOption('maxSize', 1, event)} />
									</div>
								</div>
								<div className="form-row">
									<div className="form-group col">
										<label htmlFor="anchor-top">Anchor top</label>
										<input className="form-control" id="anchor-top" type="number" value={options.anchor[0]} onChange={(event) => updateArrayOption('anchor', 0, event)} />
									</div>
									<div className="form-group col">
										<label htmlFor="anchor-left">Anchor left</label>
										<input className="form-control" id="anchor-left" type="number" value={options.anchor[1]} onChange={(event) => updateArrayOption('anchor', 1, event)} />
									</div>
								</div>
								<div className="form-group form-check">
									<input className="form-check-input" id="init-open" name="initOpen" type="checkbox" checked={options.initOpen} onChange={updateOption} />
									<label className="form-check-label" htmlFor="init-open">Open on creation</label>
								</div>
								<button type="submit" className="btn btn-primary btn-block">Apply options</button>
							</form>
						</div>
					</div>
				</div>
			</section>

			<section className="row mb-4" aria-labelledby="event-log-heading">
				<div className="col-12">
					<div className="card">
						<div className="card-body">
							<div className="d-flex justify-content-between align-items-center">
								<h2 id="event-log-heading" className="h4 mb-0">Event log</h2>
								<button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => setEvents([])}>Clear</button>
							</div>
							<p className="small text-muted mt-2">Dialog events are listed newest first with available event details.</p>
							<ol className="list-group list-group-flush event-log" aria-live="polite">
								{events.map((entry, index) => (
									<li className="list-group-item small event-log-item" key={`${entry.time}-${entry.name}-${index}`}>
										{entry.time} - {entry.name}: {JSON.stringify(entry.detail)}
									</li>
								))}
							</ol>
						</div>
					</div>
				</div>
			</section>

			<section id="codepen" className="row mb-4">
				<div className="col-12">
					<div className="card">
						<div className="card-body">
							<h2 className="h4">CodePen demo</h2>
							<hr />
							<iframe
								height="420"
								style={{ width: '100%' }}
								scrolling="no"
								title="react-leaflet-dialog demo on CodePen"
								src="https://codepen.io/m_hasbie/embed/NPjJYgQ?default-tab=html%2Cresult"
								frameBorder="no"
								loading="lazy"
								allowFullScreen
							>
								See the Pen <a href="https://codepen.io/m_hasbie/pen/NPjJYgQ">react-leaflet-dialog demo</a> by M. Hasbie
								(<a href="https://codepen.io/m_hasbie">@m_hasbie</a>) on <a href="https://codepen.io">CodePen</a>.
							</iframe>
						</div>
					</div>
				</div>
			</section>

			<section id="installation" className="row mb-4">
				<div className="col-12">
					<div className="card">
						<div className="card-body">
							<h2 className="h4">Installation</h2>
							<hr />
							<p>
								Install the package alongside React, React-Leaflet, and Leaflet. The
								<code> 3.0.0</code> version is a placeholder until the v3 package is published.
							</p>
							<div className="card bg-dark text-white">
								<div className="card-body">
									<code className="text-white">npm install react-leaflet-dialog@3.0.0 react-leaflet leaflet react react-dom</code>
								</div>
							</div>
							<p className="small text-muted mt-3 mb-0">
								Include Leaflet's stylesheet and the Font Awesome 4.7 stylesheet used by Leaflet.Dialog in your application.
							</p>
						</div>
					</div>
				</div>
			</section>

			<section id="usage" className="row mb-4">
				<div className="col-12">
					<div className="card">
						<div className="card-body">
							<h2 className="h4">Usage</h2>
							<hr />
							<p>Render <code>Dialog</code> as a child of a React-Leaflet map. Dialog children retain access to the surrounding React context.</p>
							<pre className="card bg-dark text-white p-3 mb-0"><code className="text-white">{USAGE_EXAMPLE}</code></pre>
						</div>
					</div>
				</div>
			</section>

			<section id="options" className="row mb-4">
				<div className="col-12">
					<div className="card">
						<div className="card-body">
							<h2 className="h4">Options</h2>
							<hr />
							<p>Dialog options are passed through to Leaflet.Dialog. Changing an option recreates the control.</p>
							<div className="table-responsive">
								<table className="table table-hover table-striped table-bordered">
									<thead className="thead-dark">
										<tr><th>Option</th><th>Type</th><th>Default</th><th>Description</th></tr>
									</thead>
									<tbody>
										<tr><td><code>size</code></td><td>number[]</td><td><code>[300, 300]</code></td><td>Initial dialog width and height in pixels.</td></tr>
										<tr><td><code>minSize</code></td><td>number[]</td><td><code>[100, 100]</code></td><td>Minimum resizable width and height in pixels.</td></tr>
										<tr><td><code>maxSize</code></td><td>number[]</td><td><code>[350, 350]</code></td><td>Maximum resizable width and height in pixels.</td></tr>
										<tr><td><code>anchor</code></td><td>number[]</td><td><code>[250, 250]</code></td><td>Starting top and left position in pixels, relative to the selected control corner.</td></tr>
										<tr><td><code>position</code></td><td>string</td><td><code>'topleft'</code></td><td>Map corner control used as the dialog's position reference: <code>topleft</code>, <code>topright</code>, <code>bottomleft</code>, or <code>bottomright</code>.</td></tr>
										<tr><td><code>initOpen</code></td><td>boolean</td><td><code>true</code></td><td>Whether the dialog is open when it is added to the map.</td></tr>
									</tbody>
								</table>
							</div>
							<p className="small text-muted mb-0">
								The optional wrapper prop <code>id</code> identifies the dialog content container; it is not passed to Leaflet.Dialog as an option.
							</p>
						</div>
					</div>
				</div>
			</section>

			<section id="methods" className="row mb-4">
				<div className="col-12">
					<div className="card">
						<div className="card-body">
							<h2 className="h4">Methods</h2>
							<hr />
							<p>Use a React ref to call these methods on the dialog instance.</p>
							<div className="table-responsive">
								<table className="table table-hover table-striped table-bordered">
									<thead className="thead-dark">
										<tr><th>Method</th><th>Description</th></tr>
									</thead>
									<tbody>
										<tr><td><code>open()</code>, <code>close()</code>, <code>destroy()</code></td><td>Open, close, or remove the dialog.</td></tr>
										<tr><td><code>setContent(content)</code></td><td>Replace the dialog content with a string or React node.</td></tr>
										<tr><td><code>setLocation(anchor)</code></td><td>Move the dialog to a top/left pixel anchor relative to its map corner.</td></tr>
										<tr><td><code>setSize(size)</code></td><td>Set the dialog width and height in pixels.</td></tr>
										<tr><td><code>lock()</code>, <code>unlock()</code></td><td>Hide or restore the dialog controls.</td></tr>
										<tr><td><code>freeze()</code>, <code>unfreeze()</code></td><td>Disable or restore dialog moving and resizing.</td></tr>
										<tr><td><code>hideClose()</code>, <code>showClose()</code></td><td>Hide or show the close button.</td></tr>
										<tr><td><code>hideResize()</code>, <code>showResize()</code></td><td>Hide or show the resize handle.</td></tr>
									</tbody>
								</table>
							</div>
						</div>
					</div>
				</div>
			</section>

			<section id="events" className="row mb-5">
				<div className="col-12">
					<div className="card">
						<div className="card-body">
							<h2 className="h4">Events</h2>
							<hr />
							<div className="table-responsive">
								<table className="table table-hover table-striped table-bordered mb-0">
									<thead className="thead-dark">
										<tr><th>Prop</th><th>Leaflet event</th><th>Description</th></tr>
									</thead>
									<tbody>
										<tr><td><code>onOpened</code></td><td><code>dialog:opened</code></td><td>Dialog opened.</td></tr>
										<tr><td><code>onClosed</code></td><td><code>dialog:closed</code></td><td>Dialog closed.</td></tr>
										<tr><td><code>onDestroyed</code></td><td><code>dialog:destroyed</code></td><td>Dialog was destroyed.</td></tr>
										<tr><td><code>onLocked</code></td><td><code>dialog:locked</code></td><td>Dialog controls were locked.</td></tr>
										<tr><td><code>onUnlocked</code></td><td><code>dialog:unlocked</code></td><td>Dialog controls were unlocked.</td></tr>
										<tr><td><code>onFrozen</code></td><td><code>dialog:frozen</code></td><td>Dialog movement and resizing were frozen.</td></tr>
										<tr><td><code>onUnfrozen</code></td><td><code>dialog:unfrozen</code></td><td>Dialog movement and resizing were restored.</td></tr>
										<tr><td><code>onUpdated</code></td><td><code>dialog:updated</code></td><td>Dialog content or map attachment was updated.</td></tr>
										<tr><td><code>onResizeStart</code></td><td><code>dialog:resizestart</code></td><td>Dialog resizing started.</td></tr>
										<tr><td><code>onResizing</code></td><td><code>dialog:resizing</code></td><td>Dialog is being resized.</td></tr>
										<tr><td><code>onResizeEnd</code></td><td><code>dialog:resizeend</code></td><td>Dialog resizing ended.</td></tr>
										<tr><td><code>onMoveStart</code></td><td><code>dialog:movestart</code></td><td>Dialog movement started.</td></tr>
										<tr><td><code>onMoving</code></td><td><code>dialog:moving</code></td><td>Dialog is being moved.</td></tr>
										<tr><td><code>onMoveEnd</code></td><td><code>dialog:moveend</code></td><td>Dialog movement ended.</td></tr>
										<tr><td><code>onCloseHidden</code></td><td><code>dialog:closehidden</code></td><td>Close button was hidden.</td></tr>
										<tr><td><code>onCloseShown</code></td><td><code>dialog:closeshown</code></td><td>Close button was shown.</td></tr>
										<tr><td><code>onResizeHidden</code></td><td><code>dialog:resizehidden</code></td><td>Resize handle was hidden.</td></tr>
										<tr><td><code>onResizeShown</code></td><td><code>dialog:resizeshown</code></td><td>Resize handle was shown.</td></tr>
									</tbody>
								</table>
							</div>
						</div>
					</div>
				</div>
			</section>
		</>
	);
}

createRoot(document.getElementById('container')).render(<App />);
