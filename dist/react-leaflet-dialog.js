/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
(function webpackUniversalModuleDefinition(root, factory) {
	if(typeof exports === 'object' && typeof module === 'object')
		module.exports = factory(require("leaflet"), require("react"), require("react-dom"), require("react-leaflet"));
	else if(typeof define === 'function' && define.amd)
		define([, , , ], factory);
	else if(typeof exports === 'object')
		exports["react-leaflet-dialog"] = factory(require("leaflet"), require("react"), require("react-dom"), require("react-leaflet"));
	else
		root["ReactLeafletDialog"] = factory(root["L"], root["React"], root["ReactDOM"], root["ReactLeaflet"]);
})(this, (__WEBPACK_EXTERNAL_MODULE_leaflet__, __WEBPACK_EXTERNAL_MODULE_react__, __WEBPACK_EXTERNAL_MODULE_react_dom__, __WEBPACK_EXTERNAL_MODULE_react_leaflet__) => {
return /******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./src/Dialog.js"
/*!***********************!*\
  !*** ./src/Dialog.js ***!
  \***********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ \"react\");\n/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-dom */ \"react-dom\");\n/* harmony import */ var react_leaflet__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-leaflet */ \"react-leaflet\");\n/* harmony import */ var leaflet__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! leaflet */ \"leaflet\");\n/* harmony import */ var leaflet__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(leaflet__WEBPACK_IMPORTED_MODULE_3__);\n/* harmony import */ var leaflet_dialog__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! leaflet-dialog */ \"./node_modules/leaflet-dialog/Leaflet.Dialog.js\");\n/* harmony import */ var leaflet_dialog_Leaflet_Dialog_css__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! leaflet-dialog/Leaflet.Dialog.css */ \"./node_modules/leaflet-dialog/Leaflet.Dialog.css\");\nfunction _typeof(o) { \"@babel/helpers - typeof\"; return _typeof = \"function\" == typeof Symbol && \"symbol\" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && \"function\" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? \"symbol\" : typeof o; }, _typeof(o); }\nvar _excluded = [\"id\", \"children\", \"onOpened\", \"onClosed\", \"onDestroyed\", \"onLocked\", \"onUnlocked\", \"onFrozen\", \"onUnfrozen\", \"onUpdated\", \"onResizeStart\", \"onResizing\", \"onResizeEnd\", \"onMoveStart\", \"onMoving\", \"onMoveEnd\", \"onCloseHidden\", \"onCloseShown\", \"onResizeHidden\", \"onResizeShown\"];\nfunction ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }\nfunction _objectSpread(r) { for (var t = 1; t < arguments.length; t++) { var o = null != arguments[t] ? arguments[t] : {}; t % 2 ? ownKeys(Object(o), !0).forEach(function (t) { _defineProperty(r, t, o[t]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(r, Object.getOwnPropertyDescriptors(o)) : ownKeys(Object(o)).forEach(function (e) { Object.defineProperty(r, e, Object.getOwnPropertyDescriptor(o, e)); }); } return r; }\nfunction _defineProperty(r, t, o) { return (t = _toPropertyKey(t)) in r ? Object.defineProperty(r, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : r[t] = o, r; }\nfunction _toPropertyKey(r) { var o = _toPrimitive(r, \"string\"); return \"symbol\" == _typeof(o) ? o : o + \"\"; }\nfunction _toPrimitive(t, e) { if (\"object\" != _typeof(t) || !t) return t; var r; if (\"undefined\" != typeof Symbol && void 0 !== (r = t[Symbol.toPrimitive])) { var i = r.call(t, e || \"default\"); if (\"object\" != _typeof(i)) return i; throw new TypeError(\"@@toPrimitive must return a primitive value.\"); } return (\"string\" === e ? String : Number)(t); }\nfunction _objectWithoutProperties(t, r) { if (null == t) return {}; var o, n, i = _objectWithoutPropertiesLoose(t, r); if (Object.getOwnPropertySymbols) { var l = Object.getOwnPropertySymbols(t); for (n = 0; n < l.length; n++) o = l[n], -1 === r.indexOf(o) && {}.propertyIsEnumerable.call(t, o) && (i[o] = t[o]); } return i; }\nfunction _objectWithoutPropertiesLoose(r, e) { if (null == r) return {}; var t = {}; for (var n in r) if ({}.hasOwnProperty.call(r, n)) { if (-1 !== e.indexOf(n)) continue; t[n] = r[n]; } return t; }\nfunction _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }\nfunction _nonIterableRest() { throw new TypeError(\"Invalid attempt to destructure non-iterable instance.\\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.\"); }\nfunction _unsupportedIterableToArray(t, e) { if (t) { if (\"string\" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return \"Object\" === o && t.constructor && (o = t.constructor.name), \"Map\" === o || \"Set\" === o ? Array.from(t) : \"Arguments\" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }\nfunction _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }\nfunction _iterableToArrayLimit(r, t) { var e = null == r ? null : \"undefined\" != typeof Symbol && r[Symbol.iterator] || r[\"@@iterator\"]; if (Array.isArray(r) && (null == e || e === (\"undefined\" != typeof Symbol && [][Symbol.iterator]) || e === [][\"@@iterator\"])) return r; if (null != e) { var l, n, i, a, u = [], o = !0, f = !1; try { if (i = (e = e.call(r)).next, 0 === t) { if (Object(e) !== e) return; o = !1; } else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = !0); } catch (r) { f = !0, n = r; } finally { try { if (!o && null != e[\"return\"] && (a = e[\"return\"](), Object(a) !== a)) return; } finally { if (f) throw n; } } return u; } }\n;\n\n\n\n\n\nvar EVENT_BINDINGS = [['dialog:opened', 'onOpened'], ['dialog:closed', 'onClosed'], ['dialog:destroyed', 'onDestroyed'], ['dialog:locked', 'onLocked'], ['dialog:unlocked', 'onUnlocked'], ['dialog:frozen', 'onFrozen'], ['dialog:unfrozen', 'onUnfrozen'], ['dialog:updated', 'onUpdated'], ['dialog:resizestart', 'onResizeStart'], ['dialog:resizing', 'onResizing'], ['dialog:resizeend', 'onResizeEnd'], ['dialog:movestart', 'onMoveStart'], ['dialog:moving', 'onMoving'], ['dialog:moveend', 'onMoveEnd'], ['dialog:closehidden', 'onCloseHidden'], ['dialog:closeshown', 'onCloseShown'], ['dialog:resizehidden', 'onResizeHidden'], ['dialog:resizeshown', 'onResizeShown']];\nfunction generateId() {\n  return (Math.random() * 1e20).toString(36);\n}\nfunction getDefaultOptions() {\n  return {\n    size: [300, 300],\n    minSize: [100, 100],\n    maxSize: [350, 350],\n    anchor: [250, 250],\n    position: 'topleft',\n    initOpen: true\n  };\n}\nvar Dialog = /*#__PURE__*/(0,react__WEBPACK_IMPORTED_MODULE_0__.forwardRef)(function Dialog(props, ref) {\n  var map = (0,react_leaflet__WEBPACK_IMPORTED_MODULE_2__.useMap)();\n  var controlRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);\n  var propsRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(props);\n  var idRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(props.id || generateId());\n  var containerIdRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(\"dialog-contents-\".concat(idRef.current));\n  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null),\n    _useState2 = _slicedToArray(_useState, 2),\n    contentContainer = _useState2[0],\n    setContentContainer = _useState2[1];\n  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(props.children),\n    _useState4 = _slicedToArray(_useState3, 2),\n    renderedContent = _useState4[0],\n    setRenderedContent = _useState4[1];\n  propsRef.current = props;\n  var renderContent = function renderContent(content) {\n    return setRenderedContent(content);\n  };\n  var getControl = function getControl() {\n    return controlRef.current;\n  };\n  (0,react__WEBPACK_IMPORTED_MODULE_0__.useImperativeHandle)(ref, function () {\n    return {\n      open: function open() {\n        var _getControl;\n        return (_getControl = getControl()) === null || _getControl === void 0 ? void 0 : _getControl.open();\n      },\n      close: function close() {\n        var _getControl2;\n        return (_getControl2 = getControl()) === null || _getControl2 === void 0 ? void 0 : _getControl2.close();\n      },\n      destroy: function destroy() {\n        var _getControl3;\n        return (_getControl3 = getControl()) === null || _getControl3 === void 0 ? void 0 : _getControl3.destroy();\n      },\n      setContent: renderContent,\n      setLocation: function setLocation(anchor) {\n        var _getControl4;\n        return (_getControl4 = getControl()) === null || _getControl4 === void 0 ? void 0 : _getControl4.setLocation(anchor);\n      },\n      setSize: function setSize(size) {\n        var _getControl5;\n        return (_getControl5 = getControl()) === null || _getControl5 === void 0 ? void 0 : _getControl5.setSize(size);\n      },\n      lock: function lock() {\n        var _getControl6;\n        return (_getControl6 = getControl()) === null || _getControl6 === void 0 ? void 0 : _getControl6.lock();\n      },\n      unlock: function unlock() {\n        var _getControl7;\n        return (_getControl7 = getControl()) === null || _getControl7 === void 0 ? void 0 : _getControl7.unlock();\n      },\n      freeze: function freeze() {\n        var _getControl8;\n        return (_getControl8 = getControl()) === null || _getControl8 === void 0 ? void 0 : _getControl8.freeze();\n      },\n      unfreeze: function unfreeze() {\n        var _getControl9;\n        return (_getControl9 = getControl()) === null || _getControl9 === void 0 ? void 0 : _getControl9.unfreeze();\n      },\n      hideClose: function hideClose() {\n        var _getControl0;\n        return (_getControl0 = getControl()) === null || _getControl0 === void 0 ? void 0 : _getControl0.hideClose();\n      },\n      showClose: function showClose() {\n        var _getControl1;\n        return (_getControl1 = getControl()) === null || _getControl1 === void 0 ? void 0 : _getControl1.showClose();\n      },\n      hideResize: function hideResize() {\n        var _getControl10;\n        return (_getControl10 = getControl()) === null || _getControl10 === void 0 ? void 0 : _getControl10.hideResize();\n      },\n      showResize: function showResize() {\n        var _getControl11;\n        return (_getControl11 = getControl()) === null || _getControl11 === void 0 ? void 0 : _getControl11.showResize();\n      },\n      get leafletElement() {\n        return getControl();\n      }\n    };\n  }, []);\n  var id = props.id,\n    children = props.children,\n    onOpened = props.onOpened,\n    onClosed = props.onClosed,\n    onDestroyed = props.onDestroyed,\n    onLocked = props.onLocked,\n    onUnlocked = props.onUnlocked,\n    onFrozen = props.onFrozen,\n    onUnfrozen = props.onUnfrozen,\n    onUpdated = props.onUpdated,\n    onResizeStart = props.onResizeStart,\n    onResizing = props.onResizing,\n    onResizeEnd = props.onResizeEnd,\n    onMoveStart = props.onMoveStart,\n    onMoving = props.onMoving,\n    onMoveEnd = props.onMoveEnd,\n    onCloseHidden = props.onCloseHidden,\n    onCloseShown = props.onCloseShown,\n    onResizeHidden = props.onResizeHidden,\n    onResizeShown = props.onResizeShown,\n    options = _objectWithoutProperties(props, _excluded);\n  delete options.leaflet;\n  var optionKey = JSON.stringify(options);\n  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function () {\n    var control = leaflet__WEBPACK_IMPORTED_MODULE_3___default().control.dialog(_objectSpread(_objectSpread({}, getDefaultOptions()), options));\n    var container = document.createElement('div');\n    container.id = containerIdRef.current;\n    control.setContent(container);\n    controlRef.current = control;\n    control.addTo(map);\n    setContentContainer(container);\n    var handlers = {};\n    EVENT_BINDINGS.forEach(function (_ref) {\n      var _ref2 = _slicedToArray(_ref, 2),\n        eventName = _ref2[0],\n        propName = _ref2[1];\n      handlers[eventName] = function (event) {\n        var handler = propsRef.current[propName];\n        if (typeof handler === 'function') handler(event);\n      };\n      map.on(eventName, handlers[eventName]);\n    });\n    return function () {\n      EVENT_BINDINGS.forEach(function (_ref3) {\n        var _ref4 = _slicedToArray(_ref3, 1),\n          eventName = _ref4[0];\n        map.off(eventName, handlers[eventName]);\n      });\n      control.remove();\n      controlRef.current = null;\n    };\n    // Recreate only when Leaflet dialog options change.\n    // eslint-disable-next-line react-hooks/exhaustive-deps\n  }, [map, optionKey]);\n  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function () {\n    setRenderedContent(children);\n    // eslint-disable-next-line react-hooks/exhaustive-deps\n  }, [children]);\n  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function () {\n    var _control$getElement;\n    var control = controlRef.current;\n    if (!control || !contentContainer) return;\n    var wasHidden = ((_control$getElement = control.getElement) === null || _control$getElement === void 0 || (_control$getElement = _control$getElement.call(control)) === null || _control$getElement === void 0 ? void 0 : _control$getElement.style.visibility) === 'hidden';\n    control.setContent(typeof renderedContent === 'string' ? \"<div id=\\\"\".concat(containerIdRef.current, \"\\\">\").concat(renderedContent, \"</div>\") : contentContainer);\n    if (wasHidden) control.close();\n  }, [contentContainer, renderedContent]);\n  if (!contentContainer || renderedContent == null || typeof renderedContent === 'string') {\n    return null;\n  }\n  return /*#__PURE__*/(0,react_dom__WEBPACK_IMPORTED_MODULE_1__.createPortal)(react__WEBPACK_IMPORTED_MODULE_0__.Children.only(renderedContent), contentContainer);\n});\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Dialog);\n\n//# sourceURL=webpack://ReactLeafletDialog/./src/Dialog.js?\n}");

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _Dialog__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Dialog */ \"./src/Dialog.js\");\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_Dialog__WEBPACK_IMPORTED_MODULE_0__[\"default\"]);\n\n//# sourceURL=webpack://ReactLeafletDialog/./src/index.js?\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/cjs.js!./node_modules/leaflet-dialog/Leaflet.Dialog.css"
/*!**********************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js!./node_modules/leaflet-dialog/Leaflet.Dialog.css ***!
  \**********************************************************************************************/
(module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../css-loader/dist/runtime/noSourceMaps.js */ \"./node_modules/css-loader/dist/runtime/noSourceMaps.js\");\n/* harmony import */ var _css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../css-loader/dist/runtime/api.js */ \"./node_modules/css-loader/dist/runtime/api.js\");\n/* harmony import */ var _css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);\n// Imports\n\n\nvar ___CSS_LOADER_EXPORT___ = _css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));\n// Module\n___CSS_LOADER_EXPORT___.push([module.id, `.leaflet-control-dialog {\n  position: absolute;\n  background-color: #fff;\n  padding: 0px;\n  text-align: left;\n  border-radius: 4px;\n  box-shadow: 0 1px 5px rgba(0, 0, 0, 0.65);\n}\n\n.leaflet-control-dialog .leaflet-control-dialog-inner {\n  position: relative;\n  box-sizing: border-box;\n  float: left;\n  width: 100%;\n  height: 100%;\n  padding: 20px 0px;\n}\n\n.leaflet-control-dialog\n  .leaflet-control-dialog-inner\n  .leaflet-control-dialog-grabber {\n  position: absolute;\n  box-sizing: border-box;\n  width: 20px;\n  height: 20px;\n  top: 0px;\n  left: 0px;\n  padding: 3px;\n  font-size: 15px;\n  line-height: 15px;\n  color: #ccc;\n}\n\n.leaflet-control-dialog\n  .leaflet-control-dialog-inner\n  .leaflet-control-dialog-grabber:hover {\n  cursor: grab;\n  cursor: -webkit-grab;\n  cursor: -moz-grab;\n}\n\n.leaflet-control-dialog\n  .leaflet-control-dialog-inner\n  .leaflet-control-dialog-close {\n  position: absolute;\n  box-sizing: border-box;\n  width: 20px;\n  height: 20px;\n  top: 0px;\n  right: 0px;\n  padding: 2px;\n  font-size: 16px;\n  line-height: 16px;\n  color: #666;\n}\n\n.leaflet-control-dialog\n  .leaflet-control-dialog-inner\n  .leaflet-control-dialog-close:hover {\n  cursor: pointer;\n}\n\n.leaflet-control-dialog\n  .leaflet-control-dialog-inner\n  .leaflet-control-dialog-contents {\n  position: relative;\n  float: left;\n  width: 100%;\n  height: 100%;\n  margin: 0px;\n  padding: 0 20px;\n  min-height: 50px;\n  overflow: auto;\n  box-sizing: border-box;\n}\n\n.leaflet-control-dialog\n  .leaflet-control-dialog-inner\n  .leaflet-control-dialog-resizer {\n  position: absolute;\n  box-sizing: border-box;\n  width: 20px;\n  height: 20px;\n  bottom: 0px;\n  right: 0px;\n  padding: 2px;\n  font-size: 16px;\n  line-height: 16px;\n  color: #ccc;\n}\n\n.leaflet-control-dialog\n  .leaflet-control-dialog-inner\n  .leaflet-control-dialog-resizer:hover {\n  cursor: grab;\n  cursor: -webkit-grab;\n  cursor: -moz-grab;\n}\n\n.fa-rotate-45 {\n  -webkit-transform: rotate(45deg);\n  -moz-transform: rotate(45deg);\n  -ms-transform: rotate(45deg);\n  -o-transform: rotate(45deg);\n  transform: rotate(45deg);\n}\n`, \"\"]);\n// Exports\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);\n\n\n//# sourceURL=webpack://ReactLeafletDialog/./node_modules/leaflet-dialog/Leaflet.Dialog.css?./node_modules/css-loader/dist/cjs.js\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/api.js"
/*!*****************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/api.js ***!
  \*****************************************************/
(module) {

"use strict";
eval("{\n\n/*\n  MIT License http://www.opensource.org/licenses/mit-license.php\n  Author Tobias Koppers @sokra\n*/\nmodule.exports = function (cssWithMappingToString) {\n  var list = [];\n\n  // return the list of modules as css string\n  list.toString = function toString() {\n    return this.map(function (item) {\n      var content = \"\";\n      var needLayer = typeof item[5] !== \"undefined\";\n      if (item[4]) {\n        content += \"@supports (\".concat(item[4], \") {\");\n      }\n      if (item[2]) {\n        content += \"@media \".concat(item[2], \" {\");\n      }\n      if (needLayer) {\n        content += \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\");\n      }\n      content += cssWithMappingToString(item);\n      if (needLayer) {\n        content += \"}\";\n      }\n      if (item[2]) {\n        content += \"}\";\n      }\n      if (item[4]) {\n        content += \"}\";\n      }\n      return content;\n    }).join(\"\");\n  };\n\n  // import a list of modules into the list\n  list.i = function i(modules, media, dedupe, supports, layer) {\n    if (typeof modules === \"string\") {\n      modules = [[null, modules, undefined]];\n    }\n    var alreadyImportedModules = {};\n    if (dedupe) {\n      for (var k = 0; k < this.length; k++) {\n        var id = this[k][0];\n        if (id != null) {\n          alreadyImportedModules[id] = true;\n        }\n      }\n    }\n    for (var _k = 0; _k < modules.length; _k++) {\n      var item = [].concat(modules[_k]);\n      if (dedupe && alreadyImportedModules[item[0]]) {\n        continue;\n      }\n      if (typeof layer !== \"undefined\") {\n        if (typeof item[5] === \"undefined\") {\n          item[5] = layer;\n        } else {\n          item[1] = \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\").concat(item[1], \"}\");\n          item[5] = layer;\n        }\n      }\n      if (media) {\n        if (!item[2]) {\n          item[2] = media;\n        } else {\n          item[1] = \"@media \".concat(item[2], \" {\").concat(item[1], \"}\");\n          item[2] = media;\n        }\n      }\n      if (supports) {\n        if (!item[4]) {\n          item[4] = \"\".concat(supports);\n        } else {\n          item[1] = \"@supports (\".concat(item[4], \") {\").concat(item[1], \"}\");\n          item[4] = supports;\n        }\n      }\n      list.push(item);\n    }\n  };\n  return list;\n};\n\n//# sourceURL=webpack://ReactLeafletDialog/./node_modules/css-loader/dist/runtime/api.js?\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/noSourceMaps.js"
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/noSourceMaps.js ***!
  \**************************************************************/
(module) {

"use strict";
eval("{\n\nmodule.exports = function (i) {\n  return i[1];\n};\n\n//# sourceURL=webpack://ReactLeafletDialog/./node_modules/css-loader/dist/runtime/noSourceMaps.js?\n}");

/***/ },

/***/ "./node_modules/leaflet-dialog/Leaflet.Dialog.js"
/*!*******************************************************!*\
  !*** ./node_modules/leaflet-dialog/Leaflet.Dialog.js ***!
  \*******************************************************/
() {

eval("{L.Control.Dialog = L.Control.extend({\n  options: {\n    size: [ 300, 300 ],\n    minSize: [ 100, 100 ],\n    maxSize: [ 350, 350 ],\n    anchor: [ 250, 250 ],\n    position: \"topleft\",\n    initOpen: true\n  },\n\n  initialize: function(options) {\n    this.options = JSON.parse(JSON.stringify(this.options));\n    L.setOptions(this, options);\n\n    this._attributions = {};\n  },\n\n  onAdd: function(map) {\n    this._initLayout();\n    this._map = map;\n\n    this.update();\n\n    if (!this.options.initOpen) {\n      this.close();\n    }\n\n    return this._container;\n  },\n\n  open: function() {\n    if (!this._map) {\n      return;\n    }\n    this._container.style.visibility = \"\";\n\n    this._map.fire(\"dialog:opened\", this);\n\n    return this;\n  },\n\n  close: function() {\n    this._container.style.visibility = \"hidden\";\n\n    this._map.fire(\"dialog:closed\", this);\n    return this;\n  },\n\n  destroy: function() {\n    if (!this._map) {\n      return this;\n    }\n\n    this._map.fire(\"dialog:destroyed\", this);\n    this.remove();\n\n    if (this.onRemove) {\n      this.onRemove(this._map);\n    }\n\n    return this;\n  },\n\n  setLocation: function(location) {\n    location = location || [ 250, 250 ];\n\n    this.options.anchor[0] = 0;\n    this.options.anchor[1] = 0;\n    this._oldMousePos.x = 0;\n    this._oldMousePos.y = 0;\n\n    this._move(location[1], location[0]);\n\n    return this;\n  },\n\n  setSize: function(size) {\n    size = size || [ 300, 300 ];\n\n    this.options.size[0] = 0;\n    this.options.size[1] = 0;\n    this._oldMousePos.x = 0;\n    this._oldMousePos.y = 0;\n\n    this._resize(size[0], size[1]);\n\n    return this;\n  },\n\n  lock: function() {\n    this._resizerNode.style.visibility = \"hidden\";\n    this._grabberNode.style.visibility = \"hidden\";\n    this._closeNode.style.visibility = \"hidden\";\n\n    this._map.fire(\"dialog:locked\", this);\n    return this;\n  },\n\n  unlock: function() {\n    this._resizerNode.style.visibility = \"\";\n    this._grabberNode.style.visibility = \"\";\n    this._closeNode.style.visibility = \"\";\n\n    this._map.fire(\"dialog:unlocked\", this);\n    return this;\n  },\n\n  freeze: function() {\n    this._resizerNode.style.visibility = \"hidden\";\n    this._grabberNode.style.visibility = \"hidden\";\n\n    this._map.fire(\"dialog:frozen\", this);\n    return this;\n  },\n\n  unfreeze: function() {\n    this._resizerNode.style.visibility = \"\";\n    this._grabberNode.style.visibility = \"\";\n\n    this._map.fire(\"dialog:unfrozen\", this);\n    return this;\n  },\n\n  hideClose: function() {\n    this._closeNode.style.visibility = \"hidden\";\n\n    this._map.fire(\"dialog:closehidden\", this);\n    return this;\n  },\n\n  showClose: function() {\n    this._closeNode.style.visibility = \"\";\n\n    this._map.fire(\"dialog:closeshown\", this);\n    return this;\n  },\n\n  hideResize: function() {\n    this._resizerNode.style.visibility = \"hidden\";\n\n    this._map.fire(\"dialog:resizehidden\", this);\n    return this;\n  },\n\n  showResize: function() {\n    this._resizerNode.style.visibility = \"\";\n\n    this._map.fire(\"dialog:resizeshown\", this);\n    return this;\n  },\n\n  setContent: function(content) {\n    this._content = content;\n    this.update();\n    return this;\n  },\n\n  getContent: function() {\n    return this._content;\n  },\n\n  getElement: function() {\n    return this._container;\n  },\n\n  update: function() {\n    if (!this._map) {\n      return;\n    }\n\n    this._container.style.visibility = \"hidden\";\n\n    this._updateContent();\n    this._updateLayout();\n\n    this._container.style.visibility = \"\";\n    this._map.fire(\"dialog:updated\", this);\n  },\n\n  _initLayout: function() {\n    var className = \"leaflet-control-dialog\",\n      container = (this._container = L.DomUtil.create(\"div\", className));\n\n    container.style.width = this.options.size[0] + \"px\";\n    container.style.height = this.options.size[1] + \"px\";\n\n    container.style.top = this.options.anchor[0] + \"px\";\n    container.style.left = this.options.anchor[1] + \"px\";\n\n    var stop = L.DomEvent.stopPropagation;\n    L.DomEvent.on(container, \"click\", stop)\n      .on(container, \"mousedown\", stop)\n      .on(container, \"touchstart\", stop)\n      .on(container, \"dblclick\", stop)\n      .on(container, \"mousewheel\", stop)\n      .on(container, \"contextmenu\", stop)\n      .on(container, \"MozMousePixelScroll\", stop);\n\n    var innerContainer = (this._innerContainer = L.DomUtil.create(\n      \"div\",\n      className + \"-inner\"\n    ));\n\n    var grabberNode = (this._grabberNode = L.DomUtil.create(\n      \"div\",\n      className + \"-grabber\"\n    ));\n    var grabberIcon = L.DomUtil.create(\"i\", \"fa fa-arrows\");\n    grabberNode.appendChild(grabberIcon);\n\n    L.DomEvent.on(grabberNode, \"mousedown\", this._handleMoveStart, this);\n\n    var closeNode = (this._closeNode = L.DomUtil.create(\n      \"div\",\n      className + \"-close\"\n    ));\n    var closeIcon = L.DomUtil.create(\"i\", \"fa fa-times\");\n    closeNode.appendChild(closeIcon);\n    L.DomEvent.on(closeNode, \"click\", this._handleClose, this);\n\n    var resizerNode = (this._resizerNode = L.DomUtil.create(\n      \"div\",\n      className + \"-resizer\"\n    ));\n    var resizeIcon = L.DomUtil.create(\"i\", \"fa fa-arrows-h fa-rotate-45\");\n    resizerNode.appendChild(resizeIcon);\n\n    L.DomEvent.on(resizerNode, \"mousedown\", this._handleResizeStart, this);\n\n    var contentNode = (this._contentNode = L.DomUtil.create(\n      \"div\",\n      className + \"-contents\"\n    ));\n\n    container.appendChild(innerContainer);\n\n    innerContainer.appendChild(contentNode);\n    innerContainer.appendChild(grabberNode);\n    innerContainer.appendChild(closeNode);\n    innerContainer.appendChild(resizerNode);\n\n    this._oldMousePos = { x: 0, y: 0 };\n  },\n\n  _handleClose: function() {\n    this.close();\n  },\n\n  _handleResizeStart: function(e) {\n    this._oldMousePos.x = e.clientX;\n    this._oldMousePos.y = e.clientY;\n\n    L.DomEvent.on(this._map, \"mousemove\", this._handleMouseMove, this);\n    L.DomEvent.on(this._map, \"mouseup\", this._handleMouseUp, this);\n\n    this._map.fire(\"dialog:resizestart\", this);\n    this._resizing = true;\n  },\n\n  _handleMoveStart: function(e) {\n    this._oldMousePos.x = e.clientX;\n    this._oldMousePos.y = e.clientY;\n\n    L.DomEvent.on(this._map, \"mousemove\", this._handleMouseMove, this);\n    L.DomEvent.on(this._map, \"mouseup\", this._handleMouseUp, this);\n\n    this._map.fire(\"dialog:movestart\", this);\n    this._moving = true;\n  },\n\n  _handleMouseMove: function(e) {\n    var diffX = e.originalEvent.clientX - this._oldMousePos.x,\n      diffY = e.originalEvent.clientY - this._oldMousePos.y;\n\n    // this helps prevent accidental highlighting on drag:\n    if (e.originalEvent.stopPropagation) {\n      e.originalEvent.stopPropagation();\n    }\n    if (e.originalEvent.preventDefault) {\n      e.originalEvent.preventDefault();\n    }\n\n    if (this._resizing) {\n      this._resize(diffX, diffY);\n    }\n\n    if (this._moving) {\n      this._move(diffX, diffY);\n    }\n  },\n\n  _handleMouseUp: function() {\n    L.DomEvent.off(this._map, \"mousemove\", this._handleMouseMove, this);\n    L.DomEvent.off(this._map, \"mouseup\", this._handleMouseUp, this);\n\n    if (this._resizing) {\n      this._resizing = false;\n      this._map.fire(\"dialog:resizeend\", this);\n    }\n\n    if (this._moving) {\n      this._moving = false;\n      this._map.fire(\"dialog:moveend\", this);\n    }\n  },\n\n  _move: function(diffX, diffY) {\n    var newY = this.options.anchor[0] + diffY;\n    var newX = this.options.anchor[1] + diffX;\n\n    this.options.anchor[0] = newY;\n    this.options.anchor[1] = newX;\n\n    this._container.style.top = this.options.anchor[0] + \"px\";\n    this._container.style.left = this.options.anchor[1] + \"px\";\n\n    this._map.fire(\"dialog:moving\", this);\n\n    this._oldMousePos.y += diffY;\n    this._oldMousePos.x += diffX;\n  },\n\n  _resize: function(diffX, diffY) {\n    var newX = this.options.size[0] + diffX;\n    var newY = this.options.size[1] + diffY;\n\n    if (newX <= this.options.maxSize[0] && newX >= this.options.minSize[0]) {\n      this.options.size[0] = newX;\n      this._container.style.width = this.options.size[0] + \"px\";\n      this._oldMousePos.x += diffX;\n    }\n\n    if (newY <= this.options.maxSize[1] && newY >= this.options.minSize[1]) {\n      this.options.size[1] = newY;\n      this._container.style.height = this.options.size[1] + \"px\";\n      this._oldMousePos.y += diffY;\n    }\n\n    this._map.fire(\"dialog:resizing\", this);\n  },\n\n  _updateContent: function() {\n    if (!this._content) {\n      return;\n    }\n\n    var node = this._contentNode;\n    var content =\n      typeof this._content === \"function\" ? this._content(this) : this._content;\n\n    if (typeof content === \"string\") {\n      node.innerHTML = content;\n    } else {\n      while (node.hasChildNodes()) {\n        node.removeChild(node.firstChild);\n      }\n      node.appendChild(content);\n    }\n  },\n\n  _updateLayout: function() {\n    this._container.style.width = this.options.size[0] + \"px\";\n    this._container.style.height = this.options.size[1] + \"px\";\n\n    this._container.style.top = this.options.anchor[0] + \"px\";\n    this._container.style.left = this.options.anchor[1] + \"px\";\n  }\n});\n\nL.control.dialog = function(options) {\n  return new L.Control.Dialog(options);\n};\n\n\n//# sourceURL=webpack://ReactLeafletDialog/./node_modules/leaflet-dialog/Leaflet.Dialog.js?\n}");

/***/ },

/***/ "./node_modules/leaflet-dialog/Leaflet.Dialog.css"
/*!********************************************************!*\
  !*** ./node_modules/leaflet-dialog/Leaflet.Dialog.css ***!
  \********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../style-loader/dist/runtime/injectStylesIntoStyleTag.js */ \"./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js\");\n/* harmony import */ var _style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../style-loader/dist/runtime/styleDomAPI.js */ \"./node_modules/style-loader/dist/runtime/styleDomAPI.js\");\n/* harmony import */ var _style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../style-loader/dist/runtime/insertBySelector.js */ \"./node_modules/style-loader/dist/runtime/insertBySelector.js\");\n/* harmony import */ var _style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var _style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../style-loader/dist/runtime/setAttributesWithoutAttributes.js */ \"./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js\");\n/* harmony import */ var _style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);\n/* harmony import */ var _style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../style-loader/dist/runtime/insertStyleElement.js */ \"./node_modules/style-loader/dist/runtime/insertStyleElement.js\");\n/* harmony import */ var _style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);\n/* harmony import */ var _style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../style-loader/dist/runtime/styleTagTransform.js */ \"./node_modules/style-loader/dist/runtime/styleTagTransform.js\");\n/* harmony import */ var _style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);\n/* harmony import */ var _css_loader_dist_cjs_js_Leaflet_Dialog_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../css-loader/dist/cjs.js!./Leaflet.Dialog.css */ \"./node_modules/css-loader/dist/cjs.js!./node_modules/leaflet-dialog/Leaflet.Dialog.css\");\n\n      \n      \n      \n      \n      \n      \n      \n      \n      \n\nvar options = {};\n\noptions.styleTagTransform = (_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());\noptions.setAttributes = (_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());\noptions.insert = _style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, \"head\");\noptions.domAPI = (_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());\noptions.insertStyleElement = (_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());\n\nvar update = _style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_css_loader_dist_cjs_js_Leaflet_Dialog_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"], options);\n\n\n\n\n       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_css_loader_dist_cjs_js_Leaflet_Dialog_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"] && _css_loader_dist_cjs_js_Leaflet_Dialog_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals ? _css_loader_dist_cjs_js_Leaflet_Dialog_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals : undefined);\n\n\n//# sourceURL=webpack://ReactLeafletDialog/./node_modules/leaflet-dialog/Leaflet.Dialog.css?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js"
/*!****************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js ***!
  \****************************************************************************/
(module) {

"use strict";
eval("{\n\nvar stylesInDOM = [];\nfunction getIndexByIdentifier(identifier) {\n  var result = -1;\n  for (var i = 0; i < stylesInDOM.length; i++) {\n    if (stylesInDOM[i].identifier === identifier) {\n      result = i;\n      break;\n    }\n  }\n  return result;\n}\nfunction modulesToDom(list, options) {\n  var idCountMap = {};\n  var identifiers = [];\n  for (var i = 0; i < list.length; i++) {\n    var item = list[i];\n    var id = options.base ? item[0] + options.base : item[0];\n    var count = idCountMap[id] || 0;\n    var identifier = \"\".concat(id, \" \").concat(count);\n    idCountMap[id] = count + 1;\n    var indexByIdentifier = getIndexByIdentifier(identifier);\n    var obj = {\n      css: item[1],\n      media: item[2],\n      sourceMap: item[3],\n      supports: item[4],\n      layer: item[5]\n    };\n    if (indexByIdentifier !== -1) {\n      stylesInDOM[indexByIdentifier].references++;\n      stylesInDOM[indexByIdentifier].updater(obj);\n    } else {\n      var updater = addElementStyle(obj, options);\n      options.byIndex = i;\n      stylesInDOM.splice(i, 0, {\n        identifier: identifier,\n        updater: updater,\n        references: 1\n      });\n    }\n    identifiers.push(identifier);\n  }\n  return identifiers;\n}\nfunction addElementStyle(obj, options) {\n  var api = options.domAPI(options);\n  api.update(obj);\n  var updater = function updater(newObj) {\n    if (newObj) {\n      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {\n        return;\n      }\n      api.update(obj = newObj);\n    } else {\n      api.remove();\n    }\n  };\n  return updater;\n}\nmodule.exports = function (list, options) {\n  options = options || {};\n  list = list || [];\n  var lastIdentifiers = modulesToDom(list, options);\n  return function update(newList) {\n    newList = newList || [];\n    for (var i = 0; i < lastIdentifiers.length; i++) {\n      var identifier = lastIdentifiers[i];\n      var index = getIndexByIdentifier(identifier);\n      stylesInDOM[index].references--;\n    }\n    var newLastIdentifiers = modulesToDom(newList, options);\n    for (var _i = 0; _i < lastIdentifiers.length; _i++) {\n      var _identifier = lastIdentifiers[_i];\n      var _index = getIndexByIdentifier(_identifier);\n      if (stylesInDOM[_index].references === 0) {\n        stylesInDOM[_index].updater();\n        stylesInDOM.splice(_index, 1);\n      }\n    }\n    lastIdentifiers = newLastIdentifiers;\n  };\n};\n\n//# sourceURL=webpack://ReactLeafletDialog/./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertBySelector.js"
/*!********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertBySelector.js ***!
  \********************************************************************/
(module) {

"use strict";
eval("{\n\nvar memo = {};\n\n/* istanbul ignore next  */\nfunction getTarget(target) {\n  if (typeof memo[target] === \"undefined\") {\n    var styleTarget = document.querySelector(target);\n\n    // Special case to return head of iframe instead of iframe itself\n    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {\n      try {\n        // This will throw an exception if access to iframe is blocked\n        // due to cross-origin restrictions\n        styleTarget = styleTarget.contentDocument.head;\n      } catch (e) {\n        // istanbul ignore next\n        styleTarget = null;\n      }\n    }\n    memo[target] = styleTarget;\n  }\n  return memo[target];\n}\n\n/* istanbul ignore next  */\nfunction insertBySelector(insert, style) {\n  var target = getTarget(insert);\n  if (!target) {\n    throw new Error(\"Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.\");\n  }\n  target.appendChild(style);\n}\nmodule.exports = insertBySelector;\n\n//# sourceURL=webpack://ReactLeafletDialog/./node_modules/style-loader/dist/runtime/insertBySelector.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertStyleElement.js"
/*!**********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertStyleElement.js ***!
  \**********************************************************************/
(module) {

"use strict";
eval("{\n\n/* istanbul ignore next  */\nfunction insertStyleElement(options) {\n  var element = document.createElement(\"style\");\n  options.setAttributes(element, options.attributes);\n  options.insert(element, options.options);\n  return element;\n}\nmodule.exports = insertStyleElement;\n\n//# sourceURL=webpack://ReactLeafletDialog/./node_modules/style-loader/dist/runtime/insertStyleElement.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js"
/*!**********************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js ***!
  \**********************************************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

"use strict";
eval("{\n\n/* istanbul ignore next  */\nfunction setAttributesWithoutAttributes(styleElement) {\n  var nonce =  true ? __webpack_require__.nc : 0;\n  if (nonce) {\n    styleElement.setAttribute(\"nonce\", nonce);\n  }\n}\nmodule.exports = setAttributesWithoutAttributes;\n\n//# sourceURL=webpack://ReactLeafletDialog/./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleDomAPI.js"
/*!***************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleDomAPI.js ***!
  \***************************************************************/
(module) {

"use strict";
eval("{\n\n/* istanbul ignore next  */\nfunction apply(styleElement, options, obj) {\n  var css = \"\";\n  if (obj.supports) {\n    css += \"@supports (\".concat(obj.supports, \") {\");\n  }\n  if (obj.media) {\n    css += \"@media \".concat(obj.media, \" {\");\n  }\n  var needLayer = typeof obj.layer !== \"undefined\";\n  if (needLayer) {\n    css += \"@layer\".concat(obj.layer.length > 0 ? \" \".concat(obj.layer) : \"\", \" {\");\n  }\n  css += obj.css;\n  if (needLayer) {\n    css += \"}\";\n  }\n  if (obj.media) {\n    css += \"}\";\n  }\n  if (obj.supports) {\n    css += \"}\";\n  }\n  var sourceMap = obj.sourceMap;\n  if (sourceMap && typeof btoa !== \"undefined\") {\n    css += \"\\n/*# sourceMappingURL=data:application/json;base64,\".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), \" */\");\n  }\n\n  // For old IE\n  /* istanbul ignore if  */\n  options.styleTagTransform(css, styleElement, options.options);\n}\nfunction removeStyleElement(styleElement) {\n  // istanbul ignore if\n  if (styleElement.parentNode === null) {\n    return false;\n  }\n  styleElement.parentNode.removeChild(styleElement);\n}\n\n/* istanbul ignore next  */\nfunction domAPI(options) {\n  if (typeof document === \"undefined\") {\n    return {\n      update: function update() {},\n      remove: function remove() {}\n    };\n  }\n  var styleElement = options.insertStyleElement(options);\n  return {\n    update: function update(obj) {\n      apply(styleElement, options, obj);\n    },\n    remove: function remove() {\n      removeStyleElement(styleElement);\n    }\n  };\n}\nmodule.exports = domAPI;\n\n//# sourceURL=webpack://ReactLeafletDialog/./node_modules/style-loader/dist/runtime/styleDomAPI.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleTagTransform.js"
/*!*********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleTagTransform.js ***!
  \*********************************************************************/
(module) {

"use strict";
eval("{\n\n/* istanbul ignore next  */\nfunction styleTagTransform(css, styleElement) {\n  if (styleElement.styleSheet) {\n    styleElement.styleSheet.cssText = css;\n  } else {\n    while (styleElement.firstChild) {\n      styleElement.removeChild(styleElement.firstChild);\n    }\n    styleElement.appendChild(document.createTextNode(css));\n  }\n}\nmodule.exports = styleTagTransform;\n\n//# sourceURL=webpack://ReactLeafletDialog/./node_modules/style-loader/dist/runtime/styleTagTransform.js?\n}");

/***/ },

/***/ "leaflet"
/*!************************************************************************!*\
  !*** external {"commonjs":"leaflet","commonjs2":"leaflet","root":"L"} ***!
  \************************************************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_leaflet__;

/***/ },

/***/ "react"
/*!************************************************************************!*\
  !*** external {"commonjs":"react","commonjs2":"react","root":"React"} ***!
  \************************************************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_react__;

/***/ },

/***/ "react-dom"
/*!***********************************************************************************!*\
  !*** external {"commonjs":"react-dom","commonjs2":"react-dom","root":"ReactDOM"} ***!
  \***********************************************************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_react_dom__;

/***/ },

/***/ "react-leaflet"
/*!***********************************************************************************************!*\
  !*** external {"commonjs":"react-leaflet","commonjs2":"react-leaflet","root":"ReactLeaflet"} ***!
  \***********************************************************************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_react_leaflet__;

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = (module) => {
/******/ 		const getter = module && module.__esModule ?
/******/ 			() => (module['default']) :
/******/ 			() => (module);
/******/ 		__webpack_require__.d(getter, { a: getter });
/******/ 		return getter;
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => {
/******/ 		Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } });
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	__webpack_require__.nc = undefined;
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	let __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	__webpack_exports__ = __webpack_exports__["default"];
/******/ 	
/******/ 	return __webpack_exports__;
/******/ })()
;
});