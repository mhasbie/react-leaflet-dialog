/*! react-leaflet-dialog v3.1.0 | MIT */
'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

var react = require('react');
var reactDom = require('react-dom');
var reactLeaflet = require('react-leaflet');
var L = require('leaflet');
require('leaflet-dialog');

const css = ".leaflet-control-dialog {\n  position: absolute;\n  background-color: #fff;\n  padding: 0px;\n  text-align: left;\n  border-radius: 4px;\n  box-shadow: 0 1px 5px rgba(0, 0, 0, 0.65);\n}\n\n.leaflet-control-dialog .leaflet-control-dialog-inner {\n  position: relative;\n  box-sizing: border-box;\n  float: left;\n  width: 100%;\n  height: 100%;\n  padding: 20px 0px;\n}\n\n.leaflet-control-dialog\n  .leaflet-control-dialog-inner\n  .leaflet-control-dialog-grabber {\n  position: absolute;\n  box-sizing: border-box;\n  width: 20px;\n  height: 20px;\n  top: 0px;\n  left: 0px;\n  padding: 3px;\n  font-size: 15px;\n  line-height: 15px;\n  color: #ccc;\n}\n\n.leaflet-control-dialog\n  .leaflet-control-dialog-inner\n  .leaflet-control-dialog-grabber:hover {\n  cursor: grab;\n  cursor: -webkit-grab;\n  cursor: -moz-grab;\n}\n\n.leaflet-control-dialog\n  .leaflet-control-dialog-inner\n  .leaflet-control-dialog-close {\n  position: absolute;\n  box-sizing: border-box;\n  width: 20px;\n  height: 20px;\n  top: 0px;\n  right: 0px;\n  padding: 2px;\n  font-size: 16px;\n  line-height: 16px;\n  color: #666;\n}\n\n.leaflet-control-dialog\n  .leaflet-control-dialog-inner\n  .leaflet-control-dialog-close:hover {\n  cursor: pointer;\n}\n\n.leaflet-control-dialog\n  .leaflet-control-dialog-inner\n  .leaflet-control-dialog-contents {\n  position: relative;\n  float: left;\n  width: 100%;\n  height: 100%;\n  margin: 0px;\n  padding: 0 20px;\n  min-height: 50px;\n  overflow: auto;\n  box-sizing: border-box;\n}\n\n.leaflet-control-dialog\n  .leaflet-control-dialog-inner\n  .leaflet-control-dialog-resizer {\n  position: absolute;\n  box-sizing: border-box;\n  width: 20px;\n  height: 20px;\n  bottom: 0px;\n  right: 0px;\n  padding: 2px;\n  font-size: 16px;\n  line-height: 16px;\n  color: #ccc;\n}\n\n.leaflet-control-dialog\n  .leaflet-control-dialog-inner\n  .leaflet-control-dialog-resizer:hover {\n  cursor: grab;\n  cursor: -webkit-grab;\n  cursor: -moz-grab;\n}\n\n.fa-rotate-45 {\n  -webkit-transform: rotate(45deg);\n  -moz-transform: rotate(45deg);\n  -ms-transform: rotate(45deg);\n  -o-transform: rotate(45deg);\n  transform: rotate(45deg);\n}\n";
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.setAttribute('data-react-leaflet-dialog', '');
  style.textContent = css;
  document.head.appendChild(style);
}

