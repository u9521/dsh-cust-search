window.__ModuleLoader__.load({
	id: "@local/dsh-cust-search",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		//#region \0rolldown/runtime.js
		var __create = Object.create;
		var __defProp = Object.defineProperty;
		var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
		var __getOwnPropNames = Object.getOwnPropertyNames;
		var __getProtoOf = Object.getPrototypeOf;
		var __hasOwnProp = Object.prototype.hasOwnProperty;
		var __copyProps = (to, from, except, desc) => {
			if (from && typeof from === "object" || typeof from === "function") for (var keys = __getOwnPropNames(from), i = 0, n = keys.length, key; i < n; i++) {
				key = keys[i];
				if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
					get: ((k) => from[k]).bind(null, key),
					enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
				});
			}
			return to;
		};
		var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", {
			value: mod,
			enumerable: true
		}) : target, mod));
		//#endregion
		let react = require("react");
		react = __toESM(react, 1);
		let react_jsx_runtime = require("react/jsx-runtime");
		//#region lib/types/client/i18n.js
		/** Renders the key itself; only reachable if a component escapes the provider. */
		const KEY_FALLBACK = (key, params) => params === void 0 ? key : Object.entries(params).reduce((text, [name, value]) => text.replaceAll(`{${name}}`, String(value)), key);
		const I18nContext = react.createContext(KEY_FALLBACK);
		function I18nProvider({ translator, children }) {
			return react.createElement(I18nContext.Provider, { value: translator }, children);
		}
		function useI18n() {
			return { t: react.useContext(I18nContext) };
		}
		//#endregion
		//#region lib/types/client/api.js
		/**
		* Every call below targets a host route on DSH's shared `/api` channel, which
		* requires the browser-session cookie that `dsh web` issues when the printed
		* startup URL is opened. The cookie is `HttpOnly` and `SameSite=Strict`, so the
		* page cannot read or attach it by hand: `same-origin` is what lets the browser
		* send it, and a session that was never established (or has expired) answers
		* 401 rather than serving the settings payload.
		*/
		const SAME_ORIGIN = { credentials: "same-origin" };
		/**
		* A rejection the settings UI translates through its own dictionary.
		*
		* Thrown instead of a pre-formatted sentence so the copy stays inside the
		* locale namespace: the transport layer cannot know the active language.
		*/
		var ApiError = class extends Error {
			status;
			/** Locale key in the `cust-search` namespace describing this rejection. */
			messageKey;
			constructor(status, messageKey, detail) {
				super(detail ?? `HTTP ${status}`);
				this.name = "ApiError";
				this.status = status;
				this.messageKey = messageKey;
			}
		};
		/** Map a non-OK response onto a translatable rejection. */
		function rejection(res) {
			if (res.status === 401) return new ApiError(401, "error.unauthorized");
			if (res.status === 403) return new ApiError(403, "error.forbidden");
			return new ApiError(res.status, null);
		}
		async function fetchConfig() {
			const res = await fetch("/api/cust-search/get-config", {
				...SAME_ORIGIN,
				headers: { Accept: "application/json" }
			});
			if (!res.ok) throw rejection(res);
			const json = await res.json();
			if (!json.ok || !json.data) throw new Error(json.error || "Failed to fetch config");
			return json.data;
		}
		async function saveConfig(payload) {
			const res = await fetch("/api/cust-search/set-config", {
				...SAME_ORIGIN,
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Accept: "application/json"
				},
				body: JSON.stringify(payload)
			});
			if (!res.ok) throw rejection(res);
			const json = await res.json();
			if (!json.ok) throw new Error(json.error || "Failed to save config");
		}
		/**
		* Run one engine test.
		*
		* Resolves for every outcome, including a rejected request: the page renders
		* an outcome either way, and a thrown transport error would force every caller
		* to carry a second, differently-shaped failure path.
		*
		* @param payload - the engine, query, and any unsaved credential.
		* @param signal - aborts the request when the modal closes.
		* @returns the outcome; `ok: false` carries a typed failure.
		*/
		async function testEngine(payload, signal) {
			let res;
			try {
				res = await fetch("/api/cust-search/test-engine", {
					...SAME_ORIGIN,
					method: "POST",
					headers: {
						"Content-Type": "application/json",
						Accept: "application/json"
					},
					body: JSON.stringify(payload),
					signal
				});
			} catch (error) {
				if (signal?.aborted) return {
					ok: false,
					durationMs: 0,
					failure: { kind: "cancelled" }
				};
				return {
					ok: false,
					durationMs: 0,
					failure: {
						kind: "host",
						message: error instanceof Error ? error.message : String(error)
					}
				};
			}
			if (res.status === 401 || res.status === 403) return {
				ok: false,
				durationMs: 0,
				failure: {
					kind: "auth",
					messageKey: rejection(res).messageKey ?? "error.unauthorized"
				}
			};
			if (!res.ok) {
				const text = await res.text().catch(() => "");
				try {
					const body = JSON.parse(text);
					if (body.error || body.data) return {
						ok: false,
						durationMs: body.data?.durationMs ?? 0,
						failure: {
							kind: "host",
							message: body.error || `HTTP ${res.status}`
						}
					};
				} catch {}
				return {
					ok: false,
					durationMs: 0,
					failure: {
						kind: "host",
						message: text.length > 0 ? `HTTP ${res.status}: ${text}` : `HTTP ${res.status}`
					}
				};
			}
			const body = await res.json();
			if (body.ok && body.data.result) return {
				ok: true,
				durationMs: body.data.durationMs,
				result: body.data.result
			};
			if (body.data.timedOut) return {
				ok: false,
				durationMs: body.data.durationMs,
				failure: { kind: "timeout" }
			};
			return {
				ok: false,
				durationMs: body.data.durationMs,
				failure: {
					kind: "host",
					message: body.data.error || "Unknown search error"
				}
			};
		}
		//#endregion
		//#region lib/types/client/settings/apiError.js
		/**
		* Turning a rejected call into text the page can show.
		*
		* Auth rejections carry a locale key rather than a sentence, because the
		* transport layer cannot know the active language; everything else is already
		* host-authored prose and passes through unchanged. This lives outside the
		* draft hook so it can be tested without React.
		*
		* @module @local/dsh-cust-search/client/settings/apiError
		*/
		/**
		* Render a rejection in the active language.
		*
		* @param error - whatever the call rejected with.
		* @param translate - the page's translator.
		* @returns text ready to display.
		*/
		function describeApiError(error, translate) {
			const key = error.messageKey;
			if (typeof key === "string" && key.length > 0) return translate(key);
			return error instanceof Error ? error.message : String(error);
		}
		//#endregion
		//#region lib/types/client/settings/useConfigDraft.js
		/** Whether one engine's slice differs from the saved one. */
		function sliceDiffers(a, b) {
			const left = a ?? {};
			const right = b ?? {};
			const keys = /* @__PURE__ */ new Set([...Object.keys(left), ...Object.keys(right)]);
			for (const key of keys) {
				const lv = left[key];
				const rv = right[key];
				if (Array.isArray(lv) || Array.isArray(rv)) {
					const la = Array.isArray(lv) ? lv : [];
					const ra = Array.isArray(rv) ? rv : [];
					if (la.length !== ra.length) return true;
					for (let i = 0; i < la.length; i++) if (la[i] !== ra[i]) return true;
					continue;
				}
				if (lv !== rv) return true;
			}
			return false;
		}
		function useConfigDraft(t) {
			const [draft, setDraft] = react.useState(null);
			const [saved, setSaved] = react.useState(null);
			const [definitions, setDefinitions] = react.useState([]);
			const [selectedSearchProvider, setSelectedSearchProvider] = react.useState(void 0);
			const [keyInputs, setKeyInputs] = react.useState({});
			const [keyUpdates, setKeyUpdates] = react.useState({});
			const [loading, setLoading] = react.useState(true);
			const [refreshing, setRefreshing] = react.useState(false);
			const [saving, setSaving] = react.useState(false);
			const [loadError, setLoadError] = react.useState(null);
			const [saveError, setSaveError] = react.useState(null);
			const tRef = react.useRef(t);
			tRef.current = t;
			const reset = react.useCallback((config) => {
				setDraft(config);
				setSaved(config);
				setKeyInputs({});
				setKeyUpdates({});
				setLoadError(null);
				setSaveError(null);
			}, []);
			const reload = react.useCallback(async () => {
				try {
					setLoading(true);
					setLoadError(null);
					const data = await fetchConfig();
					setDefinitions(data.definitions);
					setSelectedSearchProvider(data.selectedSearchProvider);
					reset(data.config);
				} catch (caught) {
					setLoadError(describeApiError(caught, tRef.current));
				} finally {
					setLoading(false);
				}
			}, [reset]);
			react.useEffect(() => {
				reload();
			}, [reload]);
			const beginEdit = react.useCallback(() => {
				setSaveError(null);
			}, []);
			const reorder = react.useCallback((order) => {
				setDraft((current) => current === null ? current : {
					...current,
					enginesOrder: order
				});
				beginEdit();
			}, [beginEdit]);
			const setDefaultTimeout = react.useCallback((ms) => {
				setDraft((current) => current === null ? current : {
					...current,
					defaultTimeout: ms
				});
				beginEdit();
			}, [beginEdit]);
			const setEnabled = react.useCallback((engineId, enabled) => {
				setDraft((current) => {
					if (current === null) return current;
					const order = enabled ? current.enginesOrder.includes(engineId) ? current.enginesOrder : [...current.enginesOrder, engineId] : current.enginesOrder.filter((id) => id !== engineId);
					return {
						...current,
						enginesOrder: order
					};
				});
				beginEdit();
			}, [beginEdit]);
			const setEngineConfig = react.useCallback((engineId, patch) => {
				setDraft((current) => {
					if (current === null) return current;
					return {
						...current,
						engineConfigs: {
							...current.engineConfigs,
							[engineId]: {
								...current.engineConfigs[engineId] ?? {},
								...patch
							}
						}
					};
				});
				beginEdit();
			}, [beginEdit]);
			const setKeyRef = react.useCallback((engineId, keyRef, defaultKeyRef) => {
				setDraft((current) => {
					if (current === null) return current;
					return {
						...current,
						engineConfigs: {
							...current.engineConfigs,
							[engineId]: {
								...current.engineConfigs[engineId] ?? {},
								keyRef
							}
						}
					};
				});
				const target = keyRef.trim() || defaultKeyRef;
				setKeyUpdates((previous) => {
					const existing = previous[engineId];
					if (!existing || !target) return previous;
					return {
						...previous,
						[engineId]: {
							...existing,
							keyRef: target
						}
					};
				});
				beginEdit();
			}, [beginEdit]);
			const setKeyInput = react.useCallback((engineId, value, defaultKeyRef) => {
				setKeyInputs((previous) => ({
					...previous,
					[engineId]: value
				}));
				const target = draft?.engineConfigs[engineId]?.keyRef || defaultKeyRef;
				if (target) {
					if (value === "") setKeyUpdates((previous) => {
						if (!(engineId in previous)) return previous;
						const next = { ...previous };
						delete next[engineId];
						return next;
					});
					else setKeyUpdates((previous) => ({
						...previous,
						[engineId]: {
							keyRef: target,
							value
						}
					}));
				}
				beginEdit();
			}, [beginEdit, draft]);
			const clearKey = react.useCallback((engineId, defaultKeyRef) => {
				const savedKeyRef = saved?.engineConfigs[engineId]?.keyRef;
				const currentKeyRef = draft?.engineConfigs[engineId]?.keyRef;
				const target = savedKeyRef || currentKeyRef || defaultKeyRef;
				setDraft((current) => {
					if (current === null) return current;
					return {
						...current,
						engineConfigs: {
							...current.engineConfigs,
							[engineId]: {
								...current.engineConfigs[engineId] ?? {},
								keyRef: savedKeyRef
							}
						}
					};
				});
				setKeyInputs((previous) => ({
					...previous,
					[engineId]: ""
				}));
				if (target) setKeyUpdates((previous) => ({
					...previous,
					[engineId]: {
						keyRef: target,
						value: ""
					}
				}));
				beginEdit();
			}, [
				beginEdit,
				draft,
				saved
			]);
			const undoClearKey = react.useCallback((engineId) => {
				setKeyUpdates((previous) => {
					const next = { ...previous };
					delete next[engineId];
					return next;
				});
				beginEdit();
			}, [beginEdit]);
			const clearedEngineIds = react.useMemo(() => Object.entries(keyUpdates).filter(([, update]) => update.value === "").map(([id]) => id), [keyUpdates]);
			const dirty = react.useMemo(() => {
				if (draft === null || saved === null) return false;
				if (draft.defaultTimeout !== saved.defaultTimeout) return true;
				if (draft.enginesOrder.join("\0") !== saved.enginesOrder.join("\0")) return true;
				const ids = /* @__PURE__ */ new Set([...Object.keys(draft.engineConfigs), ...Object.keys(saved.engineConfigs)]);
				for (const id of ids) if (sliceDiffers(draft.engineConfigs[id], saved.engineConfigs[id])) return true;
				for (const update of Object.values(keyUpdates)) if (update.value !== "") return true;
				return false;
			}, [
				draft,
				keyUpdates,
				saved
			]);
			const hasPendingChanges = dirty || clearedEngineIds.length > 0;
			const discard = react.useCallback(() => {
				if (saved === null) return;
				setDraft(saved);
				setKeyInputs({});
				setKeyUpdates({});
				setSaveError(null);
			}, [saved]);
			return {
				draft,
				saved,
				definitions,
				selectedSearchProvider,
				loading,
				refreshing,
				saving,
				loadError,
				saveError,
				keyUpdates,
				keyInputs,
				clearedEngineIds,
				dirty,
				hasPendingChanges,
				reorder,
				setEnabled,
				setEngineConfig,
				setKeyInput,
				setKeyRef,
				clearKey,
				undoClearKey,
				setDefaultTimeout,
				clearSaveError: react.useCallback(() => {
					setSaveError(null);
				}, []),
				discard,
				save: react.useCallback(async () => {
					if (draft === null) return {
						ok: false,
						clearedCount: 0
					};
					const clearedCount = clearedEngineIds.length;
					try {
						setSaving(true);
						setSaveError(null);
						await saveConfig({
							defaultTimeout: draft.defaultTimeout,
							enginesOrder: draft.enginesOrder,
							engineConfigs: draft.engineConfigs,
							keyUpdates: Object.keys(keyUpdates).length > 0 ? keyUpdates : void 0
						});
						setSaved(draft);
						setKeyUpdates({});
						setKeyInputs({});
						const refreshed = await fetchConfig();
						setDefinitions(refreshed.definitions);
						setSelectedSearchProvider(refreshed.selectedSearchProvider);
						return {
							ok: true,
							clearedCount
						};
					} catch (caught) {
						setSaveError(describeApiError(caught, tRef.current));
						return {
							ok: false,
							clearedCount: 0
						};
					} finally {
						setSaving(false);
					}
				}, [
					clearedEngineIds.length,
					draft,
					keyUpdates
				]),
				reload,
				refresh: react.useCallback(async () => {
					const mode = hasPendingChanges ? "statusOnly" : "full";
					try {
						setRefreshing(true);
						const data = await fetchConfig();
						setDefinitions(data.definitions);
						setSelectedSearchProvider(data.selectedSearchProvider);
						if (mode === "full") reset(data.config);
						return {
							ok: true,
							mode
						};
					} catch (caught) {
						return {
							ok: false,
							mode,
							error: describeApiError(caught, tRef.current)
						};
					} finally {
						setRefreshing(false);
					}
				}, [hasPendingChanges, reset])
			};
		}
		//#endregion
		//#region lib/types/client/ui/Icons.js
		function baseSvgProps(size, strokeWidth, extra) {
			return {
				width: size,
				height: size,
				viewBox: "0 0 16 16",
				fill: "none",
				strokeWidth,
				strokeLinecap: "round",
				strokeLinejoin: "round",
				"aria-hidden": true,
				focusable: false,
				...extra
			};
		}
		function IconRefresh({ size = 16, strokeWidth = 1.3, ...rest }) {
			return (0, react_jsx_runtime.jsxs)("svg", {
				...baseSvgProps(size, strokeWidth, rest),
				children: [(0, react_jsx_runtime.jsx)("path", {
					vectorEffect: "non-scaling-stroke",
					d: "M14 3.5V6.5H11M2 12.5V9.5H5",
					stroke: "currentColor"
				}), (0, react_jsx_runtime.jsx)("path", {
					vectorEffect: "non-scaling-stroke",
					d: "M13.5 9.8C13.063 11.498 11.969 12.952 10.459 13.841C8.95 14.73 7.147 14.982 5.449 14.545C3.751 14.108 2.297 13.014 1.408 11.504C1.229 11.2 1.077 10.88 0.955 10.55M2.5 6.2C2.937 4.502 4.031 3.048 5.541 2.159C7.05 1.27 8.853 1.018 10.551 1.455C12.249 1.892 13.703 2.986 14.592 4.496C14.771 4.8 14.923 5.12 15.045 5.45",
					stroke: "currentColor"
				})]
			});
		}
		function IconSearch({ size = 16, strokeWidth = 1.3, ...rest }) {
			return (0, react_jsx_runtime.jsxs)("svg", {
				...baseSvgProps(size, strokeWidth, rest),
				children: [(0, react_jsx_runtime.jsx)("circle", {
					vectorEffect: "non-scaling-stroke",
					cx: "7",
					cy: "7",
					r: "4.5",
					stroke: "currentColor"
				}), (0, react_jsx_runtime.jsx)("path", {
					vectorEffect: "non-scaling-stroke",
					d: "M10.3 10.3L13.5 13.5",
					stroke: "currentColor"
				})]
			});
		}
		function IconClose({ size = 16, strokeWidth = 1.5, ...rest }) {
			return (0, react_jsx_runtime.jsx)("svg", {
				...baseSvgProps(size, strokeWidth, rest),
				children: (0, react_jsx_runtime.jsx)("path", {
					vectorEffect: "non-scaling-stroke",
					d: "M4 4L12 12M12 4L4 12",
					stroke: "currentColor"
				})
			});
		}
		function IconCheckCircle({ size = 16, strokeWidth = 1.3, ...rest }) {
			return (0, react_jsx_runtime.jsxs)("svg", {
				...baseSvgProps(size, strokeWidth, rest),
				children: [(0, react_jsx_runtime.jsx)("circle", {
					vectorEffect: "non-scaling-stroke",
					cx: "8",
					cy: "8",
					r: "6.2",
					stroke: "currentColor"
				}), (0, react_jsx_runtime.jsx)("path", {
					vectorEffect: "non-scaling-stroke",
					d: "M5.2 8.2L7.2 10.2L11 6.2",
					stroke: "currentColor",
					strokeWidth: 1.8
				})]
			});
		}
		function IconInfo({ size = 16, strokeWidth = 1.3, ...rest }) {
			return (0, react_jsx_runtime.jsxs)("svg", {
				...baseSvgProps(size, strokeWidth, rest),
				children: [
					(0, react_jsx_runtime.jsx)("circle", {
						vectorEffect: "non-scaling-stroke",
						cx: "8",
						cy: "8",
						r: "6.2",
						stroke: "currentColor"
					}),
					(0, react_jsx_runtime.jsx)("path", {
						vectorEffect: "non-scaling-stroke",
						d: "M8 7.5V11",
						stroke: "currentColor"
					}),
					(0, react_jsx_runtime.jsx)("circle", {
						cx: "8",
						cy: "5.1",
						r: "0.8",
						fill: "currentColor",
						stroke: "none"
					})
				]
			});
		}
		function IconWarning({ size = 16, strokeWidth = 1.3, ...rest }) {
			return (0, react_jsx_runtime.jsxs)("svg", {
				...baseSvgProps(size, strokeWidth, rest),
				children: [
					(0, react_jsx_runtime.jsx)("circle", {
						vectorEffect: "non-scaling-stroke",
						cx: "8",
						cy: "8",
						r: "6.2",
						stroke: "currentColor"
					}),
					(0, react_jsx_runtime.jsx)("path", {
						vectorEffect: "non-scaling-stroke",
						d: "M8 4.8V8.4",
						stroke: "currentColor"
					}),
					(0, react_jsx_runtime.jsx)("circle", {
						cx: "8",
						cy: "11",
						r: "0.8",
						fill: "currentColor",
						stroke: "none"
					})
				]
			});
		}
		function IconWarningTriangle({ size = 16, strokeWidth = 1.3, ...rest }) {
			return (0, react_jsx_runtime.jsxs)("svg", {
				...baseSvgProps(size, strokeWidth, rest),
				children: [
					(0, react_jsx_runtime.jsx)("path", {
						vectorEffect: "non-scaling-stroke",
						d: "M8 2.2L14 13.2H2L8 2.2Z",
						stroke: "currentColor"
					}),
					(0, react_jsx_runtime.jsx)("path", {
						vectorEffect: "non-scaling-stroke",
						d: "M8 6.4V9.4",
						stroke: "currentColor"
					}),
					(0, react_jsx_runtime.jsx)("circle", {
						cx: "8",
						cy: "11.5",
						r: "0.75",
						fill: "currentColor",
						stroke: "none"
					})
				]
			});
		}
		function IconTrash({ size = 16, strokeWidth = 1.3, ...rest }) {
			return (0, react_jsx_runtime.jsxs)("svg", {
				...baseSvgProps(size, strokeWidth, rest),
				children: [
					(0, react_jsx_runtime.jsx)("path", {
						vectorEffect: "non-scaling-stroke",
						d: "M2.5 4.2H13.5",
						stroke: "currentColor"
					}),
					(0, react_jsx_runtime.jsx)("path", {
						vectorEffect: "non-scaling-stroke",
						d: "M6 4.2V2.7C6 2.3 6.3 2 6.7 2H9.3C9.7 2 10 2.3 10 2.7V4.2",
						stroke: "currentColor"
					}),
					(0, react_jsx_runtime.jsx)("path", {
						vectorEffect: "non-scaling-stroke",
						d: "M4.2 4.2L4.8 13.1C4.85 13.65 5.3 14.1 5.85 14.1H10.15C10.7 14.1 11.15 13.65 11.2 13.1L11.8 4.2",
						stroke: "currentColor"
					})
				]
			});
		}
		function IconUndo({ size = 16, strokeWidth = 1.3, ...rest }) {
			return (0, react_jsx_runtime.jsxs)("svg", {
				...baseSvgProps(size, strokeWidth, rest),
				children: [(0, react_jsx_runtime.jsx)("path", {
					vectorEffect: "non-scaling-stroke",
					d: "M5.5 3L2 6.5L5.5 10",
					stroke: "currentColor"
				}), (0, react_jsx_runtime.jsx)("path", {
					vectorEffect: "non-scaling-stroke",
					d: "M2 6.5H9.5C12 6.5 14 8.5 14 11C14 12.6 13.1 13.9 11.8 14.6",
					stroke: "currentColor"
				})]
			});
		}
		function IconChevronDown({ size = 16, strokeWidth = 1.3, ...rest }) {
			return (0, react_jsx_runtime.jsx)("svg", {
				...baseSvgProps(size, strokeWidth, rest),
				children: (0, react_jsx_runtime.jsx)("path", {
					vectorEffect: "non-scaling-stroke",
					d: "M4 6L8 10L12 6",
					stroke: "currentColor"
				})
			});
		}
		function IconChevronUp({ size = 16, strokeWidth = 1.3, ...rest }) {
			return (0, react_jsx_runtime.jsx)("svg", {
				...baseSvgProps(size, strokeWidth, rest),
				children: (0, react_jsx_runtime.jsx)("path", {
					vectorEffect: "non-scaling-stroke",
					d: "M4 10L8 6L12 10",
					stroke: "currentColor"
				})
			});
		}
		function IconArrowUp({ size = 16, strokeWidth = 1.3, ...rest }) {
			return (0, react_jsx_runtime.jsx)("svg", {
				...baseSvgProps(size, strokeWidth, rest),
				children: (0, react_jsx_runtime.jsx)("path", {
					vectorEffect: "non-scaling-stroke",
					d: "M8 13V3.5M4 7.2L8 3.2L12 7.2",
					stroke: "currentColor"
				})
			});
		}
		function IconArrowDown({ size = 16, strokeWidth = 1.3, ...rest }) {
			return (0, react_jsx_runtime.jsx)("svg", {
				...baseSvgProps(size, strokeWidth, rest),
				children: (0, react_jsx_runtime.jsx)("path", {
					vectorEffect: "non-scaling-stroke",
					d: "M8 3V12.5M4 8.8L8 12.8L12 8.8",
					stroke: "currentColor"
				})
			});
		}
		function IconGripVertical({ size = 16, strokeWidth = 1.3, ...rest }) {
			return (0, react_jsx_runtime.jsxs)("svg", {
				...baseSvgProps(size, strokeWidth, rest),
				children: [
					(0, react_jsx_runtime.jsx)("circle", {
						cx: "5.8",
						cy: "4",
						r: "1",
						fill: "currentColor",
						stroke: "none"
					}),
					(0, react_jsx_runtime.jsx)("circle", {
						cx: "10.2",
						cy: "4",
						r: "1",
						fill: "currentColor",
						stroke: "none"
					}),
					(0, react_jsx_runtime.jsx)("circle", {
						cx: "5.8",
						cy: "8",
						r: "1",
						fill: "currentColor",
						stroke: "none"
					}),
					(0, react_jsx_runtime.jsx)("circle", {
						cx: "10.2",
						cy: "8",
						r: "1",
						fill: "currentColor",
						stroke: "none"
					}),
					(0, react_jsx_runtime.jsx)("circle", {
						cx: "5.8",
						cy: "12",
						r: "1",
						fill: "currentColor",
						stroke: "none"
					}),
					(0, react_jsx_runtime.jsx)("circle", {
						cx: "10.2",
						cy: "12",
						r: "1",
						fill: "currentColor",
						stroke: "none"
					})
				]
			});
		}
		function IconExternalLink({ size = 16, strokeWidth = 1.3, ...rest }) {
			return (0, react_jsx_runtime.jsxs)("svg", {
				...baseSvgProps(size, strokeWidth, rest),
				children: [(0, react_jsx_runtime.jsx)("path", {
					vectorEffect: "non-scaling-stroke",
					d: "M6.5 3.5H3.5C2.95 3.5 2.5 3.95 2.5 4.5V12.5C2.5 13.05 2.95 13.5 3.5 13.5H11.5C12.05 13.5 12.5 13.05 12.5 12.5V9.5",
					stroke: "currentColor"
				}), (0, react_jsx_runtime.jsx)("path", {
					vectorEffect: "non-scaling-stroke",
					d: "M9.5 2.5H13.5V6.5M13.3 2.7L7.5 8.5",
					stroke: "currentColor"
				})]
			});
		}
		function IconSliders({ size = 16, strokeWidth = 1.3, ...rest }) {
			return (0, react_jsx_runtime.jsxs)("svg", {
				...baseSvgProps(size, strokeWidth, rest),
				children: [
					(0, react_jsx_runtime.jsx)("path", {
						vectorEffect: "non-scaling-stroke",
						d: "M2.5 4.5H5.5M8.5 4.5H13.5M2.5 8H9.5M12.5 8H13.5M2.5 11.5H4.5M7.5 11.5H13.5",
						stroke: "currentColor"
					}),
					(0, react_jsx_runtime.jsx)("circle", {
						vectorEffect: "non-scaling-stroke",
						cx: "7",
						cy: "4.5",
						r: "1.5",
						stroke: "currentColor"
					}),
					(0, react_jsx_runtime.jsx)("circle", {
						vectorEffect: "non-scaling-stroke",
						cx: "11",
						cy: "8",
						r: "1.5",
						stroke: "currentColor"
					}),
					(0, react_jsx_runtime.jsx)("circle", {
						vectorEffect: "non-scaling-stroke",
						cx: "6",
						cy: "11.5",
						r: "1.5",
						stroke: "currentColor"
					})
				]
			});
		}
		//#endregion
		//#region lib/types/client/ui/Banner.js
		function defaultBannerIcon(variant) {
			switch (variant) {
				case "error": return (0, react_jsx_runtime.jsx)(IconWarning, {});
				case "warn": return (0, react_jsx_runtime.jsx)(IconWarningTriangle, {});
				case "success": return (0, react_jsx_runtime.jsx)(IconCheckCircle, {});
				default: return (0, react_jsx_runtime.jsx)(IconInfo, {});
			}
		}
		function Banner({ variant = "info", title, description, actions, children, icon, className }) {
			const classes = [
				"dsh-cs-banner",
				`dsh-cs-banner--${variant}`,
				className
			].filter(Boolean).join(" ");
			return (0, react_jsx_runtime.jsxs)("div", {
				className: classes,
				role: variant === "error" ? "alert" : "status",
				children: [(0, react_jsx_runtime.jsx)("span", {
					className: "dsh-cs-banner-icon",
					"aria-hidden": "true",
					children: icon ?? defaultBannerIcon(variant)
				}), (0, react_jsx_runtime.jsxs)("div", {
					className: "dsh-cs-banner-body",
					children: [
						(0, react_jsx_runtime.jsxs)("div", {
							className: "dsh-cs-banner-head",
							children: [(0, react_jsx_runtime.jsx)("span", {
								className: "dsh-cs-banner-title",
								children: title
							}), actions !== void 0 && actions !== null ? (0, react_jsx_runtime.jsx)("div", {
								className: "dsh-cs-banner-actions",
								children: actions
							}) : null]
						}),
						description !== void 0 && description !== null && description !== "" ? (0, react_jsx_runtime.jsx)("p", {
							className: "dsh-cs-banner-desc",
							children: description
						}) : null,
						children
					]
				})]
			});
		}
		const bannerStyles = `
.dsh-cs-banner {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 12px 16px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-lg);
  background: var(--dsw-alias-bg-layer-1);
  font-size: 13px;
  line-height: 20px;
  color: var(--dsw-alias-label-primary);
}

.dsh-cs-banner-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 16px;
  height: 20px;
}

.dsh-cs-banner-body {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.dsh-cs-banner-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 12px;
}

.dsh-cs-banner-title {
  font-size: 13px;
  line-height: 20px;
  font-weight: 500;
  color: var(--dsw-alias-label-primary);
}

.dsh-cs-banner-actions {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex: none;
}

.dsh-cs-banner-desc {
  margin: 0;
  font-size: 13px;
  line-height: 20px;
  color: var(--dsw-alias-label-secondary);
}

.dsh-cs-banner--error {
  border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 24%, transparent);
  background: var(--dsw-alias-interactive-bg-hover-danger);
}

.dsh-cs-banner--error .dsh-cs-banner-icon {
  color: var(--dsw-alias-state-error-primary);
}

.dsh-cs-banner--warn {
  border-color: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 28%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 8%, transparent);
}

.dsh-cs-banner--warn .dsh-cs-banner-icon {
  color: var(--dsw-alias-state-warn-primary);
}

.dsh-cs-banner--info .dsh-cs-banner-icon {
  color: var(--dsw-alias-state-business-primary);
}

.dsh-cs-banner--success .dsh-cs-banner-icon {
  color: var(--dsw-alias-state-success-primary);
}
`;
		//#endregion
		//#region lib/types/client/ui/Button.js
		const Button = (0, react.forwardRef)(function Button({ variant = "secondary", size = "md", icon, loading = false, disabled, type = "button", className, children, onClick, "aria-disabled": ariaDisabled, ...rest }, ref) {
			const isDisabled = Boolean(disabled || loading);
			const classes = [
				"dsh-cs-btn",
				`dsh-cs-btn--${size}`,
				`dsh-cs-btn--${variant}`,
				className
			].filter(Boolean).join(" ");
			return (0, react_jsx_runtime.jsxs)("button", {
				ref,
				type,
				className: classes,
				disabled: isDisabled,
				"aria-busy": loading || void 0,
				"aria-disabled": ariaDisabled ?? (isDisabled ? true : void 0),
				onClick: (event) => {
					if (isDisabled) {
						event.preventDefault();
						return;
					}
					onClick?.(event);
				},
				...rest,
				children: [icon !== void 0 && icon !== null ? (0, react_jsx_runtime.jsx)("span", {
					className: "dsh-cs-btn-icon",
					"aria-hidden": "true",
					children: icon
				}) : null, children]
			});
		});
		const buttonStyles = `
.dsh-cs-btn {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 32px;
  padding: 0 16px;
  border: 0;
  border-radius: var(--dsw-radius-md);
  font-family: inherit;
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  white-space: nowrap;
  cursor: pointer;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  transition: background-color var(--ds-transition-duration-fast) var(--ds-ease-in-out),
    color var(--ds-transition-duration-fast) var(--ds-ease-in-out),
    opacity var(--ds-transition-duration-fast) var(--ds-ease-in-out);
}

.dsh-cs-btn-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
}

.dsh-cs-btn--sm {
  height: 28px;
  padding: 0 12px;
  font-size: 12px;
  line-height: 18px;
  border-radius: var(--dsw-radius-sm);
}

.dsh-cs-btn--md {
  height: 32px;
  padding: 0 16px;
  font-size: 13px;
  line-height: 20px;
  border-radius: var(--dsw-radius-md);
}

.dsh-cs-btn--primary {
  background: var(--dsw-alias-button-primary-fill);
  color: var(--dsw-alias-label-primary-foreground);
}

@media (hover: hover) {
  .dsh-cs-btn--primary:hover:not(:disabled) {
    background: var(--dsw-alias-button-primary-hover);
  }
}

.dsh-cs-btn--secondary {
  background: transparent;
  color: var(--dsw-alias-label-primary);
  box-shadow: inset 0 0 0 0.5px var(--dsw-alias-border-l4);
}

@media (hover: hover) {
  .dsh-cs-btn--secondary:hover:not(:disabled) {
    background: var(--dsw-alias-interactive-bg-hover);
  }
}

.dsh-cs-btn--secondary:active:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-active);
}

.dsh-cs-btn--ghost {
  background: transparent;
  color: var(--dsw-alias-label-secondary);
}

@media (hover: hover) {
  .dsh-cs-btn--ghost:hover:not(:disabled) {
    background: var(--dsw-alias-interactive-bg-hover);
    color: var(--dsw-alias-label-primary);
  }
}

.dsh-cs-btn--ghost:active:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-active);
}

.dsh-cs-btn--danger {
  background: var(--dsw-alias-state-error-primary);
  color: var(--dsw-alias-label-primary-foreground);
}

@media (hover: hover) {
  .dsh-cs-btn--danger:hover:not(:disabled) {
    opacity: 0.9;
  }
}

.dsh-cs-btn--danger-outline {
  background: transparent;
  color: var(--dsw-alias-state-error-primary);
  box-shadow: inset 0 0 0 0.5px color-mix(in srgb, var(--dsw-alias-state-error-primary) 30%, transparent);
}

@media (hover: hover) {
  .dsh-cs-btn--danger-outline:hover:not(:disabled) {
    background: var(--dsw-alias-interactive-bg-hover-danger);
  }
}

.dsh-cs-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.dsh-cs-btn:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .dsh-cs-btn {
    transition: none;
  }
}
`;
		//#endregion
		//#region lib/types/client/ui/IconButton.js
		const IconButton = (0, react.forwardRef)(function IconButton({ danger = false, icon, children, type = "button", className, ...rest }, ref) {
			const classes = [
				"dsh-cs-icon-btn",
				danger ? "dsh-cs-icon-btn--danger" : void 0,
				className
			].filter(Boolean).join(" ");
			return (0, react_jsx_runtime.jsx)("button", {
				ref,
				type,
				className: classes,
				...rest,
				children: icon ?? children
			});
		});
		const iconButtonStyles = `
.dsh-cs-icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: var(--dsw-radius-sm);
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
  transition: background-color var(--ds-transition-duration-fast) var(--ds-ease-in-out),
    color var(--ds-transition-duration-fast) var(--ds-ease-in-out);
}

@media (hover: hover) {
  .dsh-cs-icon-btn:hover:not(:disabled) {
    background: var(--dsw-alias-interactive-bg-hover);
    color: var(--dsw-alias-label-primary);
  }
}

.dsh-cs-icon-btn:active:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-active);
}

.dsh-cs-icon-btn--danger {
  color: var(--dsw-alias-state-error-primary);
}

@media (hover: hover) {
  .dsh-cs-icon-btn--danger:hover:not(:disabled) {
    background: var(--dsw-alias-interactive-bg-hover-danger);
    color: var(--dsw-alias-state-error-primary);
  }
}

.dsh-cs-icon-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.dsh-cs-icon-btn:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 1px;
}

@media (prefers-reduced-motion: reduce) {
  .dsh-cs-icon-btn {
    transition: none;
  }
}
`;
		//#endregion
		//#region lib/types/client/ui/PortalContext.js
		const InlineDocumentPortal = ({ children, onKeyDown, onKeyDownCapture }) => {
			(0, react.useEffect)(() => {
				const handleKeyDown = (event) => {
					onKeyDown?.(event);
				};
				const handleKeyDownCapture = (event) => {
					onKeyDownCapture?.(event);
				};
				document.addEventListener("keydown", handleKeyDown);
				if (onKeyDownCapture !== void 0) document.addEventListener("keydown", handleKeyDownCapture, true);
				return () => {
					document.removeEventListener("keydown", handleKeyDown);
					if (onKeyDownCapture !== void 0) document.removeEventListener("keydown", handleKeyDownCapture, true);
				};
			}, [onKeyDown, onKeyDownCapture]);
			return (0, react_jsx_runtime.jsx)(react_jsx_runtime.Fragment, { children });
		};
		const PortalComponentContext = (0, react.createContext)(InlineDocumentPortal);
		function DefaultPortalProvider({ children }) {
			return (0, react_jsx_runtime.jsx)(PortalComponentContext.Provider, {
				value: InlineDocumentPortal,
				children
			});
		}
		function HostPortalProvider({ useDocumentPortal, children }) {
			const portalComponent = useDocumentPortal();
			return (0, react_jsx_runtime.jsx)(PortalComponentContext.Provider, {
				value: portalComponent,
				children
			});
		}
		function PortalProvider({ useDocumentPortal, children }) {
			if (!useDocumentPortal) return (0, react_jsx_runtime.jsx)(DefaultPortalProvider, { children });
			return (0, react_jsx_runtime.jsx)(HostPortalProvider, {
				useDocumentPortal,
				children
			});
		}
		function useDocumentPortalComponent() {
			return (0, react.useContext)(PortalComponentContext);
		}
		//#endregion
		//#region lib/types/client/ui/z-index.js
		/** Stacking layer for plugin modals rendered via the host document portal. */
		const Z_INDEX = { MODAL: 1e3 };
		//#endregion
		//#region lib/types/client/ui/Modal.js
		const FOCUSABLE_SELECTOR = "button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex=\"-1\"])";
		const handledKeyEvents = /* @__PURE__ */ new WeakSet();
		function getFocusableElements(root) {
			return Array.from(root.querySelectorAll(FOCUSABLE_SELECTOR)).filter((el) => el.closest("[hidden]") === null && el.getAttribute("aria-hidden") !== "true");
		}
		function Modal({ open, onClose, title, titleIcon, closeLabel, children, footer, maxWidth, zIndex = Z_INDEX.MODAL, dismissible = true, initialFocusRef, className }) {
			const titleId = (0, react.useId)();
			const dialogRef = (0, react.useRef)(null);
			const previousFocusRef = (0, react.useRef)(null);
			const wasOpenRef = (0, react.useRef)(false);
			const onCloseRef = (0, react.useRef)(onClose);
			onCloseRef.current = onClose;
			const dismissibleRef = (0, react.useRef)(dismissible);
			dismissibleRef.current = dismissible;
			const openRef = (0, react.useRef)(open);
			openRef.current = open;
			const Portal = useDocumentPortalComponent();
			const handleDocumentKeyDown = (0, react.useRef)((event) => {
				if (!openRef.current || handledKeyEvents.has(event)) return;
				handledKeyEvents.add(event);
				if (event.key === "Escape") {
					if (dismissibleRef.current) {
						event.preventDefault();
						onCloseRef.current();
					}
					return;
				}
				if (event.key !== "Tab") return;
				const root = dialogRef.current;
				if (root === null) return;
				const focusable = getFocusableElements(root);
				if (focusable.length === 0) {
					event.preventDefault();
					root.focus();
					return;
				}
				const first = focusable[0];
				const last = focusable[focusable.length - 1];
				if (first === void 0 || last === void 0) return;
				const active = document.activeElement;
				if (event.shiftKey) {
					if (active === first || active === root || active === null || !root.contains(active)) {
						event.preventDefault();
						last.focus();
					}
				} else if (active === last || active === null || !root.contains(active)) {
					event.preventDefault();
					first.focus();
				}
			}).current;
			(0, react.useLayoutEffect)(() => {
				if (open && !wasOpenRef.current) {
					previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
					wasOpenRef.current = true;
					const preferred = initialFocusRef?.current;
					if (preferred && preferred.isConnected) preferred.focus();
					else if (dialogRef.current) {
						const focusable = getFocusableElements(dialogRef.current);
						if (focusable[0]) focusable[0].focus();
						else dialogRef.current.focus();
					}
					return;
				}
				if (!open && wasOpenRef.current) {
					wasOpenRef.current = false;
					const prev = previousFocusRef.current;
					previousFocusRef.current = null;
					if (prev && prev.isConnected) prev.focus();
				}
			}, [open, initialFocusRef]);
			(0, react.useEffect)(() => {
				return () => {
					if (wasOpenRef.current) {
						wasOpenRef.current = false;
						const prev = previousFocusRef.current;
						previousFocusRef.current = null;
						if (prev && prev.isConnected) prev.focus();
					}
				};
			}, []);
			if (!open) return null;
			const dialogClasses = ["dsh-cs-modal-dialog", className].filter(Boolean).join(" ");
			const hasHeader = title !== void 0 || titleIcon !== void 0;
			return (0, react_jsx_runtime.jsx)(Portal, {
				onKeyDown: handleDocumentKeyDown,
				children: (0, react_jsx_runtime.jsxs)("div", {
					className: "dsh-cs-modal-root",
					role: "presentation",
					style: zIndex !== Z_INDEX.MODAL ? { zIndex } : void 0,
					onKeyDown: (event) => {
						handleDocumentKeyDown(event.nativeEvent);
					},
					children: [(0, react_jsx_runtime.jsx)("div", {
						className: "dsh-cs-modal-mask",
						"aria-hidden": "true",
						onClick: () => {
							if (dismissible) onClose();
						}
					}), (0, react_jsx_runtime.jsxs)("div", {
						ref: dialogRef,
						tabIndex: -1,
						className: dialogClasses,
						role: "dialog",
						"aria-modal": "true",
						"aria-labelledby": title !== void 0 ? titleId : void 0,
						style: maxWidth !== void 0 ? { width: `min(${maxWidth}px, 100%)` } : void 0,
						children: [
							hasHeader ? (0, react_jsx_runtime.jsxs)("div", {
								className: "dsh-cs-modal-header",
								children: [(0, react_jsx_runtime.jsxs)("h2", {
									className: "dsh-cs-modal-title",
									id: titleId,
									children: [titleIcon !== void 0 && titleIcon !== null ? (0, react_jsx_runtime.jsx)("span", {
										className: "dsh-cs-modal-title-icon",
										"aria-hidden": "true",
										children: titleIcon
									}) : null, (0, react_jsx_runtime.jsx)("span", { children: title })]
								}), (0, react_jsx_runtime.jsx)(IconButton, {
									"aria-label": closeLabel,
									disabled: !dismissible,
									onClick: () => {
										if (dismissible) onClose();
									},
									icon: (0, react_jsx_runtime.jsx)(IconClose, {})
								})]
							}) : null,
							(0, react_jsx_runtime.jsx)("div", {
								className: "dsh-cs-modal-body",
								children
							}),
							footer !== void 0 && footer !== null ? (0, react_jsx_runtime.jsx)("div", {
								className: "dsh-cs-modal-footer",
								children: footer
							}) : null
						]
					})]
				})
			});
		}
		const modalStyles = `
.dsh-cs-modal-root {
  pointer-events: auto;
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: max(24px, var(--dsh-frame-overlay-top, 24px)) 24px;
}

.dsh-cs-modal-mask {
  position: absolute;
  inset: 0;
  backdrop-filter: var(--dsw-mask-blur);
}

.dsh-cs-modal-mask::after {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--dsw-alias-bg-mask-1);
  animation: dsh-cs-modal-enter var(--ds-transition-duration) var(--ds-ease-in-out);
}

.dsh-cs-modal-dialog {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: min(480px, 100%);
  max-height: calc(100dvh - 48px);
  padding: 0 0 24px;
  overflow: hidden;
  border: 0;
  border-radius: var(--dsw-radius-panel);
  background: var(--dsw-alias-bg-layer-2);
  box-shadow: var(--dsw-elevation-prominent);
  animation: dsh-cs-modal-enter var(--ds-transition-duration) var(--ds-ease-in-out);
  font-family: var(--dsw-font-family, inherit);
  color: var(--dsw-alias-label-primary);
}

@keyframes dsh-cs-modal-enter {
  from { opacity: 0; }
  to { opacity: 1; }
}

.dsh-cs-modal-dialog:focus-visible {
  outline: none;
}

.dsh-cs-modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex: none;
  padding: 20px 24px 0;
}

.dsh-cs-modal-title {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
  color: var(--dsw-alias-label-primary);
}

.dsh-cs-modal-title-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  color: var(--dsw-alias-state-warn-primary);
}

.dsh-cs-modal-body {
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1 1 auto;
  min-height: 0;
  padding: 0 24px;
  overflow-y: auto;
  overscroll-behavior: contain;
  --dsh-scrollbar-thumb: var(--dsw-alias-scrollbar-bg-l2);
  --dsh-scrollbar-thumb-hover: var(--dsw-alias-scrollbar-hover-l2);
}

.dsh-cs-modal-desc {
  margin: 0;
  font-size: 14px;
  line-height: 22px;
  color: var(--dsw-alias-label-secondary);
}

.dsh-cs-modal-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  flex: none;
  padding: 0 24px;
}

@media (prefers-reduced-motion: reduce) {
  .dsh-cs-modal-mask::after,
  .dsh-cs-modal-dialog {
    animation: none;
  }
}
`;
		//#endregion
		//#region lib/types/client/ui/ConfirmDialog.js
		/**
		* L2 confirmation dialog built on {@link Modal}.
		* Initial focus lands on Cancel so accidental Enter/Space cannot confirm.
		*/
		function ConfirmDialog({ open, title, description, children, cancelLabel, confirmLabel, closeLabel, busy = false, onCancel, onConfirm, maxWidth = 480 }) {
			const cancelButtonRef = (0, react.useRef)(null);
			return (0, react_jsx_runtime.jsxs)(Modal, {
				open,
				onClose: onCancel,
				title,
				titleIcon: (0, react_jsx_runtime.jsx)(IconWarningTriangle, {}),
				closeLabel,
				dismissible: !busy,
				initialFocusRef: cancelButtonRef,
				maxWidth,
				footer: (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [(0, react_jsx_runtime.jsx)(Button, {
					ref: cancelButtonRef,
					variant: "secondary",
					size: "md",
					disabled: busy,
					onClick: onCancel,
					children: cancelLabel
				}), (0, react_jsx_runtime.jsx)(Button, {
					variant: "danger",
					size: "md",
					loading: busy,
					onClick: onConfirm,
					children: confirmLabel
				})] }),
				children: [description !== void 0 && description !== null ? (0, react_jsx_runtime.jsx)("p", {
					className: "dsh-cs-modal-desc",
					children: description
				}) : null, children]
			});
		}
		const confirmDialogStyles = `
.dsh-cs-confirm-list {
  margin: 0;
  padding: 0;
  list-style: none;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-1);
}

.dsh-cs-confirm-item {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 12px;
  font-size: 13px;
  line-height: 20px;
}

.dsh-cs-confirm-item + .dsh-cs-confirm-item {
  border-top: 0.5px solid var(--dsw-alias-border-l3);
}

.dsh-cs-confirm-engine {
  font-weight: 500;
  color: var(--dsw-alias-label-primary);
}

.dsh-cs-confirm-keyref {
  font-family: var(--ds-font-family-code);
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
}

.dsh-cs-confirm-note {
  margin: 0;
  padding: 8px 12px;
  border: 0.5px solid color-mix(in srgb, var(--dsw-alias-state-warn-primary) 28%, transparent);
  border-radius: var(--dsw-radius-md);
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 8%, transparent);
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
}
`;
		//#endregion
		//#region lib/types/client/ui/Skeleton.js
		function SkeletonList({ rows = 5, ariaLabel, className }) {
			const classes = ["dsh-cs-list-shell", className].filter(Boolean).join(" ");
			return (0, react_jsx_runtime.jsxs)("div", {
				className: classes,
				"aria-busy": "true",
				"aria-label": ariaLabel,
				children: [(0, react_jsx_runtime.jsxs)("div", {
					className: "dsh-cs-skeleton-head",
					children: [
						(0, react_jsx_runtime.jsx)("span", { className: "dsh-cs-skeleton-fill dsh-cs-sk-head-sm" }),
						(0, react_jsx_runtime.jsx)("span", { className: "dsh-cs-skeleton-fill dsh-cs-sk-head-md" }),
						(0, react_jsx_runtime.jsx)("span", { className: "dsh-cs-skeleton-fill dsh-cs-sk-head-sm dsh-cs-sk-end" })
					]
				}), Array.from({ length: Math.max(1, rows) }, (_, index) => {
					const short = index % 2 === 1;
					return (0, react_jsx_runtime.jsxs)("div", {
						className: "dsh-cs-skeleton-row",
						children: [
							(0, react_jsx_runtime.jsx)("span", { className: "dsh-cs-skeleton-fill dsh-cs-sk-order" }),
							(0, react_jsx_runtime.jsxs)("div", {
								className: "dsh-cs-sk-main",
								children: [(0, react_jsx_runtime.jsxs)("div", {
									className: "dsh-cs-sk-line",
									children: [(0, react_jsx_runtime.jsx)("span", { className: short ? "dsh-cs-skeleton-fill dsh-cs-sk-name dsh-cs-sk-name--short" : "dsh-cs-skeleton-fill dsh-cs-sk-name" }), (0, react_jsx_runtime.jsx)("span", { className: "dsh-cs-skeleton-fill dsh-cs-sk-badge" })]
								}), (0, react_jsx_runtime.jsx)("span", { className: "dsh-cs-skeleton-fill dsh-cs-sk-meta" })]
							}),
							(0, react_jsx_runtime.jsx)("span", { className: "dsh-cs-skeleton-fill dsh-cs-sk-actions dsh-cs-sk-end" })
						]
					}, index);
				})]
			});
		}
		const skeletonStyles = `
.dsh-cs-skeleton-fill {
  display: block;
  border-radius: var(--dsw-radius-xs);
  background: var(--dsw-alias-bg-skeleton);
  animation: dsh-cs-skeleton-pulse 2s cubic-bezier(0.36, 0, 0.64, 1) infinite;
}

@keyframes dsh-cs-skeleton-pulse {
  0% { opacity: 1; }
  40% { opacity: 0.55; }
  80%, 100% { opacity: 1; }
}

.dsh-cs-skeleton-head {
  display: grid;
  grid-template-columns: 52px minmax(0, 1fr) auto;
  align-items: center;
  gap: 10px;
  height: 32px;
  padding: 0 12px;
  background: var(--dsw-alias-bg-layer-1);
  border-bottom: 0.5px solid var(--dsw-alias-border-l3);
}

.dsh-cs-skeleton-row {
  display: grid;
  grid-template-columns: 52px minmax(0, 1fr) auto;
  align-items: center;
  gap: 10px;
  min-height: 52px;
  padding: 8px 12px;
}

.dsh-cs-skeleton-row + .dsh-cs-skeleton-row {
  border-top: 0.5px solid var(--dsw-alias-border-l3);
}

.dsh-cs-sk-main {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}

.dsh-cs-sk-line {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.dsh-cs-sk-head-sm { width: 32px; height: 12px; }
.dsh-cs-sk-head-md { width: 52px; height: 12px; }
.dsh-cs-sk-order { width: 38px; height: 14px; }
.dsh-cs-sk-name { width: 48%; height: 14px; }
.dsh-cs-sk-name--short { width: 34%; }
.dsh-cs-sk-badge { width: 52px; height: 18px; border-radius: 999px; flex: none; }
.dsh-cs-sk-meta { width: 136px; max-width: 80%; height: 12px; }
.dsh-cs-sk-actions { width: 120px; height: 22px; }
.dsh-cs-sk-end { justify-self: end; }

@media (prefers-reduced-motion: reduce) {
  .dsh-cs-skeleton-fill {
    animation: none;
  }
}
`;
		//#endregion
		//#region lib/types/client/ui/Tabs.js
		function Tabs({ tabs, activeTab, onChange, ariaLabel, baseId, className }) {
			const tabRefs = (0, react.useRef)({});
			const onTabKeyDown = (event, index) => {
				if (tabs.length === 0) return;
				let nextIndex = null;
				if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
				else if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
				else if (event.key === "Home") nextIndex = 0;
				else if (event.key === "End") nextIndex = tabs.length - 1;
				if (nextIndex === null) return;
				event.preventDefault();
				const nextTab = tabs[nextIndex];
				if (nextTab === void 0) return;
				onChange(nextTab.id);
				tabRefs.current[nextTab.id]?.focus();
			};
			const classes = ["dsh-cs-tabs", className].filter(Boolean).join(" ");
			return (0, react_jsx_runtime.jsx)("div", {
				className: classes,
				role: "tablist",
				"aria-label": ariaLabel,
				children: tabs.map((tab, index) => {
					const selected = activeTab === tab.id;
					return (0, react_jsx_runtime.jsx)("button", {
						ref: (node) => {
							tabRefs.current[tab.id] = node;
						},
						type: "button",
						role: "tab",
						id: `${baseId}-tab-${tab.id}`,
						"aria-selected": selected,
						"aria-controls": `${baseId}-panel-${tab.id}`,
						tabIndex: selected ? 0 : -1,
						className: "dsh-cs-tab",
						onClick: () => {
							onChange(tab.id);
						},
						onKeyDown: (event) => {
							onTabKeyDown(event, index);
						},
						children: tab.label
					}, tab.id);
				})
			});
		}
		const tabsStyles = `
.dsh-cs-tabs {
  position: relative;
  display: inline-grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(max-content, 1fr);
  padding: 4px;
  border-radius: var(--dsw-radius-lg);
  background: var(--dsw-alias-bg-module-platform);
  max-width: 100%;
  overflow-x: auto;
  align-self: flex-start;
}

.dsh-cs-tab {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 32px;
  padding: 0 16px;
  border: 0;
  border-radius: var(--dsw-radius-md);
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font-family: inherit;
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  white-space: nowrap;
  cursor: pointer;
  transition: color var(--ds-transition-duration-fast) var(--ds-ease-in-out),
    background-color var(--ds-transition-duration-fast) var(--ds-ease-in-out);
}

.dsh-cs-tab[aria-selected='true'] {
  background: var(--dsw-alias-bg-layer-3);
  color: var(--dsw-alias-label-primary);
  font-weight: 500;
  box-shadow: inset 0 0 0 0.5px var(--dsw-alias-border-l3);
}

@media (hover: hover) {
  .dsh-cs-tab:hover:not([aria-selected='true']):not(:disabled) {
    color: var(--dsw-alias-label-primary);
  }
}

.dsh-cs-tab:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: -2px;
}

@media (prefers-reduced-motion: reduce) {
  .dsh-cs-tab {
    transition: none;
  }
}
`;
		//#endregion
		//#region lib/types/client/hooks/useEngineDragDrop.js
		function useEngineDragDrop({ enabledIds, onReorder, onDragStart }) {
			const [draggedId, setDraggedId] = react.useState(null);
			const [dragActive, setDragActive] = react.useState(false);
			const [targetIndex, setTargetIndex] = react.useState(null);
			const [rowWidth, setRowWidth] = react.useState(360);
			const [rowHeight, setRowHeight] = react.useState(56);
			const [initialTransform, setInitialTransform] = react.useState("");
			const containerRef = react.useRef(null);
			const floatingRef = react.useRef(null);
			const cleanupRef = react.useRef(null);
			const pendingRafRef = react.useRef(null);
			const latestPointerRef = react.useRef({
				x: 0,
				y: 0
			});
			const enabledIdsRef = react.useRef(enabledIds);
			enabledIdsRef.current = enabledIds;
			const onReorderRef = react.useRef(onReorder);
			onReorderRef.current = onReorder;
			const onDragStartRef = react.useRef(onDragStart);
			onDragStartRef.current = onDragStart;
			const dragRef = react.useRef({
				draggedId: null,
				dragActive: false,
				startX: 0,
				startY: 0,
				offsetX: 0,
				offsetY: 0,
				targetIndex: null,
				baseIds: []
			});
			const clearDragState = react.useCallback(() => {
				dragRef.current.draggedId = null;
				dragRef.current.dragActive = false;
				dragRef.current.targetIndex = null;
				setDraggedId(null);
				setDragActive(false);
				setTargetIndex(null);
			}, []);
			react.useEffect(() => {
				return () => {
					if (pendingRafRef.current !== null) {
						cancelAnimationFrame(pendingRafRef.current);
						pendingRafRef.current = null;
					}
					if (cleanupRef.current) {
						cleanupRef.current();
						cleanupRef.current = null;
					}
					document.body.classList.remove("dsh-cs-is-dragging");
				};
			}, []);
			const commitDrop = react.useCallback(() => {
				const dId = dragRef.current.draggedId;
				const tIdx = dragRef.current.targetIndex;
				const currentList = dragRef.current.baseIds;
				clearDragState();
				if (!dId || tIdx === null || currentList.length === 0) return;
				if (currentList.indexOf(dId) === -1) return;
				const others = currentList.filter((id) => id !== dId);
				const clampedIdx = Math.max(0, Math.min(others.length, tIdx));
				others.splice(clampedIdx, 0, dId);
				if (!(others.length === currentList.length && others.every((id, i) => id === currentList[i]))) onReorderRef.current(others);
			}, [clearDragState]);
			return {
				draggedId,
				dragActive,
				targetIndex,
				rowWidth,
				rowHeight,
				initialTransform,
				containerRef,
				floatingRef,
				handlePointerDown: react.useCallback((ev, id) => {
					if (ev.button !== 0) return;
					const rowEl = ev.currentTarget.closest("[data-engine-id]");
					if (!rowEl) return;
					const rect = rowEl.getBoundingClientRect();
					const offX = ev.clientX - rect.left;
					const offY = ev.clientY - rect.top;
					const baseIds = [...enabledIdsRef.current];
					const initialSlot = baseIds.indexOf(id);
					setRowWidth(rect.width);
					setRowHeight(rect.height || 56);
					setInitialTransform(`translate3d(${rect.left}px, ${rect.top}px, 0)`);
					const containerEl = containerRef.current;
					const initialContainerTop = containerEl ? containerEl.getBoundingClientRect().top : 0;
					let scrollDelta = 0;
					const otherRowMidpoints = [];
					if (containerEl) {
						const rows = Array.from(containerEl.querySelectorAll("[data-engine-id]"));
						let otherIdx = 0;
						for (const el of rows) {
							const itemId = el.getAttribute("data-engine-id");
							if (!itemId || itemId === id) continue;
							const r = el.getBoundingClientRect();
							otherRowMidpoints.push({
								slotIndex: otherIdx,
								baseCenterY: r.top + r.height / 2
							});
							otherIdx++;
						}
					}
					latestPointerRef.current = {
						x: ev.clientX,
						y: ev.clientY
					};
					dragRef.current = {
						draggedId: id,
						dragActive: false,
						startX: ev.clientX,
						startY: ev.clientY,
						offsetX: offX,
						offsetY: offY,
						targetIndex: initialSlot >= 0 ? initialSlot : 0,
						baseIds
					};
					setDraggedId(id);
					setDragActive(false);
					setTargetIndex(initialSlot >= 0 ? initialSlot : 0);
					if (cleanupRef.current) cleanupRef.current();
					const calculateNextSlot = (clientY) => {
						if (otherRowMidpoints.length === 0) return 0;
						let nextSlot = otherRowMidpoints.length;
						for (const item of otherRowMidpoints) if (clientY < item.baseCenterY - scrollDelta) {
							nextSlot = item.slotIndex;
							break;
						}
						return nextSlot;
					};
					const updateFrame = () => {
						pendingRafRef.current = null;
						if (!dragRef.current.dragActive) return;
						const { offsetX, offsetY } = dragRef.current;
						const currX = latestPointerRef.current.x - offsetX;
						const currY = latestPointerRef.current.y - offsetY;
						if (floatingRef.current) floatingRef.current.style.transform = `translate3d(${currX}px, ${currY}px, 0)`;
						const nextSlot = calculateNextSlot(latestPointerRef.current.y);
						if (dragRef.current.targetIndex !== nextSlot) {
							dragRef.current.targetIndex = nextSlot;
							setTargetIndex(nextSlot);
						}
					};
					const cleanupEvents = () => {
						window.removeEventListener("pointermove", handlePointerMove);
						window.removeEventListener("pointerup", handlePointerUp);
						window.removeEventListener("pointercancel", handleCancel);
						window.removeEventListener("keydown", handleKeyDown);
						window.removeEventListener("scroll", handleScroll, true);
						document.body.classList.remove("dsh-cs-is-dragging");
						cleanupRef.current = null;
					};
					const handleCancel = () => {
						if (pendingRafRef.current !== null) {
							cancelAnimationFrame(pendingRafRef.current);
							pendingRafRef.current = null;
						}
						cleanupEvents();
						clearDragState();
					};
					const handlePointerMove = (moveEv) => {
						if (!dragRef.current.draggedId) return;
						latestPointerRef.current.x = moveEv.clientX;
						latestPointerRef.current.y = moveEv.clientY;
						if (!dragRef.current.dragActive) {
							if (Math.hypot(moveEv.clientX - dragRef.current.startX, moveEv.clientY - dragRef.current.startY) > 3) {
								dragRef.current.dragActive = true;
								setDragActive(true);
								document.body.classList.add("dsh-cs-is-dragging");
								onDragStartRef.current?.(dragRef.current.draggedId);
							} else return;
						}
						if (pendingRafRef.current === null) pendingRafRef.current = requestAnimationFrame(updateFrame);
					};
					const handleScroll = () => {
						const cont = containerRef.current;
						if (cont) scrollDelta = initialContainerTop - cont.getBoundingClientRect().top;
						if (dragRef.current.dragActive && pendingRafRef.current === null) pendingRafRef.current = requestAnimationFrame(updateFrame);
					};
					const handlePointerUp = () => {
						if (pendingRafRef.current !== null) {
							cancelAnimationFrame(pendingRafRef.current);
							pendingRafRef.current = null;
						}
						cleanupEvents();
						if (dragRef.current.dragActive) {
							dragRef.current.targetIndex = calculateNextSlot(latestPointerRef.current.y);
							commitDrop();
						} else clearDragState();
					};
					const handleKeyDown = (keyEv) => {
						if (keyEv.key === "Escape") handleCancel();
					};
					cleanupRef.current = cleanupEvents;
					window.addEventListener("pointermove", handlePointerMove);
					window.addEventListener("pointerup", handlePointerUp);
					window.addEventListener("pointercancel", handleCancel);
					window.addEventListener("keydown", handleKeyDown);
					window.addEventListener("scroll", handleScroll, {
						passive: true,
						capture: true
					});
				}, [clearDragState, commitDrop])
			};
		}
		//#endregion
		//#region lib/types/client/ui/Badge.js
		function StateDot({ variant = "active", className, ...rest }) {
			const classes = [
				"dsh-cs-dot",
				`dsh-cs-dot--${variant}`,
				className
			].filter(Boolean).join(" ");
			return (0, react_jsx_runtime.jsx)("span", {
				className: classes,
				"aria-hidden": "true",
				...rest
			});
		}
		function Badge({ variant = "neutral", dot, className, children, ...rest }) {
			const classes = [
				"dsh-cs-badge",
				`dsh-cs-badge--${variant}`,
				className
			].filter(Boolean).join(" ");
			return (0, react_jsx_runtime.jsxs)("span", {
				className: classes,
				...rest,
				children: [dot !== void 0 ? (0, react_jsx_runtime.jsx)(StateDot, { variant: dot }) : null, children]
			});
		}
		const badgeStyles = `
.dsh-cs-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 1px 8px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  white-space: nowrap;
}

.dsh-cs-badge--neutral {
  background: var(--dsw-alias-bg-module-platform);
  color: var(--dsw-alias-label-secondary);
}

.dsh-cs-badge--outline {
  box-shadow: inset 0 0 0 0.5px var(--dsw-alias-border-l4);
  color: var(--dsw-alias-label-tertiary);
}

.dsh-cs-badge--info {
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 12%, transparent);
  color: var(--dsw-alias-state-business-primary);
}

.dsh-cs-badge--warn {
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 14%, transparent);
  color: color-mix(in srgb, var(--dsw-alias-state-warn-label) 45%, var(--dsw-alias-label-primary));
}

.dsh-cs-badge--danger {
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 12%, transparent);
  color: var(--dsw-alias-state-error-primary);
}

.dsh-cs-badge--success {
  background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 12%, transparent);
  color: color-mix(in srgb, var(--dsw-alias-state-success-primary) 65%, var(--dsw-alias-label-primary));
}

.dsh-cs-dot {
  display: inline-block;
  flex: none;
  width: 6px;
  height: 6px;
  border-radius: 50%;
}

.dsh-cs-dot--active {
  background: var(--dsw-alias-state-business-primary);
  animation: dsh-cs-pulse 1.8s ease-in-out infinite;
}

.dsh-cs-dot--warn {
  background: var(--dsw-alias-state-warn-primary);
}

.dsh-cs-dot--success {
  background: var(--dsw-alias-state-success-primary);
}

.dsh-cs-dot--danger {
  background: var(--dsw-alias-state-error-primary);
}

.dsh-cs-dot--neutral {
  background: var(--dsw-alias-border-l4);
}

@keyframes dsh-cs-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}

@media (prefers-reduced-motion: reduce) {
  .dsh-cs-dot--active {
    animation: none;
  }
}
`;
		//#endregion
		//#region lib/types/client/ui/ChangeBar.js
		/**
		* Inline unsaved-changes strip modeled on Session Manager's BatchBar.
		* Positioned above the engine list instead of floating over content.
		*/
		function ChangeBar({ visible, regionLabel, summaryText, hasWarning = false, actions, className }) {
			if (!visible) return null;
			const classes = ["dsh-cs-change-bar", className].filter(Boolean).join(" ");
			return (0, react_jsx_runtime.jsxs)("div", {
				className: classes,
				role: "region",
				"aria-label": regionLabel,
				children: [(0, react_jsx_runtime.jsxs)("div", {
					className: "dsh-cs-change-left",
					children: [(0, react_jsx_runtime.jsx)(StateDot, { variant: hasWarning ? "danger" : "warn" }), (0, react_jsx_runtime.jsx)("span", {
						className: "dsh-cs-change-text",
						children: summaryText
					})]
				}), (0, react_jsx_runtime.jsx)("div", {
					className: "dsh-cs-change-actions",
					children: actions
				})]
			});
		}
		const changeBarStyles = `
.dsh-cs-change-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
  min-height: 40px;
  padding: 6px 12px;
  border: 0.5px solid var(--dsw-alias-border-l4);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-2);
}

.dsh-cs-change-left {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  flex: 1 1 200px;
}

.dsh-cs-change-text {
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  color: var(--dsw-alias-label-primary);
}

.dsh-cs-change-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  flex: none;
}
`;
		//#endregion
		//#region lib/types/client/ui/EmptyState.js
		function EmptyState({ icon, title, description, extra, action, className }) {
			const classes = ["dsh-cs-empty", className].filter(Boolean).join(" ");
			return (0, react_jsx_runtime.jsxs)("div", {
				className: classes,
				children: [
					icon !== void 0 && icon !== null ? (0, react_jsx_runtime.jsx)("span", {
						className: "dsh-cs-empty-icon",
						"aria-hidden": "true",
						children: icon
					}) : null,
					(0, react_jsx_runtime.jsx)("p", {
						className: "dsh-cs-empty-title",
						children: title
					}),
					description !== void 0 && description !== null && description !== "" ? (0, react_jsx_runtime.jsx)("p", {
						className: "dsh-cs-empty-desc",
						children: description
					}) : null,
					extra !== void 0 && extra !== null ? (0, react_jsx_runtime.jsx)("div", {
						className: "dsh-cs-empty-extra",
						children: extra
					}) : null,
					action !== void 0 && action !== null ? (0, react_jsx_runtime.jsx)("div", {
						className: "dsh-cs-empty-action",
						children: action
					}) : null
				]
			});
		}
		const emptyStateStyles = `
.dsh-cs-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 32px 16px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-lg);
  background: var(--dsw-alias-bg-layer-1);
  text-align: center;
}

.dsh-cs-empty-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: var(--dsw-radius-md);
  border: 0.5px solid var(--dsw-alias-border-l3);
  color: var(--dsw-alias-label-tertiary);
}

.dsh-cs-empty-title {
  margin: 0;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  color: var(--dsw-alias-label-primary);
}

.dsh-cs-empty-desc {
  margin: 0;
  max-width: 460px;
  font-size: 13px;
  line-height: 20px;
  color: var(--dsw-alias-label-tertiary);
}

.dsh-cs-empty-extra {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 6px;
  margin-top: 4px;
  max-width: 560px;
}

.dsh-cs-empty-action {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 4px;
}
`;
		//#endregion
		//#region lib/types/client/ui/Switch.js
		/**
		* Two-state toggle styled strictly after DSH's native Switch primitive.
		*/
		function Switch({ checked, onChange, label, disabled = false, title, className }) {
			const classes = ["dsh-cs-switch", className].filter(Boolean).join(" ");
			return (0, react_jsx_runtime.jsx)("button", {
				type: "button",
				role: "switch",
				"aria-checked": checked,
				"aria-label": label,
				title,
				disabled,
				className: classes,
				onClick: (event) => {
					event.stopPropagation();
					if (!disabled) onChange(!checked);
				},
				children: (0, react_jsx_runtime.jsx)("span", {
					className: "dsh-cs-switch-thumb",
					"aria-hidden": "true"
				})
			});
		}
		const switchStyles = `
.dsh-cs-switch {
  box-sizing: border-box;
  position: relative;
  flex: 0 0 auto;
  width: 36px;
  height: 20px;
  padding: 2px;
  border: 0;
  border-radius: 999px;
  corner-shape: round;
  background: var(--dsw-alias-border-l3);
  cursor: pointer;
}

.dsh-cs-switch[aria-checked='true'] {
  background: var(--dsw-alias-brand-primary);
}

.dsh-cs-switch:disabled {
  cursor: default;
  opacity: 0.5;
}

.dsh-cs-switch:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 2px;
}

.dsh-cs-switch-thumb {
  display: block;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  corner-shape: round;
  background: var(--dsw-alias-label-primary-foreground);
  transition: transform 120ms ease;
}

.dsh-cs-switch[aria-checked='false'] .dsh-cs-switch-thumb {
  background: var(--dsw-alias-switch-thumb);
}

.dsh-cs-switch[aria-checked='true'] .dsh-cs-switch-thumb {
  transform: translateX(16px);
}

@media (prefers-reduced-motion: reduce) {
  .dsh-cs-switch-thumb {
    transition: none;
  }
}
`;
		//#endregion
		//#region lib/types/client/components/EngineRow.js
		const BING_MARKETS = [
			"zh-CN",
			"zh-TW",
			"en-US",
			"en-GB",
			"ja-JP",
			"ru-RU",
			"de-DE",
			"fr-FR"
		];
		function getEngineTypeBadge(type, t) {
			switch (type) {
				case "bridge": return {
					variant: "info",
					label: t("badge.bridge")
				};
				case "keyed": return {
					variant: "neutral",
					label: t("badge.keyed")
				};
				default: return {
					variant: "outline",
					label: t("badge.free")
				};
			}
		}
		function shouldIgnoreRowClick(target) {
			if (!(target instanceof Element)) return false;
			if (target.closest("button, input, select, textarea, a, label, [role=\"switch\"]")) return true;
			const selection = window.getSelection?.();
			if (selection && selection.toString().trim().length > 0) return true;
			return false;
		}
		function EngineRow({ engineDef, engineConfig, enabled, index = 0, totalEnabled = 0, expanded, isDraggingSource = false, defaultTimeout, draft, onToggleExpand, onMoveUp, onMoveDown, onDragHandlePointerDown }) {
			const { t } = useI18n();
			const baseId = (0, react.useId)();
			const drawerId = `${baseId}-drawer`;
			const timeoutId = `${baseId}-timeout`;
			const keyRefId = `${baseId}-keyref`;
			const apiKeyId = `${baseId}-apikey`;
			const marketId = `${baseId}-market`;
			const searxngId = `${baseId}-searxng`;
			const displayName = t(`engines.${engineDef.id}.name`);
			const typeBadge = getEngineTypeBadge(engineDef.type, t);
			const isMarkedForClear = draft.clearedEngineIds.includes(engineDef.id);
			const apiKeyInput = draft.keyInputs[engineDef.id] ?? "";
			const hasDraftKey = !isMarkedForClear && apiKeyInput.trim().length > 0;
			const [timeoutText, setTimeoutText] = (0, react.useState)(engineConfig.timeout !== void 0 ? String(engineConfig.timeout) : "");
			const [timeoutInvalid, setTimeoutInvalid] = (0, react.useState)(false);
			const savedInstancesText = Array.isArray(engineConfig.instances) ? engineConfig.instances.join(", ") : "";
			const [searxngText, setSearxngText] = (0, react.useState)(savedInstancesText);
			const searxngTextRef = (0, react.useRef)(searxngText);
			searxngTextRef.current = searxngText;
			(0, react.useEffect)(() => {
				setTimeoutText(engineConfig.timeout !== void 0 ? String(engineConfig.timeout) : "");
				setTimeoutInvalid(false);
			}, [engineConfig.timeout]);
			(0, react.useEffect)(() => {
				const parsedLocal = searxngTextRef.current.split(",").map((s) => s.trim()).filter(Boolean);
				const savedArr = savedInstancesText.split(",").map((s) => s.trim()).filter(Boolean);
				if (!(parsedLocal.length === savedArr.length && parsedLocal.every((item, i) => item === savedArr[i]))) setSearxngText(savedInstancesText);
			}, [savedInstancesText]);
			const keyState = engineDef.type === "bridge" ? {
				dot: "neutral",
				label: t("config.keyBridgeHint"),
				muted: true
			} : engineDef.type === "free" ? {
				dot: "neutral",
				label: t("config.keyNotApplicable"),
				muted: true
			} : isMarkedForClear ? {
				dot: "danger",
				label: t("config.keyMarkedClear"),
				muted: false
			} : hasDraftKey ? {
				dot: "warn",
				label: t("config.keyDraftSet"),
				muted: false
			} : engineDef.hasKey ? engineDef.keySource === "credentials" ? {
				dot: "success",
				label: t("config.keyConfigured"),
				muted: false
			} : {
				dot: "active",
				label: t("config.keyEnv"),
				muted: false
			} : {
				dot: "neutral",
				label: t("config.keyMissing"),
				muted: true
			};
			const timeoutDisplay = engineConfig.timeout !== void 0 ? t("config.timeoutCustom", { ms: engineConfig.timeout }) : t("config.timeoutInherit", { ms: defaultTimeout });
			const handleRowClick = (ev) => {
				if (shouldIgnoreRowClick(ev.target)) return;
				onToggleExpand(engineDef.id);
			};
			const handleTimeoutChange = (raw) => {
				setTimeoutText(raw);
				const trimmed = raw.trim();
				if (trimmed === "") {
					setTimeoutInvalid(false);
					draft.setEngineConfig(engineDef.id, { timeout: void 0 });
					return;
				}
				const num = Number(trimmed);
				if (Number.isInteger(num) && num > 0) {
					setTimeoutInvalid(false);
					draft.setEngineConfig(engineDef.id, { timeout: num });
				} else setTimeoutInvalid(true);
			};
			const handleTimeoutBlur = () => {
				const trimmed = timeoutText.trim();
				if (trimmed === "") {
					setTimeoutInvalid(false);
					return;
				}
				const num = Number(trimmed);
				if (Number.isInteger(num) && num > 0) {
					setTimeoutText(String(num));
					setTimeoutInvalid(false);
					if (engineConfig.timeout !== num) draft.setEngineConfig(engineDef.id, { timeout: num });
				} else setTimeoutInvalid(true);
			};
			const handleSearxngChange = (raw) => {
				setSearxngText(raw);
				const arr = raw.split(",").map((s) => s.trim()).filter(Boolean);
				draft.setEngineConfig(engineDef.id, { instances: arr });
			};
			const rowClasses = [
				"dsh-cs-list-row",
				!enabled ? "dsh-cs-list-row--disabled" : void 0,
				isDraggingSource ? "dsh-cs-list-row--dragging-source" : void 0
			].filter(Boolean).join(" ");
			return (0, react_jsx_runtime.jsxs)("div", {
				className: "dsh-cs-list-item",
				"data-engine-id": engineDef.id,
				"data-enabled": enabled ? "true" : "false",
				children: [(0, react_jsx_runtime.jsxs)("div", {
					className: rowClasses,
					onClick: handleRowClick,
					children: [
						enabled ? (0, react_jsx_runtime.jsxs)("div", {
							className: "dsh-cs-order-cell",
							children: [(0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "dsh-cs-drag-handle",
								"aria-label": t("config.dragHandle", { name: displayName }),
								title: t("config.dragHandle", { name: displayName }),
								onPointerDown: (ev) => onDragHandlePointerDown?.(ev, engineDef.id),
								children: (0, react_jsx_runtime.jsx)(IconGripVertical, { size: 16 })
							}), (0, react_jsx_runtime.jsxs)("span", {
								className: "dsh-cs-order-num",
								children: ["#", index + 1]
							})]
						}) : null,
						(0, react_jsx_runtime.jsxs)("div", {
							className: "dsh-cs-row-main",
							children: [(0, react_jsx_runtime.jsxs)("div", {
								className: "dsh-cs-row-title-line",
								children: [(0, react_jsx_runtime.jsx)("span", {
									className: enabled ? "dsh-cs-row-title" : "dsh-cs-row-title dsh-cs-row-title--muted",
									children: displayName
								}), (0, react_jsx_runtime.jsx)(Badge, {
									variant: typeBadge.variant,
									children: typeBadge.label
								})]
							}), (0, react_jsx_runtime.jsxs)("div", {
								className: "dsh-cs-row-meta",
								children: [
									(0, react_jsx_runtime.jsxs)("span", {
										className: keyState.muted ? "dsh-cs-meta-key" : "dsh-cs-meta-key dsh-cs-meta-key--active",
										children: [(0, react_jsx_runtime.jsx)(StateDot, { variant: keyState.dot }), (0, react_jsx_runtime.jsx)("span", { children: keyState.label })]
									}),
									(0, react_jsx_runtime.jsx)("span", {
										className: "dsh-cs-meta-sep",
										"aria-hidden": "true",
										children: "·"
									}),
									(0, react_jsx_runtime.jsx)("span", {
										className: engineConfig.timeout !== void 0 ? "dsh-cs-meta-timeout dsh-cs-meta-timeout--custom" : "dsh-cs-meta-timeout",
										children: timeoutDisplay
									})
								]
							})]
						}),
						(0, react_jsx_runtime.jsxs)("div", {
							className: "dsh-cs-row-actions",
							children: [
								enabled ? (0, react_jsx_runtime.jsxs)("div", {
									className: "dsh-cs-move-group",
									children: [(0, react_jsx_runtime.jsx)(IconButton, {
										className: "dsh-cs-icon-btn--xs",
										"aria-label": t("config.moveUp", { name: displayName }),
										title: t("config.moveUp", { name: displayName }),
										disabled: index <= 0,
										onClick: () => onMoveUp?.(engineDef.id),
										icon: (0, react_jsx_runtime.jsx)(IconArrowUp, { size: 13 })
									}), (0, react_jsx_runtime.jsx)(IconButton, {
										className: "dsh-cs-icon-btn--xs",
										"aria-label": t("config.moveDown", { name: displayName }),
										title: t("config.moveDown", { name: displayName }),
										disabled: index >= totalEnabled - 1,
										onClick: () => onMoveDown?.(engineDef.id),
										icon: (0, react_jsx_runtime.jsx)(IconArrowDown, { size: 13 })
									})]
								}) : null,
								(0, react_jsx_runtime.jsx)(Switch, {
									checked: enabled,
									label: enabled ? t("config.toggleDisable", { name: displayName }) : t("config.toggleEnable", { name: displayName }),
									onChange: (next) => draft.setEnabled(engineDef.id, next)
								}),
								(0, react_jsx_runtime.jsx)(IconButton, {
									"aria-label": expanded ? t("config.collapse") : t("config.configure"),
									title: expanded ? t("config.collapse") : t("config.configure"),
									"aria-expanded": expanded,
									"aria-controls": drawerId,
									onClick: () => onToggleExpand(engineDef.id),
									icon: expanded ? (0, react_jsx_runtime.jsx)(IconChevronUp, { size: 14 }) : (0, react_jsx_runtime.jsx)(IconChevronDown, { size: 14 })
								})
							]
						})
					]
				}), expanded && !isDraggingSource ? (0, react_jsx_runtime.jsxs)("div", {
					id: drawerId,
					className: enabled ? "dsh-cs-drawer" : "dsh-cs-drawer dsh-cs-drawer--disabled",
					children: [(0, react_jsx_runtime.jsx)("p", {
						className: "dsh-cs-drawer-desc",
						children: t(`engines.${engineDef.id}.description`)
					}), (0, react_jsx_runtime.jsxs)("div", {
						className: "dsh-cs-field-grid",
						children: [
							(0, react_jsx_runtime.jsxs)("div", {
								className: "dsh-cs-field",
								children: [
									(0, react_jsx_runtime.jsx)("label", {
										className: "dsh-cs-field-label",
										htmlFor: timeoutId,
										children: t("config.detailTimeoutLabel")
									}),
									(0, react_jsx_runtime.jsx)("input", {
										id: timeoutId,
										type: "number",
										min: 1,
										step: 100,
										className: timeoutInvalid ? "dsh-cs-input dsh-cs-input--sm dsh-cs-num dsh-cs-input--invalid" : "dsh-cs-input dsh-cs-input--sm dsh-cs-num",
										placeholder: t("config.detailTimeoutPlaceholder", { timeout: defaultTimeout }),
										value: timeoutText,
										"aria-invalid": timeoutInvalid || void 0,
										onChange: (ev) => handleTimeoutChange(ev.target.value),
										onBlur: handleTimeoutBlur
									}),
									timeoutInvalid ? (0, react_jsx_runtime.jsx)("p", {
										className: "dsh-cs-field-error",
										children: t("config.detailTimeoutInvalid")
									}) : null
								]
							}),
							engineDef.id === "bing" ? (0, react_jsx_runtime.jsxs)("div", {
								className: "dsh-cs-field",
								children: [(0, react_jsx_runtime.jsx)("label", {
									className: "dsh-cs-field-label",
									htmlFor: marketId,
									children: t("config.detailMarketLabel")
								}), (0, react_jsx_runtime.jsx)("select", {
									id: marketId,
									className: "dsh-cs-select",
									value: engineConfig.market ?? "zh-CN",
									onChange: (ev) => draft.setEngineConfig(engineDef.id, { market: ev.target.value }),
									children: BING_MARKETS.map((code) => (0, react_jsx_runtime.jsx)("option", {
										value: code,
										children: t(`market.${code}`)
									}, code))
								})]
							}) : null,
							engineDef.type === "keyed" ? (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [(0, react_jsx_runtime.jsxs)("div", {
								className: "dsh-cs-field",
								children: [(0, react_jsx_runtime.jsx)("label", {
									className: "dsh-cs-field-label",
									htmlFor: keyRefId,
									children: t("config.detailKeyRefLabel")
								}), (0, react_jsx_runtime.jsx)("input", {
									id: keyRefId,
									type: "text",
									className: "dsh-cs-input dsh-cs-input--sm dsh-cs-mono",
									placeholder: engineDef.defaultKeyRef ?? "",
									value: engineConfig.keyRef ?? engineDef.defaultKeyRef ?? "",
									onChange: (ev) => draft.setKeyRef(engineDef.id, ev.target.value, engineDef.defaultKeyRef)
								})]
							}), (0, react_jsx_runtime.jsxs)("div", {
								className: "dsh-cs-field dsh-cs-field--full",
								children: [(0, react_jsx_runtime.jsxs)("div", {
									className: "dsh-cs-field-head",
									children: [(0, react_jsx_runtime.jsx)("label", {
										className: "dsh-cs-field-label",
										htmlFor: apiKeyId,
										children: t("config.detailApiKeyLabel")
									}), (0, react_jsx_runtime.jsxs)("span", {
										className: "dsh-cs-key-status",
										children: [(0, react_jsx_runtime.jsx)(StateDot, { variant: keyState.dot }), (0, react_jsx_runtime.jsx)("span", { children: keyState.label })]
									})]
								}), (0, react_jsx_runtime.jsxs)("div", {
									className: "dsh-cs-key-input-row",
									children: [(0, react_jsx_runtime.jsx)("input", {
										id: apiKeyId,
										type: "password",
										className: "dsh-cs-input dsh-cs-input--sm dsh-cs-mono",
										disabled: isMarkedForClear,
										placeholder: isMarkedForClear ? t("config.detailApiKeyPlaceholderClearing") : engineDef.hasKey ? t("config.detailApiKeyPlaceholderConfigured") : t("config.detailApiKeyPlaceholderEmpty"),
										value: isMarkedForClear ? "" : apiKeyInput,
										onChange: (ev) => draft.setKeyInput(engineDef.id, ev.target.value, engineDef.defaultKeyRef)
									}), (0, react_jsx_runtime.jsx)(Button, {
										variant: isMarkedForClear ? "secondary" : "danger-outline",
										size: "sm",
										icon: isMarkedForClear ? (0, react_jsx_runtime.jsx)(IconUndo, { size: 14 }) : (0, react_jsx_runtime.jsx)(IconTrash, { size: 14 }),
										onClick: () => isMarkedForClear ? draft.undoClearKey(engineDef.id) : draft.clearKey(engineDef.id, engineDef.defaultKeyRef),
										children: isMarkedForClear ? t("config.undoClearKey") : t("config.clearKey")
									})]
								})]
							})] }) : null,
							engineDef.id === "searxng" ? (0, react_jsx_runtime.jsxs)("div", {
								className: "dsh-cs-field dsh-cs-field--full",
								children: [
									(0, react_jsx_runtime.jsx)("label", {
										className: "dsh-cs-field-label",
										htmlFor: searxngId,
										children: t("config.detailSearxngLabel")
									}),
									(0, react_jsx_runtime.jsx)("input", {
										id: searxngId,
										type: "text",
										className: "dsh-cs-input dsh-cs-input--sm dsh-cs-mono",
										placeholder: t("config.detailSearxngPlaceholder"),
										value: searxngText,
										onChange: (ev) => handleSearxngChange(ev.target.value)
									}),
									(0, react_jsx_runtime.jsx)("p", {
										className: "dsh-cs-field-hint",
										children: t("config.detailSearxngHint")
									})
								]
							}) : null
						]
					})]
				}) : null]
			});
		}
		//#endregion
		//#region lib/types/client/components/EngineConfigTab.js
		function formatNameList(names, localeTag) {
			if (names.length <= 1) return names[0] ?? "";
			if (typeof Intl !== "undefined" && typeof Intl.ListFormat === "function") try {
				return new Intl.ListFormat(localeTag, {
					style: "long",
					type: "conjunction"
				}).format(names);
			} catch {}
			return names.join(", ");
		}
		function EngineConfigTab({ draft, localeTag, onRequestSave }) {
			const { t } = useI18n();
			const timeoutInputId = (0, react.useId)();
			const [expandedIds, setExpandedIds] = (0, react.useState)(() => /* @__PURE__ */ new Set());
			const config = draft.draft;
			const currentDefaultTimeout = config?.defaultTimeout;
			const [globalTimeoutText, setGlobalTimeoutText] = (0, react.useState)(currentDefaultTimeout !== void 0 ? String(currentDefaultTimeout) : "");
			const [globalTimeoutInvalid, setGlobalTimeoutInvalid] = (0, react.useState)(false);
			(0, react.useEffect)(() => {
				if (currentDefaultTimeout === void 0) return;
				setGlobalTimeoutText(String(currentDefaultTimeout));
				setGlobalTimeoutInvalid(false);
			}, [currentDefaultTimeout]);
			const defMap = (0, react.useMemo)(() => {
				const map = /* @__PURE__ */ new Map();
				for (const def of draft.definitions) map.set(def.id, def);
				return map;
			}, [draft.definitions]);
			const enabledIds = (0, react.useMemo)(() => {
				if (!config) return [];
				return config.enginesOrder.filter((id) => defMap.has(id));
			}, [config, defMap]);
			const disabledIds = (0, react.useMemo)(() => {
				const enabledSet = new Set(enabledIds);
				return draft.definitions.map((def) => def.id).filter((id) => !enabledSet.has(id));
			}, [draft.definitions, enabledIds]);
			const toggleExpand = (0, react.useCallback)((id) => {
				setExpandedIds((prev) => {
					const next = new Set(prev);
					if (next.has(id)) next.delete(id);
					else next.add(id);
					return next;
				});
			}, []);
			const collapseOne = (0, react.useCallback)((id) => {
				setExpandedIds((prev) => {
					if (!prev.has(id)) return prev;
					const next = new Set(prev);
					next.delete(id);
					return next;
				});
			}, []);
			const drag = useEngineDragDrop({
				enabledIds,
				onReorder: draft.reorder,
				onDragStart: collapseOne
			});
			const moveByOffset = (0, react.useCallback)((id, delta) => {
				const idx = enabledIds.indexOf(id);
				if (idx === -1) return;
				const target = idx + delta;
				if (target < 0 || target >= enabledIds.length) return;
				const next = [...enabledIds];
				const [moved] = next.splice(idx, 1);
				if (moved === void 0) return;
				next.splice(target, 0, moved);
				draft.reorder(next);
			}, [draft, enabledIds]);
			if (!config) return null;
			const handleGlobalTimeoutChange = (raw) => {
				setGlobalTimeoutText(raw);
				const trimmed = raw.trim();
				if (trimmed === "") {
					setGlobalTimeoutInvalid(true);
					return;
				}
				const num = Number(trimmed);
				if (Number.isInteger(num) && num > 0) {
					setGlobalTimeoutInvalid(false);
					draft.setDefaultTimeout(num);
				} else setGlobalTimeoutInvalid(true);
			};
			const handleGlobalTimeoutBlur = () => {
				const trimmed = globalTimeoutText.trim();
				const num = Number(trimmed);
				if (trimmed !== "" && Number.isInteger(num) && num > 0) {
					setGlobalTimeoutText(String(num));
					setGlobalTimeoutInvalid(false);
					if (num !== config.defaultTimeout) draft.setDefaultTimeout(num);
				} else {
					setGlobalTimeoutText(String(config.defaultTimeout));
					setGlobalTimeoutInvalid(false);
				}
			};
			const clearedNames = formatNameList(draft.clearedEngineIds.map((id) => t(`engines.${id}.name`)), localeTag);
			const changeSummary = draft.clearedEngineIds.length > 0 ? draft.dirty ? t("config.unsavedWithClearedAndOther", { names: clearedNames }) : t("config.unsavedWithClearedOnly", { names: clearedNames }) : t("config.unsavedChanges");
			const draggedDef = drag.draggedId ? defMap.get(drag.draggedId) : void 0;
			const draggedIndex = drag.draggedId ? enabledIds.indexOf(drag.draggedId) : -1;
			const otherEnabledIds = drag.draggedId ? enabledIds.filter((id) => id !== drag.draggedId) : enabledIds;
			return (0, react_jsx_runtime.jsxs)("div", {
				className: "dsh-cs-panel",
				children: [
					(0, react_jsx_runtime.jsx)(ChangeBar, {
						visible: draft.hasPendingChanges,
						regionLabel: t("config.changeBarLabel"),
						summaryText: changeSummary,
						hasWarning: draft.clearedEngineIds.length > 0,
						actions: (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [(0, react_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							size: "sm",
							disabled: draft.saving,
							onClick: draft.discard,
							children: t("config.discard")
						}), (0, react_jsx_runtime.jsx)(Button, {
							variant: "primary",
							size: "sm",
							disabled: draft.saving || globalTimeoutInvalid,
							"aria-busy": draft.saving || void 0,
							onClick: onRequestSave,
							children: draft.saving ? t("config.saving") : t("config.save")
						})] })
					}),
					draft.saveError ? (0, react_jsx_runtime.jsx)(Banner, {
						variant: "error",
						title: t("config.saveFailedTitle"),
						description: draft.saveError,
						actions: (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [(0, react_jsx_runtime.jsx)(Button, {
							variant: "secondary",
							size: "sm",
							onClick: onRequestSave,
							children: t("page.retry")
						}), (0, react_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							size: "sm",
							onClick: draft.clearSaveError,
							children: t("page.close")
						})] })
					}) : null,
					(0, react_jsx_runtime.jsxs)("section", {
						className: "dsh-cs-section",
						"aria-label": t("config.enabledListTitle"),
						children: [(0, react_jsx_runtime.jsxs)("div", {
							className: "dsh-cs-toolbar",
							children: [(0, react_jsx_runtime.jsxs)("div", {
								className: "dsh-cs-toolbar-heading",
								children: [(0, react_jsx_runtime.jsx)("h2", {
									className: "dsh-cs-section-title",
									children: t("config.enabledListTitle")
								}), (0, react_jsx_runtime.jsx)("p", {
									className: "dsh-cs-section-desc",
									children: t("config.enabledListDesc")
								})]
							}), (0, react_jsx_runtime.jsxs)("div", {
								className: "dsh-cs-timeout-control",
								children: [(0, react_jsx_runtime.jsxs)("div", {
									className: "dsh-cs-timeout-inline",
									children: [
										(0, react_jsx_runtime.jsx)("label", {
											htmlFor: timeoutInputId,
											children: t("config.defaultTimeoutLabel")
										}),
										(0, react_jsx_runtime.jsx)("input", {
											id: timeoutInputId,
											type: "number",
											min: 1,
											step: 500,
											"aria-label": t("config.defaultTimeoutAria"),
											"aria-invalid": globalTimeoutInvalid || void 0,
											className: globalTimeoutInvalid ? "dsh-cs-input dsh-cs-input--sm dsh-cs-timeout-input dsh-cs-input--invalid" : "dsh-cs-input dsh-cs-input--sm dsh-cs-timeout-input",
											value: globalTimeoutText,
											onChange: (ev) => handleGlobalTimeoutChange(ev.target.value),
											onBlur: handleGlobalTimeoutBlur
										}),
										(0, react_jsx_runtime.jsx)("span", {
											className: "dsh-cs-unit",
											children: "ms"
										})
									]
								}), globalTimeoutInvalid ? (0, react_jsx_runtime.jsx)("p", {
									className: "dsh-cs-field-error",
									children: t("config.defaultTimeoutInvalid")
								}) : null]
							})]
						}), enabledIds.length === 0 ? (0, react_jsx_runtime.jsx)(EmptyState, {
							icon: (0, react_jsx_runtime.jsx)(IconSliders, { size: 16 }),
							title: t("config.emptyChainTitle"),
							description: t("config.emptyChainDesc")
						}) : (0, react_jsx_runtime.jsxs)("div", {
							className: "dsh-cs-list-shell",
							children: [(0, react_jsx_runtime.jsxs)("div", {
								className: "dsh-cs-list-header",
								children: [
									(0, react_jsx_runtime.jsx)("span", { children: t("config.colOrder") }),
									(0, react_jsx_runtime.jsx)("span", { children: t("config.colEngine") }),
									(0, react_jsx_runtime.jsx)("span", {
										className: "dsh-cs-col-end",
										children: t("config.colActions")
									})
								]
							}), (0, react_jsx_runtime.jsxs)("div", {
								className: "dsh-cs-list-body",
								ref: drag.containerRef,
								children: [
									otherEnabledIds.map((id, slotIdx) => {
										const def = defMap.get(id);
										if (!def) return null;
										const showPlaceholderBefore = drag.dragActive && drag.targetIndex === slotIdx && draggedDef !== void 0;
										return (0, react_jsx_runtime.jsxs)(react.Fragment, { children: [showPlaceholderBefore ? (0, react_jsx_runtime.jsxs)("div", {
											className: "dsh-cs-drop-placeholder dsh-cs-list-item",
											style: { height: `${drag.rowHeight}px` },
											children: [(0, react_jsx_runtime.jsx)(IconGripVertical, { size: 14 }), (0, react_jsx_runtime.jsx)("span", { children: t("config.movingEngine", { name: t(`engines.${draggedDef.id}.name`) }) })]
										}) : null, (0, react_jsx_runtime.jsx)(EngineRow, {
											engineDef: def,
											engineConfig: config.engineConfigs[id] ?? {},
											enabled: true,
											index: enabledIds.indexOf(id),
											totalEnabled: enabledIds.length,
											expanded: expandedIds.has(id),
											defaultTimeout: config.defaultTimeout,
											draft,
											onToggleExpand: toggleExpand,
											onMoveUp: (engineId) => moveByOffset(engineId, -1),
											onMoveDown: (engineId) => moveByOffset(engineId, 1),
											onDragHandlePointerDown: drag.handlePointerDown
										})] }, id);
									}),
									drag.dragActive && draggedDef !== void 0 && drag.targetIndex === otherEnabledIds.length ? (0, react_jsx_runtime.jsxs)("div", {
										className: "dsh-cs-drop-placeholder dsh-cs-list-item",
										style: { height: `${drag.rowHeight}px` },
										children: [(0, react_jsx_runtime.jsx)(IconGripVertical, { size: 14 }), (0, react_jsx_runtime.jsx)("span", { children: t("config.movingEngine", { name: t(`engines.${draggedDef.id}.name`) }) })]
									}) : null,
									drag.dragActive && draggedDef !== void 0 ? (0, react_jsx_runtime.jsx)(EngineRow, {
										engineDef: draggedDef,
										engineConfig: config.engineConfigs[draggedDef.id] ?? {},
										enabled: true,
										index: Math.max(0, draggedIndex),
										totalEnabled: enabledIds.length,
										expanded: false,
										isDraggingSource: true,
										defaultTimeout: config.defaultTimeout,
										draft,
										onToggleExpand: toggleExpand
									}) : null
								]
							})]
						})]
					}),
					drag.dragActive && draggedDef !== void 0 ? (0, react_jsx_runtime.jsxs)("div", {
						ref: drag.floatingRef,
						className: "dsh-cs-drag-floating",
						"aria-hidden": "true",
						style: {
							width: `${drag.rowWidth}px`,
							height: `${drag.rowHeight}px`,
							transform: drag.initialTransform
						},
						children: [
							(0, react_jsx_runtime.jsxs)("span", {
								className: "dsh-cs-order-cell",
								children: [(0, react_jsx_runtime.jsx)(IconGripVertical, { size: 16 }), (0, react_jsx_runtime.jsxs)("span", {
									className: "dsh-cs-order-num",
									children: ["#", draggedIndex + 1]
								})]
							}),
							(0, react_jsx_runtime.jsxs)("div", {
								className: "dsh-cs-row-main",
								children: [(0, react_jsx_runtime.jsxs)("div", {
									className: "dsh-cs-row-title-line",
									children: [(0, react_jsx_runtime.jsx)("span", {
										className: "dsh-cs-row-title",
										children: t(`engines.${draggedDef.id}.name`)
									}), (0, react_jsx_runtime.jsx)(Badge, {
										variant: getEngineTypeBadge(draggedDef.type, t).variant,
										children: getEngineTypeBadge(draggedDef.type, t).label
									})]
								}), (0, react_jsx_runtime.jsxs)("div", {
									className: "dsh-cs-row-meta",
									children: [
										(0, react_jsx_runtime.jsxs)("span", {
											className: "dsh-cs-meta-key dsh-cs-meta-key--active",
											children: [(0, react_jsx_runtime.jsx)(StateDot, { variant: "active" }), (0, react_jsx_runtime.jsx)("span", { children: t("config.dropHere") })]
										}),
										(0, react_jsx_runtime.jsx)("span", {
											className: "dsh-cs-meta-sep",
											"aria-hidden": "true",
											children: "·"
										}),
										(0, react_jsx_runtime.jsx)("span", {
											className: "dsh-cs-meta-timeout",
											children: config.engineConfigs[draggedDef.id]?.timeout !== void 0 ? t("config.timeoutCustom", { ms: config.engineConfigs[draggedDef.id]?.timeout }) : t("config.timeoutInherit", { ms: config.defaultTimeout })
										})
									]
								})]
							}),
							(0, react_jsx_runtime.jsx)("span", {})
						]
					}) : null,
					disabledIds.length > 0 ? (0, react_jsx_runtime.jsxs)("section", {
						className: "dsh-cs-section",
						"aria-label": t("config.disabledListTitle"),
						children: [(0, react_jsx_runtime.jsxs)("div", {
							className: "dsh-cs-section-head",
							children: [(0, react_jsx_runtime.jsx)("h3", {
								className: "dsh-cs-section-title",
								children: t("config.disabledListTitle")
							}), (0, react_jsx_runtime.jsx)("p", {
								className: "dsh-cs-section-desc",
								children: t("config.disabledListDesc")
							})]
						}), (0, react_jsx_runtime.jsxs)("div", {
							className: "dsh-cs-list-shell",
							children: [(0, react_jsx_runtime.jsxs)("div", {
								className: "dsh-cs-list-header dsh-cs-list-header--disabled",
								children: [(0, react_jsx_runtime.jsx)("span", { children: t("config.colEngine") }), (0, react_jsx_runtime.jsx)("span", {
									className: "dsh-cs-col-end",
									children: t("config.colActions")
								})]
							}), (0, react_jsx_runtime.jsx)("div", {
								className: "dsh-cs-list-body",
								children: disabledIds.map((id) => {
									const def = defMap.get(id);
									if (!def) return null;
									return (0, react_jsx_runtime.jsx)(EngineRow, {
										engineDef: def,
										engineConfig: config.engineConfigs[id] ?? {},
										enabled: false,
										expanded: expandedIds.has(id),
										defaultTimeout: config.defaultTimeout,
										draft,
										onToggleExpand: toggleExpand
									}, id);
								})
							})]
						})]
					}) : null
				]
			});
		}
		//#endregion
		//#region lib/types/client/hooks/useEngineTesting.js
		function describeFailure(failure, t) {
			switch (failure.kind) {
				case "auth": return t(failure.messageKey);
				case "timeout": return t("test.timeout");
				case "cancelled": return "";
				case "host": return failure.message;
			}
		}
		function useEngineTesting({ enabledEngineIds, engineConfigs, keyInputs }) {
			const { t } = useI18n();
			const [query, setQuery] = react.useState("");
			const [isSearching, setIsSearching] = react.useState(false);
			const [engineStates, setEngineStates] = react.useState({});
			const [hasSearched, setHasSearched] = react.useState(false);
			const batchControllerRef = react.useRef(null);
			const singleControllersRef = react.useRef(/* @__PURE__ */ new Map());
			const abortAll = react.useCallback(() => {
				if (batchControllerRef.current) {
					batchControllerRef.current.abort();
					batchControllerRef.current = null;
				}
				for (const ctrl of singleControllersRef.current.values()) ctrl.abort();
				singleControllersRef.current.clear();
			}, []);
			react.useEffect(() => {
				return () => {
					abortAll();
				};
			}, [abortAll]);
			const runTestForEngine = react.useCallback(async (engineId, searchQuery, signal) => {
				setEngineStates((prev) => ({
					...prev,
					[engineId]: { state: "loading" }
				}));
				const outcome = await testEngine({
					engineId,
					query: searchQuery,
					maxResults: 5,
					engineConfig: engineConfigs[engineId],
					tempApiKey: keyInputs[engineId] !== void 0 ? keyInputs[engineId] : void 0
				}, signal);
				if (outcome.failure?.kind === "cancelled" || signal.aborted) {
					setEngineStates((prev) => {
						if (prev[engineId]?.state !== "loading") return prev;
						return {
							...prev,
							[engineId]: { state: "idle" }
						};
					});
					return;
				}
				if (outcome.ok && outcome.result) {
					const count = outcome.result.sources?.length ?? 0;
					setEngineStates((prev) => ({
						...prev,
						[engineId]: {
							state: count > 0 ? "success" : "empty",
							durationMs: outcome.durationMs,
							result: outcome.result
						}
					}));
					return;
				}
				setEngineStates((prev) => ({
					...prev,
					[engineId]: {
						state: "error",
						durationMs: outcome.durationMs,
						error: outcome.failure ? describeFailure(outcome.failure, t) : t("test.unknownError")
					}
				}));
			}, [
				engineConfigs,
				keyInputs,
				t
			]);
			const handleSearchAll = react.useCallback(async (onStart) => {
				const trimmed = query.trim();
				if (!trimmed || enabledEngineIds.length === 0 || isSearching) return;
				abortAll();
				const ctrl = new AbortController();
				batchControllerRef.current = ctrl;
				setIsSearching(true);
				setHasSearched(true);
				onStart?.();
				const initialStatus = {};
				for (const id of enabledEngineIds) initialStatus[id] = { state: "loading" };
				setEngineStates(initialStatus);
				try {
					await Promise.allSettled(enabledEngineIds.map((id) => runTestForEngine(id, trimmed, ctrl.signal)));
				} finally {
					if (batchControllerRef.current === ctrl) batchControllerRef.current = null;
					setIsSearching(false);
				}
			}, [
				abortAll,
				enabledEngineIds,
				isSearching,
				query,
				runTestForEngine
			]);
			const handleRetrySingle = react.useCallback((engineId, onBeforeRetry) => {
				const trimmed = query.trim();
				if (!trimmed) return;
				const existing = singleControllersRef.current.get(engineId);
				if (existing) existing.abort();
				const ctrl = new AbortController();
				singleControllersRef.current.set(engineId, ctrl);
				onBeforeRetry?.();
				setHasSearched(true);
				runTestForEngine(engineId, trimmed, ctrl.signal).finally(() => {
					if (singleControllersRef.current.get(engineId) === ctrl) singleControllersRef.current.delete(engineId);
				});
			}, [query, runTestForEngine]);
			const cancelAll = react.useCallback(() => {
				abortAll();
				setIsSearching(false);
				setEngineStates((prev) => {
					const next = { ...prev };
					let changed = false;
					for (const [id, st] of Object.entries(prev)) if (st.state === "loading") {
						next[id] = { state: "idle" };
						changed = true;
					}
					return changed ? next : prev;
				});
			}, [abortAll]);
			const summary = react.useMemo(() => {
				const total = enabledEngineIds.length;
				let success = 0;
				let empty = 0;
				let failed = 0;
				let running = 0;
				for (const id of enabledEngineIds) {
					const st = engineStates[id];
					if (st?.state === "success") success++;
					else if (st?.state === "empty") empty++;
					else if (st?.state === "error") failed++;
					else if (st?.state === "loading") running++;
				}
				return {
					total,
					success,
					empty,
					failed,
					running
				};
			}, [enabledEngineIds, engineStates]);
			return {
				query,
				setQuery,
				isSearching,
				isAnyRunning: isSearching || summary.running > 0,
				hasSearched,
				engineStates,
				summary,
				handleSearchAll,
				handleRetrySingle,
				cancelAll
			};
		}
		//#endregion
		//#region lib/types/client/ui/SearchInput.js
		const SearchInput = (0, react.forwardRef)(function SearchInput({ value, onChange, clearLabel, size = "lg", onClear, onSubmit, wrapperClassName, className, disabled, onKeyDown, ...rest }, ref) {
			const localRef = (0, react.useRef)(null);
			const setRefs = (node) => {
				localRef.current = node;
				if (typeof ref === "function") ref(node);
				else if (ref !== null) ref.current = node;
			};
			const handleKeyDown = (event) => {
				onKeyDown?.(event);
				if (event.defaultPrevented) return;
				if (event.key === "Escape") {
					event.preventDefault();
					if (value.length > 0) {
						onChange("");
						onClear?.();
					} else localRef.current?.blur();
				} else if (event.key === "Enter" && onSubmit) {
					event.preventDefault();
					onSubmit();
				}
			};
			const wrapperClasses = [
				"dsh-cs-search-box",
				size === "sm" ? "dsh-cs-search-box--sm" : size === "md" ? "dsh-cs-search-box--md" : "dsh-cs-search-box--lg",
				wrapperClassName
			].filter(Boolean).join(" ");
			const inputClasses = [
				"dsh-cs-input",
				"dsh-cs-search-input",
				className
			].filter(Boolean).join(" ");
			return (0, react_jsx_runtime.jsxs)("div", {
				className: wrapperClasses,
				children: [
					(0, react_jsx_runtime.jsx)("span", {
						className: "dsh-cs-search-icon",
						"aria-hidden": "true",
						children: (0, react_jsx_runtime.jsx)(IconSearch, { size: 16 })
					}),
					(0, react_jsx_runtime.jsx)("input", {
						ref: setRefs,
						type: "text",
						className: inputClasses,
						value,
						disabled,
						onChange: (event) => {
							onChange(event.target.value);
						},
						onKeyDown: handleKeyDown,
						...rest
					}),
					value.length > 0 && !disabled ? (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: "dsh-cs-search-clear",
						"aria-label": clearLabel,
						onClick: () => {
							onChange("");
							onClear?.();
							localRef.current?.focus();
						},
						children: (0, react_jsx_runtime.jsx)(IconClose, {
							size: 12,
							strokeWidth: 1.5
						})
					}) : null
				]
			});
		});
		const searchInputStyles = `
.dsh-cs-input {
  box-sizing: border-box;
  width: 100%;
  height: 32px;
  padding: 0 12px;
  border: 0.5px solid var(--dsw-alias-border-l4);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font-family: inherit;
  font-size: 13px;
  line-height: 20px;
  outline: none;
  transition: border-color var(--ds-transition-duration-fast) var(--ds-ease-in-out);
}

.dsh-cs-input::placeholder {
  color: var(--dsw-alias-label-tertiary);
}

.dsh-cs-input:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 0px;
}

.dsh-cs-input:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.dsh-cs-input--sm {
  height: 28px;
  padding: 0 8px;
  font-size: 12px;
  line-height: 18px;
  border-radius: var(--dsw-radius-sm);
}

.dsh-cs-input--invalid {
  border-color: var(--dsw-alias-state-error-primary);
}

.dsh-cs-search-box {
  position: relative;
  display: inline-flex;
  align-items: center;
  flex: 1 1 280px;
  min-width: 0;
}

.dsh-cs-search-icon {
  position: absolute;
  left: 12px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--dsw-alias-label-tertiary);
  pointer-events: none;
}

.dsh-cs-search-input {
  padding-left: 36px;
  padding-right: 32px;
}

.dsh-cs-search-box--sm .dsh-cs-search-input {
  height: 28px;
  font-size: 12px;
  line-height: 18px;
  border-radius: var(--dsw-radius-sm);
}

.dsh-cs-search-box--md .dsh-cs-search-input {
  height: 32px;
}

.dsh-cs-search-box--lg .dsh-cs-search-input {
  height: 40px;
  font-size: 14px;
  line-height: 20px;
  border-radius: var(--dsw-radius-lg);
}

.dsh-cs-search-clear {
  position: absolute;
  right: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--dsw-alias-label-tertiary);
  cursor: pointer;
}

@media (hover: hover) {
  .dsh-cs-search-clear:hover {
    background: var(--dsw-alias-interactive-bg-hover);
    color: var(--dsw-alias-label-primary);
  }
}

.dsh-cs-search-clear:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 1px;
}

@container cust-search (max-width: 500px) {
  .dsh-cs-search-box {
    width: 100%;
    flex-basis: auto;
  }
}

@media (pointer: coarse) {
  .dsh-cs-input {
    font-size: 16px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .dsh-cs-input {
    transition: none;
  }
}
`;
		//#endregion
		//#region lib/types/client/components/ResultSourceItem.js
		const LONG_TEXT_THRESHOLD = 180;
		function ResultSourceItem({ source }) {
			const { t } = useI18n();
			const [expanded, setExpanded] = (0, react.useState)(false);
			const summary = source.summary?.trim() || "";
			const snippet = source.snippet?.trim() || "";
			const primaryText = summary || snippet;
			const hasDistinctSecondary = Boolean(summary && snippet) && summary !== snippet;
			const isLong = primaryText.length > LONG_TEXT_THRESHOLD;
			const canToggle = isLong || hasDistinctSecondary;
			return (0, react_jsx_runtime.jsxs)("li", {
				className: "dsh-cs-source-item",
				children: [
					(0, react_jsx_runtime.jsxs)("div", {
						className: "dsh-cs-source-head",
						children: [(0, react_jsx_runtime.jsxs)("a", {
							href: source.url,
							target: "_blank",
							rel: "noopener noreferrer",
							className: "dsh-cs-source-title",
							children: [(0, react_jsx_runtime.jsx)("span", { children: source.title || source.url }), (0, react_jsx_runtime.jsx)(IconExternalLink, { size: 12 })]
						}), source.publishedAt ? (0, react_jsx_runtime.jsx)("span", {
							className: "dsh-cs-source-date",
							children: source.publishedAt
						}) : null]
					}),
					(0, react_jsx_runtime.jsx)("div", {
						className: "dsh-cs-source-url",
						title: source.url,
						children: source.url
					}),
					primaryText ? (0, react_jsx_runtime.jsx)("p", {
						className: !expanded && isLong ? "dsh-cs-source-text dsh-cs-source-text--clamped" : "dsh-cs-source-text",
						children: primaryText
					}) : null,
					expanded && hasDistinctSecondary ? (0, react_jsx_runtime.jsxs)("div", {
						className: "dsh-cs-source-secondary",
						children: [(0, react_jsx_runtime.jsx)("span", {
							className: "dsh-cs-source-secondary-label",
							children: t("test.snippetLabel")
						}), (0, react_jsx_runtime.jsx)("p", {
							className: "dsh-cs-source-text",
							children: snippet
						})]
					}) : null,
					canToggle ? (0, react_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						size: "sm",
						className: "dsh-cs-source-toggle",
						"aria-expanded": expanded,
						onClick: () => setExpanded((prev) => !prev),
						children: expanded ? t("test.collapseText") : t("test.expandText")
					}) : null
				]
			});
		}
		//#endregion
		//#region lib/types/client/components/TestSearchTab.js
		function isEditableElement(target) {
			if (!(target instanceof HTMLElement)) return false;
			const tag = target.tagName;
			if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return true;
			return target.isContentEditable;
		}
		function TestSearchTab({ draft, active, onGoToConfig }) {
			const { t } = useI18n();
			const searchInputRef = (0, react.useRef)(null);
			const [expandedEngines, setExpandedEngines] = (0, react.useState)(() => /* @__PURE__ */ new Set());
			const defMap = (0, react.useMemo)(() => {
				const map = /* @__PURE__ */ new Map();
				for (const def of draft.definitions) map.set(def.id, def);
				return map;
			}, [draft.definitions]);
			const enabledEngineIds = (0, react.useMemo)(() => {
				if (!draft.draft) return [];
				return draft.draft.enginesOrder.filter((id) => defMap.has(id));
			}, [defMap, draft.draft]);
			const testing = useEngineTesting({
				enabledEngineIds,
				engineConfigs: draft.draft?.engineConfigs ?? {},
				keyInputs: draft.keyInputs
			});
			(0, react.useEffect)(() => {
				if (!active) return;
				const handleKeyDown = (event) => {
					if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey) return;
					if (isEditableElement(event.target)) return;
					event.preventDefault();
					searchInputRef.current?.focus();
				};
				window.addEventListener("keydown", handleKeyDown);
				return () => window.removeEventListener("keydown", handleKeyDown);
			}, [active]);
			const toggleEngine = (id) => {
				setExpandedEngines((prev) => {
					const next = new Set(prev);
					if (next.has(id)) next.delete(id);
					else next.add(id);
					return next;
				});
			};
			const expandAll = () => setExpandedEngines(new Set(enabledEngineIds));
			const collapseAll = () => setExpandedEngines(/* @__PURE__ */ new Set());
			const handleSubmit = () => {
				testing.handleSearchAll(() => {
					setExpandedEngines(new Set(enabledEngineIds));
				});
			};
			if (enabledEngineIds.length === 0) return (0, react_jsx_runtime.jsx)("div", {
				className: "dsh-cs-panel",
				children: (0, react_jsx_runtime.jsx)(EmptyState, {
					icon: (0, react_jsx_runtime.jsx)(IconSliders, { size: 16 }),
					title: t("test.noEnabledTitle"),
					description: t("test.noEnabledDesc"),
					action: (0, react_jsx_runtime.jsx)(Button, {
						variant: "primary",
						size: "md",
						onClick: onGoToConfig,
						children: t("test.goToConfig")
					})
				})
			});
			const hasResults = testing.hasSearched && (testing.summary.success > 0 || testing.summary.empty > 0 || testing.summary.failed > 0);
			const allExpanded = enabledEngineIds.length > 0 && enabledEngineIds.every((id) => expandedEngines.has(id));
			return (0, react_jsx_runtime.jsxs)("div", {
				className: "dsh-cs-panel",
				children: [(0, react_jsx_runtime.jsxs)("div", {
					className: "dsh-cs-section",
					children: [(0, react_jsx_runtime.jsxs)("div", {
						className: "dsh-cs-search-row",
						children: [(0, react_jsx_runtime.jsx)(SearchInput, {
							ref: searchInputRef,
							size: "lg",
							placeholder: t("test.searchPlaceholder"),
							"aria-label": t("test.searchPlaceholder"),
							clearLabel: t("test.searchClear"),
							value: testing.query,
							onChange: testing.setQuery,
							onSubmit: handleSubmit
						}), (0, react_jsx_runtime.jsxs)("div", {
							className: "dsh-cs-search-actions",
							children: [testing.isAnyRunning ? (0, react_jsx_runtime.jsx)(Button, {
								variant: "secondary",
								size: "md",
								icon: (0, react_jsx_runtime.jsx)(IconClose, { size: 14 }),
								onClick: testing.cancelAll,
								children: t("test.cancelBtn")
							}) : null, (0, react_jsx_runtime.jsx)(Button, {
								variant: "primary",
								size: "md",
								disabled: !testing.query.trim() || testing.isSearching,
								icon: (0, react_jsx_runtime.jsx)(IconSearch, { size: 14 }),
								onClick: handleSubmit,
								children: t("test.searchBtn")
							})]
						})]
					}), draft.hasPendingChanges ? (0, react_jsx_runtime.jsx)("p", {
						className: "dsh-cs-field-hint",
						children: t("test.draftHint")
					}) : null]
				}), !testing.hasSearched ? (0, react_jsx_runtime.jsx)(EmptyState, {
					icon: (0, react_jsx_runtime.jsx)(IconSearch, { size: 16 }),
					title: t("test.idleTitle"),
					description: t("test.idleDesc"),
					extra: (0, react_jsx_runtime.jsx)("div", {
						className: "dsh-cs-engine-pills",
						children: enabledEngineIds.map((id, idx) => (0, react_jsx_runtime.jsxs)(Badge, {
							variant: "neutral",
							children: [(0, react_jsx_runtime.jsxs)("span", {
								className: "dsh-cs-num",
								children: ["#", idx + 1]
							}), (0, react_jsx_runtime.jsx)("span", { children: t(`engines.${id}.name`) })]
						}, id))
					})
				}) : (0, react_jsx_runtime.jsxs)("div", {
					className: "dsh-cs-section",
					children: [(0, react_jsx_runtime.jsxs)("div", {
						className: "dsh-cs-test-meta",
						children: [(0, react_jsx_runtime.jsx)("span", {
							className: "dsh-cs-test-summary",
							children: t("test.summaryText", {
								total: testing.summary.total,
								success: testing.summary.success,
								empty: testing.summary.empty,
								failed: testing.summary.failed
							})
						}), hasResults ? (0, react_jsx_runtime.jsx)("div", {
							className: "dsh-cs-test-bulk-actions",
							children: (0, react_jsx_runtime.jsx)(Button, {
								variant: "ghost",
								size: "sm",
								onClick: allExpanded ? collapseAll : expandAll,
								children: allExpanded ? t("test.collapseAll") : t("test.expandAll")
							})
						}) : null]
					}), (0, react_jsx_runtime.jsxs)("div", {
						className: "dsh-cs-list-shell",
						children: [(0, react_jsx_runtime.jsxs)("div", {
							className: "dsh-cs-list-header dsh-cs-list-header--test",
							children: [
								(0, react_jsx_runtime.jsx)("span", { children: t("test.colOrder") }),
								(0, react_jsx_runtime.jsx)("span", { children: t("test.colEngine") }),
								(0, react_jsx_runtime.jsx)("span", {
									className: "dsh-cs-col-end",
									children: t("test.colActions")
								})
							]
						}), (0, react_jsx_runtime.jsx)("div", {
							className: "dsh-cs-list-body",
							children: enabledEngineIds.map((engineId, idx) => {
								const def = defMap.get(engineId);
								if (!def) return null;
								const st = testing.engineStates[engineId] ?? { state: "idle" };
								const typeBadge = getEngineTypeBadge(def.type, t);
								const isExpanded = expandedEngines.has(engineId);
								const canExpand = st.state === "success" || st.state === "empty" || st.state === "error";
								let statusBadge = {
									variant: "neutral",
									label: t("test.statusPending")
								};
								if (st.state === "loading") statusBadge = {
									variant: "info",
									dot: "active",
									label: t("test.statusSearching")
								};
								else if (st.state === "success") statusBadge = {
									variant: "success",
									dot: "success",
									label: t("test.statusSuccess", { count: st.result?.sources?.length ?? 0 })
								};
								else if (st.state === "empty") statusBadge = {
									variant: "warn",
									dot: "warn",
									label: t("test.statusEmpty")
								};
								else if (st.state === "error") statusBadge = {
									variant: "danger",
									dot: "danger",
									label: t("test.statusFailed")
								};
								return (0, react_jsx_runtime.jsxs)("div", {
									className: "dsh-cs-list-item",
									children: [(0, react_jsx_runtime.jsxs)("div", {
										className: "dsh-cs-list-row dsh-cs-list-row--test",
										onClick: (ev) => {
											if (!canExpand) return;
											const target = ev.target;
											if (target instanceof Element && target.closest("button, a")) return;
											toggleEngine(engineId);
										},
										children: [
											(0, react_jsx_runtime.jsxs)("span", {
												className: "dsh-cs-order-num",
												children: ["#", idx + 1]
											}),
											(0, react_jsx_runtime.jsxs)("div", {
												className: "dsh-cs-row-main",
												children: [(0, react_jsx_runtime.jsxs)("div", {
													className: "dsh-cs-row-title-line",
													children: [(0, react_jsx_runtime.jsx)("span", {
														className: "dsh-cs-row-title",
														children: t(`engines.${engineId}.name`)
													}), (0, react_jsx_runtime.jsx)(Badge, {
														variant: typeBadge.variant,
														children: typeBadge.label
													})]
												}), (0, react_jsx_runtime.jsxs)("div", {
													className: "dsh-cs-row-meta",
													children: [(0, react_jsx_runtime.jsx)(Badge, {
														variant: statusBadge.variant,
														dot: statusBadge.dot,
														children: statusBadge.label
													}), st.durationMs !== void 0 ? (0, react_jsx_runtime.jsx)("span", {
														className: "dsh-cs-meta-timeout",
														children: `${st.durationMs} ms`
													}) : null]
												})]
											}),
											(0, react_jsx_runtime.jsxs)("div", {
												className: "dsh-cs-row-actions",
												children: [(0, react_jsx_runtime.jsx)(IconButton, {
													"aria-label": t("test.retry"),
													title: t("test.retry"),
													disabled: !testing.query.trim() || st.state === "loading",
													icon: (0, react_jsx_runtime.jsx)(IconRefresh, { size: 14 }),
													onClick: () => testing.handleRetrySingle(engineId, () => {
														setExpandedEngines((prev) => {
															const next = new Set(prev);
															next.add(engineId);
															return next;
														});
													})
												}), canExpand ? (0, react_jsx_runtime.jsx)(IconButton, {
													"aria-label": isExpanded ? t("test.collapse") : t("test.expand"),
													title: isExpanded ? t("test.collapse") : t("test.expand"),
													"aria-expanded": isExpanded,
													icon: isExpanded ? (0, react_jsx_runtime.jsx)(IconChevronUp, { size: 14 }) : (0, react_jsx_runtime.jsx)(IconChevronDown, { size: 14 }),
													onClick: () => toggleEngine(engineId)
												}) : null]
											})
										]
									}), isExpanded && canExpand ? (0, react_jsx_runtime.jsx)("div", {
										className: "dsh-cs-drawer dsh-cs-drawer--test",
										children: st.state === "error" ? (0, react_jsx_runtime.jsx)(Banner, {
											variant: "error",
											title: st.error || t("test.unknownError")
										}) : st.state === "empty" ? (0, react_jsx_runtime.jsx)("p", {
											className: "dsh-cs-drawer-desc",
											children: t("test.noResults")
										}) : (0, react_jsx_runtime.jsx)("ul", {
											className: "dsh-cs-sources-list",
											children: (st.result?.sources ?? []).map((src, sIdx) => (0, react_jsx_runtime.jsx)(ResultSourceItem, { source: src }, `${src.url}-${sIdx}`))
										})
									}) : null]
								}, engineId);
							})
						})]
					})]
				})]
			});
		}
		//#endregion
		//#region lib/types/client/components/SettingsPage.js
		const OWN_PROVIDER_ID = "cust-search";
		function SettingsPage({ useDocumentPortal, notify, localeTag }) {
			const { t } = useI18n();
			const baseId = (0, react.useId)();
			const [activeTab, setActiveTab] = (0, react.useState)("config");
			const [confirmClearOpen, setConfirmClearOpen] = (0, react.useState)(false);
			const draft = useConfigDraft(t);
			const resolvedLocale = localeTag ?? (typeof document !== "undefined" ? document.documentElement.lang : "") ?? "en";
			const tabs = [{
				id: "config",
				label: t("tabs.config")
			}, {
				id: "test",
				label: t("tabs.test")
			}];
			const executeSave = (0, react.useCallback)(async () => {
				const result = await draft.save();
				setConfirmClearOpen(false);
				if (result.ok) {
					const msg = result.clearedCount > 0 ? t("config.saveSuccessWithCleared", { count: result.clearedCount }) : t("config.saveSuccess");
					notify?.(msg, true);
				}
			}, [
				draft,
				notify,
				t
			]);
			const handleRequestSave = (0, react.useCallback)(() => {
				if (draft.clearedEngineIds.length > 0) {
					setConfirmClearOpen(true);
					return;
				}
				executeSave();
			}, [draft.clearedEngineIds.length, executeSave]);
			const handleRefresh = (0, react.useCallback)(async () => {
				const result = await draft.refresh();
				if (!result.ok) {
					notify?.(t("page.refreshFailed", { error: result.error ?? t("test.unknownError") }), false);
					return;
				}
				notify?.(result.mode === "statusOnly" ? t("page.refreshStatusOnly") : t("page.refreshDone"), true);
			}, [
				draft,
				notify,
				t
			]);
			const enabledCount = draft.draft ? draft.draft.enginesOrder.filter((id) => draft.definitions.some((def) => def.id === id)).length : 0;
			const totalCount = draft.definitions.length;
			const providerOverride = draft.selectedSearchProvider !== void 0 && draft.selectedSearchProvider.trim() !== "" && draft.selectedSearchProvider !== OWN_PROVIDER_ID ? draft.selectedSearchProvider : void 0;
			return (0, react_jsx_runtime.jsx)(PortalProvider, {
				useDocumentPortal,
				children: (0, react_jsx_runtime.jsxs)("section", {
					className: "dsh-cs-root",
					"aria-label": t("page.regionLabel"),
					children: [
						(0, react_jsx_runtime.jsxs)("header", {
							className: "dsh-cs-page-head",
							children: [(0, react_jsx_runtime.jsxs)("div", {
								className: "dsh-cs-summary-strip",
								children: [(0, react_jsx_runtime.jsxs)("span", {
									className: "dsh-cs-summary-item",
									children: [(0, react_jsx_runtime.jsx)("span", { children: t("page.summaryEnabled") }), (0, react_jsx_runtime.jsxs)("strong", { children: [
										enabledCount,
										" / ",
										totalCount
									] })]
								}), draft.draft ? (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [(0, react_jsx_runtime.jsx)("span", {
									className: "dsh-cs-summary-sep",
									"aria-hidden": "true",
									children: "·"
								}), (0, react_jsx_runtime.jsxs)("span", {
									className: "dsh-cs-summary-item",
									children: [(0, react_jsx_runtime.jsx)("span", { children: t("page.summaryTimeout") }), (0, react_jsx_runtime.jsxs)("strong", { children: [draft.draft.defaultTimeout, " ms"] })]
								})] }) : null]
							}), (0, react_jsx_runtime.jsx)(Button, {
								variant: "secondary",
								size: "sm",
								loading: draft.refreshing,
								disabled: draft.loading || draft.saving,
								icon: (0, react_jsx_runtime.jsx)(IconRefresh, { size: 14 }),
								onClick: () => void handleRefresh(),
								children: draft.refreshing ? t("page.refreshing") : t("page.refresh")
							})]
						}),
						providerOverride ? (0, react_jsx_runtime.jsx)(Banner, {
							variant: "warn",
							title: t("page.providerOverrideTitle"),
							description: t("page.providerOverrideDesc", { provider: providerOverride })
						}) : null,
						draft.loading ? (0, react_jsx_runtime.jsx)(SkeletonList, {
							rows: 5,
							ariaLabel: t("page.loading")
						}) : draft.loadError ? (0, react_jsx_runtime.jsx)(Banner, {
							variant: "error",
							title: t("page.loadFailedTitle"),
							description: draft.loadError,
							actions: (0, react_jsx_runtime.jsx)(Button, {
								variant: "secondary",
								size: "sm",
								onClick: () => void draft.reload(),
								children: t("page.retry")
							})
						}) : (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [(0, react_jsx_runtime.jsx)(Tabs, {
							tabs,
							activeTab,
							onChange: setActiveTab,
							ariaLabel: t("tabs.label"),
							baseId
						}), (0, react_jsx_runtime.jsx)("div", {
							role: "tabpanel",
							id: `${baseId}-panel-${activeTab}`,
							"aria-labelledby": `${baseId}-tab-${activeTab}`,
							children: activeTab === "config" ? (0, react_jsx_runtime.jsx)(EngineConfigTab, {
								draft,
								localeTag: resolvedLocale,
								onRequestSave: handleRequestSave
							}) : (0, react_jsx_runtime.jsx)(TestSearchTab, {
								draft,
								active: activeTab === "test",
								onGoToConfig: () => setActiveTab("config")
							})
						})] }),
						(0, react_jsx_runtime.jsxs)(ConfirmDialog, {
							open: confirmClearOpen,
							title: t("confirm.clearTitle"),
							description: t("confirm.clearDesc"),
							cancelLabel: t("confirm.clearCancel"),
							confirmLabel: t("confirm.clearConfirm"),
							closeLabel: t("confirm.clearClose"),
							busy: draft.saving,
							onCancel: () => {
								if (!draft.saving) setConfirmClearOpen(false);
							},
							onConfirm: () => void executeSave(),
							children: [(0, react_jsx_runtime.jsx)("ul", {
								className: "dsh-cs-confirm-list",
								children: draft.clearedEngineIds.map((engineId) => {
									const keyRef = draft.keyUpdates[engineId]?.keyRef ?? "";
									return (0, react_jsx_runtime.jsxs)("li", {
										className: "dsh-cs-confirm-item",
										children: [(0, react_jsx_runtime.jsx)("span", {
											className: "dsh-cs-confirm-engine",
											children: t(`engines.${engineId}.name`)
										}), (0, react_jsx_runtime.jsx)("span", {
											className: "dsh-cs-confirm-keyref",
											children: keyRef
										})]
									}, engineId);
								})
							}), (0, react_jsx_runtime.jsx)("p", {
								className: "dsh-cs-confirm-note",
								children: t("confirm.clearSafety")
							})]
						})
					]
				})
			});
		}
		//#endregion
		//#region lib/types/client/locales/en.js
		/**
		* English copy for the custom web-search settings page.
		*
		* Flat dictionary: the key is the whole dotted path, matching the
		* `cust-search` locale namespace. `en` is the single source of truth for the
		* key union; `zh` must cover every key.
		*/
		const en = {
			"page.regionLabel": "Custom web search settings",
			"page.summary": "Multi-engine web search chain with priority ordering, credentials, and live testing.",
			"page.summaryEnabled": "Enabled",
			"page.summaryTimeout": "Default timeout",
			"page.refresh": "Refresh",
			"page.refreshing": "Refreshing…",
			"page.refreshDone": "Refreshed search configuration",
			"page.refreshStatusOnly": "Refreshed credential status and provider state without overwriting unsaved drafts",
			"page.refreshFailed": "Refresh failed: {error}",
			"page.loading": "Loading search configuration…",
			"page.loadFailedTitle": "Unable to load search configuration",
			"page.retry": "Retry",
			"page.close": "Close",
			"page.providerOverrideTitle": "Another search provider is currently active",
			"page.providerOverrideDesc": "The host web.searchProvider setting is currently set to \"{provider}\", so this plugin will not handle web searches yet. Switch web.searchProvider back to \"cust-search\" (or remove the override) to activate this engine chain.",
			"error.unauthorized": "Browser session is not authenticated or has expired. Reopen the token link printed when dsh web started.",
			"error.forbidden": "Request rejected by the DSH Host/Origin check. When reaching this deployment from a non-loopback address, add it to client-connection trustedHosts.",
			"tabs.label": "Custom search sections",
			"tabs.config": "Engine Config",
			"tabs.test": "Test Search",
			"config.defaultTimeoutLabel": "Default timeout",
			"config.defaultTimeoutAria": "Global default timeout in milliseconds",
			"config.defaultTimeoutInvalid": "Enter a positive integer in milliseconds.",
			"config.changeBarLabel": "Unsaved configuration changes",
			"config.unsavedChanges": "Unsaved changes. Save configuration to apply.",
			"config.unsavedWithClearedOnly": "Marked to clear credentials for {names}. Save configuration to apply.",
			"config.unsavedWithClearedAndOther": "Unsaved changes (clearing credentials for {names}). Save configuration to apply.",
			"config.discard": "Discard Changes",
			"config.save": "Save Config",
			"config.saving": "Saving…",
			"config.saveSuccess": "Saved search configuration",
			"config.saveSuccessWithCleared": "Saved configuration and cleared {count} credential(s)",
			"config.saveFailedTitle": "Failed to save configuration",
			"config.enabledListTitle": "Enabled Chain",
			"config.enabledListDesc": "Drag rows or use the move buttons to adjust fallback priority.",
			"config.disabledListTitle": "Disabled Engines",
			"config.disabledListDesc": "Configure credentials or options first, then toggle an engine on to append it to the chain.",
			"config.colOrder": "Order",
			"config.colEngine": "Engine",
			"config.colActions": "Actions",
			"config.emptyChainTitle": "No search engines enabled",
			"config.emptyChainDesc": "Enable at least one engine from the disabled list below to handle web searches.",
			"config.timeoutInherit": "{ms} ms (global)",
			"config.timeoutCustom": "{ms} ms",
			"config.keyNotApplicable": "No key needed",
			"config.keyBridgeHint": "Official settings",
			"config.keyConfigured": "Credentials",
			"config.keyEnv": "Env var",
			"config.keyMissing": "Not set",
			"config.keyMarkedClear": "Clearing on save",
			"config.keyDraftSet": "New key pending",
			"config.toggleEnable": "Enable {name}",
			"config.toggleDisable": "Disable {name}",
			"config.dragHandle": "Drag to reorder {name}",
			"config.moveUp": "Move {name} up",
			"config.moveDown": "Move {name} down",
			"config.configure": "Configure",
			"config.collapse": "Collapse",
			"config.dropHere": "Drop here",
			"config.movingEngine": "Moving: {name}",
			"config.detailTimeoutLabel": "Custom timeout (ms)",
			"config.detailTimeoutPlaceholder": "Inherit global ({timeout} ms)",
			"config.detailTimeoutInvalid": "Enter a positive integer, or leave empty to inherit the global timeout.",
			"config.detailKeyRefLabel": "Credential reference (KeyRef)",
			"config.detailApiKeyLabel": "API Key",
			"config.detailApiKeyPlaceholderConfigured": "Configured (enter a new key to overwrite)",
			"config.detailApiKeyPlaceholderEmpty": "Enter API Key",
			"config.detailApiKeyPlaceholderClearing": "Marked for removal (applies on save)",
			"config.clearKey": "Clear Key",
			"config.undoClearKey": "Undo Clear",
			"config.detailMarketLabel": "Search market",
			"config.detailSearxngLabel": "Custom SearXNG instances",
			"config.detailSearxngHint": "Comma-separated URLs. Leave empty to use public defaults.",
			"config.detailSearxngPlaceholder": "https://searx.be, https://priv.au",
			"market.zh-CN": "zh-CN (Simplified Chinese)",
			"market.zh-TW": "zh-TW (Traditional Chinese)",
			"market.en-US": "en-US (English US)",
			"market.en-GB": "en-GB (English UK)",
			"market.ja-JP": "ja-JP (Japanese)",
			"market.ru-RU": "ru-RU (Russian)",
			"market.de-DE": "de-DE (German)",
			"market.fr-FR": "fr-FR (French)",
			"confirm.clearTitle": "Save and clear stored credentials?",
			"confirm.clearDesc": "Saving will remove the following KeyRef entries from the credentials store.",
			"confirm.clearSafety": "Only credentials saved by this plugin in the DSH credentials store will be removed. Environment variables and .env files are not modified.",
			"confirm.clearCancel": "Cancel",
			"confirm.clearConfirm": "Save and Clear Keys",
			"confirm.clearClose": "Close dialog",
			"badge.bridge": "Official Bridge",
			"badge.keyed": "Keyed",
			"badge.free": "Keyless",
			"test.searchPlaceholder": "Enter search keywords…",
			"test.searchClear": "Clear query",
			"test.searchBtn": "Test Search",
			"test.cancelBtn": "Cancel Test",
			"test.draftHint": "Testing uses your current unsaved configuration and API key drafts.",
			"test.noEnabledTitle": "No search engines enabled",
			"test.noEnabledDesc": "Enable at least one engine in Engine Config before running a test search.",
			"test.goToConfig": "Go to Engine Config",
			"test.idleTitle": "Ready to test enabled engines",
			"test.idleDesc": "Enter keywords and click Test Search to probe all enabled engines concurrently in priority order.",
			"test.summaryText": "Tested {total}: {success} with results, {empty} empty, {failed} failed",
			"test.expandAll": "Expand All",
			"test.collapseAll": "Collapse All",
			"test.colOrder": "Order",
			"test.colEngine": "Engine",
			"test.colActions": "Actions",
			"test.statusPending": "Pending",
			"test.statusSearching": "Searching…",
			"test.statusSuccess": "{count} results",
			"test.statusEmpty": "0 results",
			"test.statusFailed": "Failed",
			"test.retry": "Retry",
			"test.expand": "Expand",
			"test.collapse": "Collapse",
			"test.noResults": "No matching web results returned.",
			"test.unknownError": "Request failed",
			"test.timeout": "Request timed out",
			"test.expandText": "Show full text",
			"test.collapseText": "Show less",
			"test.snippetLabel": "Display snippet",
			"engines.deepseek.name": "DeepSeek Official",
			"engines.deepseek.description": "Bridge to the official DeepSeek search providers, preferring the direct Search API and falling back to Messages web_search. Configure the key and endpoint in the official Web search and fetch settings.",
			"engines.bing.name": "Bing Search",
			"engines.bing.description": "Microsoft Bing web search with locale and market support.",
			"engines.ddg.name": "DuckDuckGo",
			"engines.ddg.description": "Privacy web search with automatic HTML/Lite fallback.",
			"engines.searxng.name": "SearXNG",
			"engines.searxng.description": "Meta-search engine rotating public and custom instances.",
			"engines.tavily.name": "Tavily Search",
			"engines.tavily.description": "AI search optimized for LLMs with custom KeyRef or keyless access.",
			"engines.anysearch.name": "AnySearch",
			"engines.anysearch.description": "Keyless structured AI search endpoint.",
			"engines.exa.name": "Exa Search",
			"engines.exa.description": "Neural semantic search with custom KeyRef or public MCP access.",
			"engines.keenable.name": "Keenable Search",
			"engines.keenable.description": "Realtime web retrieval with custom KeyRef, falling back to keyless MCP quota.",
			"engines.firecrawl.name": "Firecrawl Search",
			"engines.firecrawl.description": "AI-oriented web search and scraping with custom KeyRef or keyless quota.",
			"engines.parallel.name": "Parallel Search",
			"engines.parallel.description": "Parallel.ai natural-language objective search with custom KeyRef, falling back to free MCP without a key.",
			"engines.perplexity.name": "Perplexity Search",
			"engines.perplexity.description": "Perplexity Sonar retrieval returning a cited generated answer; requires an API Key."
		};
		//#endregion
		//#region lib/types/client/locales/zh.js
		/**
		* Simplified Chinese copy. Typed against {@link CustSearchLocaleKey}, so a key
		* missing from (or added only to) this dictionary is a compile error.
		*/
		const zh = {
			"page.regionLabel": "自定义网页搜索设置",
			"page.summary": "多引擎网页搜索回退链，支持顺序调整、密钥配置与在线测试。",
			"page.summaryEnabled": "已启用",
			"page.summaryTimeout": "默认超时",
			"page.refresh": "刷新",
			"page.refreshing": "刷新中…",
			"page.refreshDone": "已刷新搜索配置",
			"page.refreshStatusOnly": "已刷新密钥状态与提供方信息，保留当前未保存草稿",
			"page.refreshFailed": "刷新失败：{error}",
			"page.loading": "正在加载搜索配置…",
			"page.loadFailedTitle": "无法加载搜索配置",
			"page.retry": "重试",
			"page.close": "关闭",
			"page.providerOverrideTitle": "当前由其他搜索提供方接管",
			"page.providerOverrideDesc": "宿主 web.searchProvider 当前设置为「{provider}」，本插件暂不会处理网页搜索。请将 web.searchProvider 切回「cust-search」（或移除覆盖项）以启用此引擎链。",
			"error.unauthorized": "浏览器会话未认证或已过期，请重新打开 dsh web 启动时打印的带 token 链接。",
			"error.forbidden": "请求被 DSH 的 Host/Origin 校验拒绝。若通过非本机地址访问，请将该地址加入 client-connection 的 trustedHosts。",
			"tabs.label": "自定义搜索分页",
			"tabs.config": "引擎配置",
			"tabs.test": "测试搜索",
			"config.defaultTimeoutLabel": "全局默认超时",
			"config.defaultTimeoutAria": "全局默认超时（毫秒）",
			"config.defaultTimeoutInvalid": "请输入正整数毫秒值。",
			"config.changeBarLabel": "未保存的配置变更",
			"config.unsavedChanges": "有未保存的更改，保存配置后生效。",
			"config.unsavedWithClearedOnly": "将在保存时清除 {names} 的密钥，保存配置后生效。",
			"config.unsavedWithClearedAndOther": "有未保存的更改（将在保存时清除 {names} 的密钥）。",
			"config.discard": "放弃更改",
			"config.save": "保存配置",
			"config.saving": "保存中…",
			"config.saveSuccess": "已保存搜索配置",
			"config.saveSuccessWithCleared": "已保存配置并清除 {count} 项密钥",
			"config.saveFailedTitle": "保存配置失败",
			"config.enabledListTitle": "启用顺序链",
			"config.enabledListDesc": "拖拽行把手或使用上下移动按钮调整回退优先级。",
			"config.disabledListTitle": "未启用引擎",
			"config.disabledListDesc": "可先展开配置密钥或选项，开启开关后将追加到启用链末尾。",
			"config.colOrder": "顺序",
			"config.colEngine": "引擎",
			"config.colActions": "操作",
			"config.emptyChainTitle": "当前未启用任何搜索引擎",
			"config.emptyChainDesc": "请在下方开启至少一个引擎以处理网页搜索请求。",
			"config.timeoutInherit": "{ms} ms（全局）",
			"config.timeoutCustom": "{ms} ms",
			"config.keyNotApplicable": "免 Key",
			"config.keyBridgeHint": "官方设置项",
			"config.keyConfigured": "凭据库",
			"config.keyEnv": "环境变量",
			"config.keyMissing": "未配置",
			"config.keyMarkedClear": "保存时清除",
			"config.keyDraftSet": "待保存新密钥",
			"config.toggleEnable": "启用 {name}",
			"config.toggleDisable": "禁用 {name}",
			"config.dragHandle": "拖拽调整 {name} 顺序",
			"config.moveUp": "上移 {name}",
			"config.moveDown": "下移 {name}",
			"config.configure": "配置",
			"config.collapse": "收起",
			"config.dropHere": "放置于此",
			"config.movingEngine": "正在移动：{name}",
			"config.detailTimeoutLabel": "单引擎超时（毫秒）",
			"config.detailTimeoutPlaceholder": "跟随全局（{timeout} ms）",
			"config.detailTimeoutInvalid": "请输入正整数，或留空以跟随全局超时。",
			"config.detailKeyRefLabel": "凭据引用名（KeyRef）",
			"config.detailApiKeyLabel": "API Key",
			"config.detailApiKeyPlaceholderConfigured": "已配置凭据（输入新密钥以覆盖）",
			"config.detailApiKeyPlaceholderEmpty": "输入 API Key",
			"config.detailApiKeyPlaceholderClearing": "已标记清除（保存配置后生效）",
			"config.clearKey": "清除密钥",
			"config.undoClearKey": "撤销清除",
			"config.detailMarketLabel": "搜索市场",
			"config.detailSearxngLabel": "自定义 SearXNG 实例",
			"config.detailSearxngHint": "使用逗号分隔多个 URL，留空则使用公共节点。",
			"config.detailSearxngPlaceholder": "https://searx.be, https://priv.au",
			"market.zh-CN": "zh-CN（简体中文）",
			"market.zh-TW": "zh-TW（繁体中文）",
			"market.en-US": "en-US（美式英语）",
			"market.en-GB": "en-GB（英式英语）",
			"market.ja-JP": "ja-JP（日语）",
			"market.ru-RU": "ru-RU（俄语）",
			"market.de-DE": "de-DE（德语）",
			"market.fr-FR": "fr-FR（法语）",
			"confirm.clearTitle": "保存并清除已存密钥？",
			"confirm.clearDesc": "本次保存将从凭据库中移除以下 KeyRef 对应的密钥。",
			"confirm.clearSafety": "仅移除本插件保存在凭据库中的密钥，不会修改环境变量或 .env 文件。",
			"confirm.clearCancel": "取消",
			"confirm.clearConfirm": "保存并清除密钥",
			"confirm.clearClose": "关闭弹窗",
			"badge.bridge": "官方桥接",
			"badge.keyed": "需凭据",
			"badge.free": "免 Key",
			"test.searchPlaceholder": "输入搜索关键词…",
			"test.searchClear": "清除关键词",
			"test.searchBtn": "测试搜索",
			"test.cancelBtn": "取消测试",
			"test.draftHint": "本次测试将使用当前未保存的配置与 API Key 草稿。",
			"test.noEnabledTitle": "当前未启用任何搜索引擎",
			"test.noEnabledDesc": "请先在「引擎配置」中开启至少一个引擎后再运行测试。",
			"test.goToConfig": "前往引擎配置",
			"test.idleTitle": "准备测试已启用引擎",
			"test.idleDesc": "输入关键词并点击「测试搜索」，将按顺序并发探测所有已启用引擎。",
			"test.summaryText": "共测试 {total} 个：{success} 个有结果，{empty} 个空结果，{failed} 个失败",
			"test.expandAll": "全部展开",
			"test.collapseAll": "全部收起",
			"test.colOrder": "顺序",
			"test.colEngine": "引擎",
			"test.colActions": "操作",
			"test.statusPending": "待测试",
			"test.statusSearching": "搜索中…",
			"test.statusSuccess": "{count} 条结果",
			"test.statusEmpty": "0 条结果",
			"test.statusFailed": "失败",
			"test.retry": "重试",
			"test.expand": "展开",
			"test.collapse": "收起",
			"test.noResults": "未返回匹配的网页结果。",
			"test.unknownError": "请求失败",
			"test.timeout": "请求超时",
			"test.expandText": "展开全文",
			"test.collapseText": "收起",
			"test.snippetLabel": "展示摘要",
			"engines.deepseek.name": "DeepSeek Official",
			"engines.deepseek.description": "桥接官方 DeepSeek 搜索提供方：优先使用直连 Search API，回退到 Messages web_search。API Key 与端点请在官方「网页搜索与获取」设置中配置。",
			"engines.bing.name": "Bing Search",
			"engines.bing.description": "微软必应网页搜索，支持多语言与地区市场检索。",
			"engines.ddg.name": "DuckDuckGo",
			"engines.ddg.description": "DuckDuckGo 隐私网页搜索，HTML/Lite 双模自动重试。",
			"engines.searxng.name": "SearXNG",
			"engines.searxng.description": "SearXNG 元搜索引擎，自动轮换公共与自建实例聚合检索。",
			"engines.tavily.name": "Tavily Search",
			"engines.tavily.description": "针对大语言模型优化的 AI 搜索，支持自定义 KeyRef 或免 Key 匿名额度。",
			"engines.anysearch.name": "AnySearch",
			"engines.anysearch.description": "免 Key 的 AI 结构化搜索端点。",
			"engines.exa.name": "Exa Search",
			"engines.exa.description": "神经网络 AI 语义搜索，支持自定义 KeyRef 或公共 MCP 免 Key 访问。",
			"engines.keenable.name": "Keenable Search",
			"engines.keenable.description": "实时网页检索，支持自定义 KeyRef；未配置凭据时自动使用免 Key MCP 匿名额度。",
			"engines.firecrawl.name": "Firecrawl Search",
			"engines.firecrawl.description": "面向 AI 的网页抓取与检索，支持自定义 KeyRef 或免 Key 匿名额度。",
			"engines.parallel.name": "Parallel Search",
			"engines.parallel.description": "Parallel.ai 自然语言目标检索，支持自定义 KeyRef；未配置凭据时自动使用免费 MCP 匿名额度。",
			"engines.perplexity.name": "Perplexity Search",
			"engines.perplexity.description": "Perplexity Sonar 在线检索并返回带引用的生成式答案，需配置 API Key。"
		};
		const CSS = [
			`
.dsh-cs-root [hidden],
.dsh-cs-modal-root [hidden] {
  display: none !important;
}

.dsh-cs-root,
.dsh-cs-root *,
.dsh-cs-root *::before,
.dsh-cs-root *::after,
.dsh-cs-modal-root,
.dsh-cs-modal-root *,
.dsh-cs-modal-root *::before,
.dsh-cs-modal-root *::after {
  box-sizing: border-box;
}

.dsh-cs-num {
  font-variant-numeric: tabular-nums;
}

.dsh-cs-mono {
  font-family: var(--ds-font-family-code);
}

.dsh-cs-root {
  container-type: inline-size;
  container-name: cust-search;
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
  max-width: none;
  min-width: 0;
  padding: 0;
  overflow: visible;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font-family: var(--dsw-font-family, inherit);
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
}

/* ---------- Embedded page header summary strip ---------- */
.dsh-cs-page-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
}

.dsh-cs-summary-strip {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 12px;
  font-size: 13px;
  line-height: 20px;
  color: var(--dsw-alias-label-tertiary);
}

.dsh-cs-summary-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.dsh-cs-summary-item strong {
  font-weight: 500;
  color: var(--dsw-alias-label-primary);
  font-variant-numeric: tabular-nums;
}

.dsh-cs-summary-sep {
  color: var(--dsw-alias-border-l4);
  user-select: none;
}

.dsh-cs-panel {
  display: flex;
  flex-direction: column;
  gap: 24px;
  min-width: 0;
}

.dsh-cs-section {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
}

.dsh-cs-section-head {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  flex: none;
}

/* ---------- Horizontal section toolbar ---------- */
.dsh-cs-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px 16px;
}

.dsh-cs-toolbar-heading {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 180px;
  flex: 1 1 auto;
}

.dsh-cs-section-title {
  margin: 0;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  color: var(--dsw-alias-label-primary);
}

.dsh-cs-section-desc {
  margin: 0;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
}

.dsh-cs-timeout-control {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
  flex: none;
}

.dsh-cs-timeout-inline {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
  white-space: nowrap;
}

.dsh-cs-timeout-inline label {
  white-space: nowrap;
}

.dsh-cs-input.dsh-cs-timeout-input {
  width: 84px;
  flex: none;
  text-align: right;
  font-variant-numeric: tabular-nums;
}

.dsh-cs-unit {
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
  white-space: nowrap;
}

.dsh-cs-field-error {
  margin: 0;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-state-error-primary);
}

/* ---------- Select control (28px height, hairline border) ---------- */
.dsh-cs-select {
  box-sizing: border-box;
  height: 28px;
  width: 100%;
  padding: 0 8px;
  border: 0.5px solid var(--dsw-alias-border-l4);
  border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font-family: inherit;
  font-size: 12px;
  line-height: 18px;
  cursor: pointer;
}

.dsh-cs-select:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 1px;
}

.dsh-cs-select:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

/* ---------- Compact icon button variant (24x24) ---------- */
.dsh-cs-icon-btn.dsh-cs-icon-btn--xs {
  width: 24px;
  height: 24px;
}

/* ---------- Column-aligned compact ListShell ---------- */
.dsh-cs-list-shell {
  width: 100%;
  min-width: 0;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-lg);
  background: var(--dsw-alias-bg-base);
  overflow: hidden;
}

.dsh-cs-list-header {
  display: grid;
  grid-template-columns: 52px minmax(0, 1fr) auto;
  align-items: center;
  gap: 10px;
  height: 32px;
  padding: 0 12px;
  background: var(--dsw-alias-bg-layer-1);
  border-bottom: 0.5px solid var(--dsw-alias-border-l3);
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
}

.dsh-cs-list-header > span {
  white-space: nowrap;
}

.dsh-cs-list-header--disabled {
  grid-template-columns: minmax(0, 1fr) auto;
}

.dsh-cs-list-header--test {
  grid-template-columns: 32px minmax(0, 1fr) auto;
}

.dsh-cs-col-end {
  text-align: right;
}

.dsh-cs-list-body {
  display: flex;
  flex-direction: column;
}

.dsh-cs-list-item + .dsh-cs-list-item {
  border-top: 0.5px solid var(--dsw-alias-border-l3);
}

.dsh-cs-list-row {
  display: grid;
  grid-template-columns: 52px minmax(0, 1fr) auto;
  align-items: center;
  gap: 10px;
  min-height: 52px;
  padding: 8px 12px;
  cursor: pointer;
  transition: background-color var(--ds-transition-duration-fast) var(--ds-ease-in-out);
}

.dsh-cs-list-row--disabled {
  grid-template-columns: minmax(0, 1fr) auto;
}

.dsh-cs-list-row--test {
  grid-template-columns: 32px minmax(0, 1fr) auto;
}

@media (hover: hover) {
  .dsh-cs-list-row:hover {
    background: var(--dsw-alias-interactive-bg-hover);
  }
}

.dsh-cs-list-row--dragging-source {
  display: none;
}

.dsh-cs-order-cell {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  min-width: 0;
}

.dsh-cs-drag-handle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 24px;
  padding: 0;
  border: 0;
  border-radius: var(--dsw-radius-xs);
  background: transparent;
  color: var(--dsw-alias-label-tertiary);
  cursor: grab;
  touch-action: none;
  flex: none;
}

@media (hover: hover) {
  .dsh-cs-drag-handle:hover {
    background: var(--dsw-alias-interactive-bg-hover);
    color: var(--dsw-alias-label-primary);
  }
}

.dsh-cs-drag-handle:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 1px;
}

.dsh-cs-order-num {
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-label-tertiary);
  white-space: nowrap;
}

.dsh-cs-row-main {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.dsh-cs-row-title-line {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.dsh-cs-row-title-line .dsh-cs-badge {
  flex: none;
}

.dsh-cs-row-title {
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  color: var(--dsw-alias-label-primary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
}

.dsh-cs-row-title--muted {
  color: var(--dsw-alias-label-secondary);
}

.dsh-cs-row-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 6px;
  min-width: 0;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
}

.dsh-cs-meta-key {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  white-space: nowrap;
}

.dsh-cs-meta-key--active {
  color: var(--dsw-alias-label-secondary);
}

.dsh-cs-meta-sep {
  color: var(--dsw-alias-border-l4);
  user-select: none;
}

.dsh-cs-meta-timeout {
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  color: var(--dsw-alias-label-tertiary);
}

.dsh-cs-meta-timeout--custom {
  color: var(--dsw-alias-label-secondary);
}

.dsh-cs-row-actions {
  display: inline-flex;
  align-items: center;
  justify-content: flex-end;
  gap: 6px;
  flex: none;
  white-space: nowrap;
}

.dsh-cs-move-group {
  display: inline-flex;
  align-items: center;
  gap: 2px;
}

/* ---------- Drag placeholder & floating preview ---------- */
body.dsh-cs-is-dragging {
  cursor: grabbing;
  user-select: none;
}

.dsh-cs-drop-placeholder {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 56px;
  padding: 0 12px;
  border: 0.5px dashed var(--dsw-alias-state-business-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 8%, transparent);
  color: var(--dsw-alias-state-business-primary);
  font-size: 12px;
  line-height: 18px;
}

.dsh-cs-drag-floating {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 990;
  pointer-events: none;
  display: grid;
  grid-template-columns: 52px minmax(0, 1fr) auto;
  align-items: center;
  gap: 10px;
  min-height: 52px;
  padding: 8px 12px;
  border: 0.5px solid color-mix(in srgb, var(--dsw-alias-state-business-primary) 55%, transparent);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-primary);
  box-shadow: var(--dsw-elevation-prominent);
  will-change: transform;
}

/* ---------- Inline expandable drawer ---------- */
.dsh-cs-drawer {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 12px 16px 16px 74px;
  border-top: 0.5px solid var(--dsw-alias-border-l3);
  background: var(--dsw-alias-bg-layer-1);
}

.dsh-cs-drawer--disabled {
  padding-left: 16px;
}

.dsh-cs-drawer--test {
  padding-left: 54px;
}

.dsh-cs-drawer-desc {
  margin: 0;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
}

.dsh-cs-field-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px 16px;
}

.dsh-cs-field {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.dsh-cs-field--full {
  grid-column: 1 / -1;
}

.dsh-cs-field-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 4px 8px;
}

.dsh-cs-field-label {
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
}

.dsh-cs-field-hint {
  margin: 0;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
}

.dsh-cs-key-status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
}

.dsh-cs-key-input-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

/* ---------- Test Search tab ---------- */
.dsh-cs-search-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.dsh-cs-search-actions {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex: none;
}

.dsh-cs-test-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 12px;
}

.dsh-cs-test-summary {
  font-size: 13px;
  line-height: 20px;
  font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-label-secondary);
}

.dsh-cs-test-bulk-actions {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.dsh-cs-engine-pills {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 6px;
}

.dsh-cs-sources-list {
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0;
  list-style: none;
}

.dsh-cs-source-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 10px 0;
  min-width: 0;
}

.dsh-cs-source-item + .dsh-cs-source-item {
  border-top: 0.5px solid var(--dsw-alias-border-l3);
}

.dsh-cs-source-head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 4px 12px;
}

.dsh-cs-source-title {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  color: var(--dsw-alias-state-business-primary);
  text-decoration: none;
  min-width: 0;
  overflow-wrap: anywhere;
}

@media (hover: hover) {
  .dsh-cs-source-title:hover {
    text-decoration: underline;
  }
}

.dsh-cs-source-title:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 2px;
  border-radius: var(--dsw-radius-xs);
}

.dsh-cs-source-date {
  font-size: 12px;
  line-height: 18px;
  font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-label-tertiary);
  white-space: nowrap;
}

.dsh-cs-source-url {
  font-family: var(--ds-font-family-code);
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-cs-source-text {
  margin: 0;
  font-size: 13px;
  line-height: 20px;
  color: var(--dsw-alias-label-secondary);
  overflow-wrap: anywhere;
}

.dsh-cs-source-text--clamped {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.dsh-cs-source-secondary {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding-left: 10px;
  border-left: 2px solid var(--dsw-alias-border-l3);
}

.dsh-cs-source-secondary-label {
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
}

.dsh-cs-source-toggle {
  align-self: flex-start;
  padding: 0 6px;
  height: 24px;
}

/* ---------- Container queries for narrow host column ---------- */
@container cust-search (max-width: 500px) {
  .dsh-cs-toolbar {
    flex-direction: column;
    align-items: stretch;
  }

  .dsh-cs-timeout-control {
    align-items: flex-start;
  }

  .dsh-cs-drawer,
  .dsh-cs-drawer--test {
    padding-left: 16px;
  }

  .dsh-cs-field-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .dsh-cs-search-row {
    flex-direction: column;
    align-items: stretch;
  }

  .dsh-cs-search-actions {
    justify-content: flex-end;
  }
}

@media (prefers-reduced-motion: reduce) {
  .dsh-cs-list-row {
    transition: none;
  }
}
`,
			buttonStyles,
			iconButtonStyles,
			switchStyles,
			tabsStyles,
			badgeStyles,
			bannerStyles,
			changeBarStyles,
			emptyStateStyles,
			skeletonStyles,
			searchInputStyles,
			modalStyles,
			confirmDialogStyles
		].join("\n");
		//#endregion
		//#region lib/types/client/index.js
		const NS = "cust-search";
		const BUNDLE_NAME = "@local/dsh-cust-search";
		const ROW_CONFIG_KEY = "@local/dsh-cust-search#web-search-custom";
		const name = "cust-search-client";
		const inject = ["slots", "locale"];
		function CustSearchConfig({ t, view, useDocumentPortal, notify }) {
			if (view === "summary") return (0, react.createElement)("span", null, t("page.summary"));
			return (0, react.createElement)(I18nProvider, { translator: t }, (0, react.createElement)(SettingsPage, {
				useDocumentPortal,
				notify
			}));
		}
		function apply(ctx) {
			ctx.effect(() => ctx.locale.register(NS, {
				zh,
				en
			}), "cust-search: dictionaries");
			ctx.effect(() => {
				const style = document.createElement("style");
				style.dataset.plugin = BUNDLE_NAME;
				style.textContent = CSS;
				document.head.appendChild(style);
				return () => {
					style.remove();
				};
			}, "cust-search: styles");
			const notify = (text, success) => {
				const contextMenus = ctx.get("contextMenus");
				if (contextMenus) contextMenus.notify(text, success);
			};
			ctx.slots.inject("plugins.row.config", () => ctx.slots.register({
				name: "plugins.row.config",
				key: ROW_CONFIG_KEY,
				locale: NS,
				inject: () => ({ notify })
			}, CustSearchConfig));
		}
		//#endregion
		exports.BUNDLE_NAME = BUNDLE_NAME;
		exports.NS = NS;
		exports.ROW_CONFIG_KEY = ROW_CONFIG_KEY;
		exports.apply = apply;
		exports.inject = inject;
		exports.name = name;
		return module.exports;
	}
});

//# sourceMappingURL=client.js.map