const EVENT_BINDINGS = [
  ["dialog:opened", "onOpened"],
  ["dialog:closed", "onClosed"],
  ["dialog:destroyed", "onDestroyed"],
  ["dialog:locked", "onLocked"],
  ["dialog:unlocked", "onUnlocked"],
  ["dialog:frozen", "onFrozen"],
  ["dialog:unfrozen", "onUnfrozen"],
  ["dialog:updated", "onUpdated"],
  ["dialog:resizestart", "onResizeStart"],
  ["dialog:resizing", "onResizing"],
  ["dialog:resizeend", "onResizeEnd"],
  ["dialog:movestart", "onMoveStart"],
  ["dialog:moving", "onMoving"],
  ["dialog:moveend", "onMoveEnd"],
  ["dialog:closehidden", "onCloseHidden"],
  ["dialog:closeshown", "onCloseShown"],
  ["dialog:resizehidden", "onResizeHidden"],
  ["dialog:resizeshown", "onResizeShown"]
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
    position: "topleft",
    initOpen: true
  };
}
const Dialog = react.forwardRef(function Dialog2(props, ref) {
  const map = reactLeaflet.useMap();
  const controlRef = react.useRef(null);
  const propsRef = react.useRef(props);
  const idRef = react.useRef(props.id || generateId());
  const containerIdRef = react.useRef(`dialog-contents-${idRef.current}`);
  const [contentContainer, setContentContainer] = react.useState(null);
  const [renderedContent, setRenderedContent] = react.useState(props.children);
  propsRef.current = props;
  const renderContent = (content) => setRenderedContent(content);
  const getControl = () => controlRef.current;
  react.useImperativeHandle(ref, () => ({
    open: () => {
      var _a;
      return (_a = getControl()) == null ? void 0 : _a.open();
    },
    close: () => {
      var _a;
      return (_a = getControl()) == null ? void 0 : _a.close();
    },
    destroy: () => {
      var _a;
      return (_a = getControl()) == null ? void 0 : _a.destroy();
    },
    setContent: renderContent,
    setLocation: (anchor) => {
      var _a;
      return (_a = getControl()) == null ? void 0 : _a.setLocation(anchor);
    },
    setSize: (size) => {
      var _a;
      return (_a = getControl()) == null ? void 0 : _a.setSize(size);
    },
    lock: () => {
      var _a;
      return (_a = getControl()) == null ? void 0 : _a.lock();
    },
    unlock: () => {
      var _a;
      return (_a = getControl()) == null ? void 0 : _a.unlock();
    },
    freeze: () => {
      var _a;
      return (_a = getControl()) == null ? void 0 : _a.freeze();
    },
    unfreeze: () => {
      var _a;
      return (_a = getControl()) == null ? void 0 : _a.unfreeze();
    },
    hideClose: () => {
      var _a;
      return (_a = getControl()) == null ? void 0 : _a.hideClose();
    },
    showClose: () => {
      var _a;
      return (_a = getControl()) == null ? void 0 : _a.showClose();
    },
    hideResize: () => {
      var _a;
      return (_a = getControl()) == null ? void 0 : _a.hideResize();
    },
    showResize: () => {
      var _a;
      return (_a = getControl()) == null ? void 0 : _a.showResize();
    },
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
  react.useEffect(() => {
    const controlOptions = {
      ...getDefaultOptions(),
      ...options
    };
    ["size", "minSize", "maxSize", "anchor"].forEach((key) => {
      if (Array.isArray(controlOptions[key])) {
        controlOptions[key] = [...controlOptions[key]];
      }
    });
    const control = L.control.dialog(controlOptions);
    const container = document.createElement("div");
    container.id = containerIdRef.current;
    control.setContent(container);
    controlRef.current = control;
    control.addTo(map);
    setContentContainer(container);
    const handlers = {};
    EVENT_BINDINGS.forEach(([eventName, propName]) => {
      handlers[eventName] = (event) => {
        const handler = propsRef.current[propName];
        if (typeof handler === "function") handler(event);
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
  }, [map, optionKey]);
  react.useEffect(() => {
    setRenderedContent(children);
  }, [children]);
  react.useEffect(() => {
    var _a, _b;
    const control = controlRef.current;
    if (!control || !contentContainer) return;
    const wasHidden = ((_b = (_a = control.getElement) == null ? void 0 : _a.call(control)) == null ? void 0 : _b.style.visibility) === "hidden";
    control.setContent(
      typeof renderedContent === "string" ? `<div id="${containerIdRef.current}">${renderedContent}</div>` : contentContainer
    );
    if (wasHidden) control.close();
  }, [contentContainer, renderedContent]);
  if (!contentContainer || renderedContent == null || typeof renderedContent === "string") {
    return null;
  }
  return reactDom.createPortal(renderedContent, contentContainer);
});

exports.default = Dialog;
//# sourceMappingURL=index.cjs.map
