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
		//#region lib/types/client/components/common/Icons.js
		const e$18 = react.createElement;
		function createIcon(defaultSize, viewBox, paths) {
			return function SvgIcon({ size = defaultSize, className, style, "aria-hidden": ariaHidden = true }) {
				return e$18("svg", {
					xmlns: "http://www.w3.org/2000/svg",
					viewBox,
					width: size,
					height: size,
					fill: "none",
					strokeWidth: 1,
					className,
					style,
					"aria-hidden": ariaHidden
				}, paths.map((spec, index) => e$18("path", {
					key: index,
					...spec
				})));
			};
		}
		const IconCheckOutlineRegular = createIcon(16, "0 0 16 16", [{
			d: "M2.25 8.5L5.49732 11.7473C5.90519 12.1552 6.57263 12.1344 6.95426 11.7018L13.75 4",
			stroke: "currentColor",
			vectorEffect: "non-scaling-stroke"
		}]);
		const IconLoadingOutlineRegular = createIcon(16, "0 0 16 16", [{
			d: "M12.596 12.596C11.687 13.5049 10.5288 14.1239 9.26798 14.3747C8.00716 14.6255 6.70028 14.4968 5.51261 14.0048C4.32494 13.5129 3.30981 12.6798 2.59557 11.611C1.88134 10.5421 1.50008 9.2855 1.5 7.99998C1.50008 6.71446 1.88134 5.45783 2.59557 4.38898C3.30981 3.32013 4.32494 2.48707 5.51261 1.99513C6.70028 1.50319 8.00716 1.37447 9.26798 1.62524C10.5288 1.87602 11.687 2.49502 12.596 3.40398",
			stroke: "currentColor",
			vectorEffect: "non-scaling-stroke"
		}]);
		const IconWarningOutlineRegular = createIcon(16, "0 0 16 16", [
			{
				d: "M8 14.5C11.5899 14.5 14.5 11.5899 14.5 8C14.5 4.41015 11.5899 1.5 8 1.5C4.41015 1.5 1.5 4.41015 1.5 8C1.5 11.5899 4.41015 14.5 8 14.5Z",
				stroke: "currentColor",
				vectorEffect: "non-scaling-stroke"
			},
			{
				d: "M8 4.29199V9.79199",
				stroke: "currentColor",
				vectorEffect: "non-scaling-stroke"
			},
			{
				d: "M8 10.708V11.708",
				stroke: "currentColor",
				vectorEffect: "non-scaling-stroke"
			}
		]);
		const IconSearchOutlineRegular = createIcon(16, "0 0 16 16", [{
			d: "M6.58727 11.8586C9.55061 11.8586 11.9529 9.45637 11.9529 6.49304C11.9529 3.5297 9.55061 1.12744 6.58727 1.12744C3.62394 1.12744 1.22168 3.5297 1.22168 6.49304C1.22168 9.45637 3.62394 11.8586 6.58727 11.8586Z",
			stroke: "currentColor",
			vectorEffect: "non-scaling-stroke"
		}, {
			d: "M10.2991 10.3933L14.7783 14.8725",
			stroke: "currentColor",
			vectorEffect: "non-scaling-stroke"
		}]);
		const IconRightUpOutlineRegular = createIcon(16, "0 0 16 16", [{
			d: "M11.7256 2.77441C12.5538 2.77469 13.2256 3.44616 13.2256 4.27441V10.1416H12.2256V4.27441C12.2256 3.99844 12.0015 3.77469 11.7256 3.77441H5.7207V2.77441H11.7256Z",
			fill: "currentColor"
		}, {
			d: "M2.77441 13.2255L12.3756 3.62427",
			stroke: "currentColor",
			vectorEffect: "non-scaling-stroke"
		}]);
		const IconChevronDownOutlineRegular = createIcon(14, "1 1 14 14", [{
			d: "M4 6L7.29289 9.29289C7.68342 9.68342 8.31658 9.68342 8.70711 9.29289L12 6",
			stroke: "currentColor",
			vectorEffect: "non-scaling-stroke"
		}]);
		const IconChevronUpOutlineRegular = createIcon(14, "1 1 14 14", [{
			d: "M12 10L8.70711 6.70711C8.31658 6.31658 7.68342 6.31658 7.29289 6.70711L4 10",
			stroke: "currentColor",
			vectorEffect: "non-scaling-stroke"
		}]);
		const IconRefreshOutlineRegular = createIcon(16, "0 0 16 16", [{
			d: "M14.5001 8C14.5 9.28552 14.1188 10.5422 13.4045 11.611C12.6903 12.6799 11.6752 13.5129 10.4875 14.0049C9.29982 14.4968 7.99295 14.6255 6.73212 14.3747C5.4713 14.124 4.31314 13.505 3.4041 12.596C2.49514 11.687 1.87614 10.5288 1.62537 9.26798C1.37459 8.00716 1.50331 6.70028 1.99525 5.51261C2.48719 4.32494 3.32025 3.30981 4.3891 2.59557C5.45795 1.88134 6.71458 1.50008 8.0001 1.5C9.9001 1.5 11.7001 2.3 13.0001 3.6L14.5001 5.1",
			stroke: "currentColor",
			vectorEffect: "non-scaling-stroke"
		}, {
			d: "M14.4999 1.5V5.1H10.8999",
			stroke: "currentColor",
			vectorEffect: "non-scaling-stroke"
		}]);
		const IconTrashOutlineRegular = createIcon(16, "0 0 16 16", [
			{
				d: "M1.28149 3.88831H14.7187",
				stroke: "currentColor",
				vectorEffect: "non-scaling-stroke"
			},
			{
				d: "M5.41602 3.88833V2.47962C5.41602 2.29282 5.52492 2.11366 5.71876 1.98157C5.9126 1.84948 6.17551 1.77527 6.44964 1.77527H9.55053C9.82466 1.77527 10.0876 1.84948 10.2814 1.98157C10.4753 2.11366 10.5842 2.29282 10.5842 2.47962V3.88833",
				stroke: "currentColor",
				vectorEffect: "non-scaling-stroke"
			},
			{
				d: "M2.57349 3.88831L3.19366 13.2943C3.21937 13.5502 3.33952 13.7872 3.53065 13.9593C3.72178 14.1313 3.97016 14.2259 4.22729 14.2246H11.7728C12.0299 14.2259 12.2783 14.1313 12.4694 13.9593C12.6605 13.7872 12.7807 13.5502 12.8064 13.2943L13.4266 3.88831",
				stroke: "currentColor",
				vectorEffect: "non-scaling-stroke"
			},
			{
				d: "M6.44946 6.98926V11.1238",
				stroke: "currentColor",
				vectorEffect: "non-scaling-stroke"
			},
			{
				d: "M9.55054 6.98926V11.1238",
				stroke: "currentColor",
				vectorEffect: "non-scaling-stroke"
			}
		]);
		const IconCloseOutlineRegular = createIcon(16, "0 0 16 16", [{
			d: "M2.5 2.5L13.5 13.5",
			stroke: "currentColor",
			vectorEffect: "non-scaling-stroke"
		}, {
			d: "M13.5 2.5L2.5 13.5",
			stroke: "currentColor",
			vectorEffect: "non-scaling-stroke"
		}]);
		//#endregion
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
			for (const key of keys) if (left[key] !== right[key]) return true;
			return false;
		}
		/**
		* Own the settings page's editable state.
		*
		* @param t - the page's translator, used for error text.
		* @returns the draft and its commands.
		*/
		function useConfigDraft(t) {
			const [draft, setDraft] = react.useState(null);
			const [saved, setSaved] = react.useState(null);
			const [definitions, setDefinitions] = react.useState([]);
			const [keyInputs, setKeyInputs] = react.useState({});
			const [keyUpdates, setKeyUpdates] = react.useState({});
			const [loading, setLoading] = react.useState(true);
			const [saving, setSaving] = react.useState(false);
			const [error, setError] = react.useState(null);
			const [justSaved, setJustSaved] = react.useState(false);
			const reset = react.useCallback((config) => {
				setDraft(config);
				setSaved(config);
				setKeyInputs({});
				setKeyUpdates({});
				setError(null);
				setJustSaved(false);
			}, []);
			const reload = react.useCallback(async () => {
				try {
					setLoading(true);
					const data = await fetchConfig();
					setDefinitions(data.definitions);
					reset(data.config);
				} catch (caught) {
					setError(`${t("header.loadFailed")} ${describeApiError(caught, t)}`);
				} finally {
					setLoading(false);
				}
			}, [reset, t]);
			react.useEffect(() => {
				reload();
			}, [reload]);
			/** Every edit clears the surface messages and the saved flag. */
			const beginEdit = react.useCallback(() => {
				setJustSaved(false);
				setError(null);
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
			const setKeyInput = react.useCallback((engineId, value, defaultKeyRef) => {
				setKeyInputs((previous) => ({
					...previous,
					[engineId]: value
				}));
				const target = draft?.engineConfigs[engineId]?.keyRef || defaultKeyRef;
				if (target) setKeyUpdates((previous) => ({
					...previous,
					[engineId]: {
						keyRef: target,
						value
					}
				}));
				beginEdit();
			}, [beginEdit, draft]);
			const clearKey = react.useCallback((engineId, defaultKeyRef) => {
				const savedKeyRef = saved?.engineConfigs[engineId]?.keyRef;
				const currentKeyRef = draft?.engineConfigs[engineId]?.keyRef;
				const target = savedKeyRef || currentKeyRef || defaultKeyRef || "";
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
			const save = react.useCallback(async () => {
				if (draft === null) return false;
				try {
					setSaving(true);
					setError(null);
					await saveConfig({
						defaultTimeout: draft.defaultTimeout,
						enginesOrder: draft.enginesOrder,
						engineConfigs: draft.engineConfigs,
						keyUpdates: Object.keys(keyUpdates).length > 0 ? keyUpdates : void 0
					});
					setSaved(draft);
					setKeyUpdates({});
					setKeyInputs({});
					setJustSaved(true);
					const refreshed = await fetchConfig();
					setDefinitions(refreshed.definitions);
					return true;
				} catch (caught) {
					setError(`${t("header.saveFailed")} ${describeApiError(caught, t)}`);
					return false;
				} finally {
					setSaving(false);
				}
			}, [
				draft,
				keyUpdates,
				t
			]);
			return {
				draft,
				saved,
				definitions,
				loading,
				saving,
				error,
				justSaved,
				notice: react.useMemo(() => {
					if (error) return {
						text: error,
						kind: "error"
					};
					if (clearedEngineIds.length > 0) {
						const names = clearedEngineIds.map((id) => t(`engines.${id}.name`) || id).join("、");
						return {
							text: dirty ? t("header.unsavedWithClearedAndOther", { names }) : t("header.unsavedWithClearedOnly", { names }),
							kind: "warning"
						};
					}
					if (dirty) return {
						text: t("header.unsavedChanges"),
						kind: "warning"
					};
					if (justSaved) return {
						text: t("header.saveSuccess"),
						kind: "success"
					};
					return null;
				}, [
					clearedEngineIds,
					dirty,
					error,
					justSaved,
					t
				]),
				keyUpdates,
				keyInputs,
				clearedEngineIds,
				dirty,
				reorder,
				setEnabled,
				setEngineConfig,
				setKeyInput,
				clearKey,
				undoClearKey,
				setDefaultTimeout,
				save,
				reload
			};
		}
		//#endregion
		//#region lib/types/client/components/FooterBar.js
		const e$17 = react.createElement;
		function FooterBar({ onSave, saving, onOpenTestSearch, notice, enabledCount, totalCount }) {
			const { t } = useI18n();
			const noticeClass = notice?.kind ?? "success";
			const NoticeIcon = notice?.kind === "error" || notice?.kind === "warning" ? IconWarningOutlineRegular : IconCheckOutlineRegular;
			const countText = totalCount !== void 0 ? t("footer.enabledCountRatio", {
				enabled: enabledCount,
				total: totalCount
			}) : t("footer.enabledCount", { count: enabledCount });
			return e$17("div", { className: "dsh-cs-footer" }, e$17("div", { className: "dsh-cs-footer-left" }, notice ? e$17("div", { className: `dsh-cs-footer-notice ${noticeClass}` }, e$17(NoticeIcon, { size: 14 }), e$17("span", null, notice.text)) : e$17("span", { className: "dsh-cs-footer-count" }, countText)), e$17("div", { className: "dsh-cs-footer-right" }, e$17("button", {
				type: "button",
				className: "dsh-cs-btn secondary",
				onClick: onOpenTestSearch,
				title: t("footer.testSearch")
			}, e$17(IconSearchOutlineRegular, { size: 14 }), e$17("span", null, t("footer.testSearch"))), e$17("button", {
				type: "button",
				className: "dsh-cs-btn primary",
				onClick: onSave,
				disabled: saving
			}, saving ? e$17(IconLoadingOutlineRegular, {
				size: 14,
				className: "dsh-cs-spin"
			}) : null, e$17("span", null, saving ? t("footer.saving") : t("footer.save")))));
		}
		//#endregion
		//#region lib/types/client/components/common/Switch.js
		const e$16 = react.createElement;
		function Switch({ checked, onChange, label, title, disabled = false, className }) {
			return e$16("button", {
				type: "button",
				className: `dsh-cs-switch ${checked ? "active" : ""} ${className || ""}`.trim(),
				role: "switch",
				"aria-checked": checked,
				"aria-label": label,
				title,
				disabled,
				onClick: () => {
					if (!disabled) onChange(!checked);
				}
			}, e$16("span", { className: "dsh-cs-switch-thumb" }));
		}
		//#endregion
		//#region lib/types/client/components/HeaderBar.js
		const e$15 = react.createElement;
		function HeaderBar({ isSortMode, onToggleSortMode, defaultTimeout, onChangeDefaultTimeout }) {
			const { t } = useI18n();
			return e$15("div", { className: "dsh-cs-header" }, e$15("div", { className: "dsh-cs-header-main" }, e$15("div", { className: "dsh-cs-header-left" }, e$15("div", {
				className: "dsh-cs-mode-toggle",
				onClick: onToggleSortMode
			}, e$15(Switch, {
				checked: isSortMode,
				onChange: onToggleSortMode,
				label: isSortMode ? t("header.sortModeActive") : t("header.detailMode")
			}), e$15("span", null, isSortMode ? t("header.sortModeActive") : t("header.detailMode"))), e$15("div", { className: "dsh-cs-timeout-group" }, e$15("span", null, t("header.defaultTimeout")), e$15("input", {
				type: "number",
				className: "dsh-cs-input",
				value: defaultTimeout,
				onChange: (ev) => {
					const val = parseInt(ev.target.value, 10);
					if (!isNaN(val)) onChangeDefaultTimeout(val);
				},
				style: {
					width: "85px",
					height: "30px"
				},
				step: 500,
				min: 1e3
			}), e$15("span", null, "ms")))));
		}
		//#endregion
		//#region lib/types/client/components/common/EngineTypeBadge.js
		const e$14 = react.createElement;
		function EngineTypeBadge({ type, className, style }) {
			const { t } = useI18n();
			const badgeClass = type === "bridge" ? "dsh-cs-badge bridge" : type === "keyed" ? "dsh-cs-badge keyed" : "dsh-cs-badge free";
			return e$14("span", {
				className: className ? `${badgeClass} ${className}` : badgeClass,
				style
			}, type === "bridge" ? t("badge.bridge") : type === "keyed" ? t("badge.keyed") : t("badge.free"));
		}
		//#endregion
		//#region lib/types/client/components/common/OrderBadge.js
		const e$13 = react.createElement;
		function OrderBadge({ index, active = false, disabled = false, className, style }) {
			const { t } = useI18n();
			if (disabled || typeof index !== "number" || index <= 0) {
				const cls = `dsh-cs-order-badge disabled ${className || ""}`.trim();
				return e$13("span", {
					className: cls,
					style
				}, t("badge.disabled"));
			}
			const cls = `dsh-cs-order-badge ${active ? "active" : ""} ${className || ""}`.trim();
			return e$13("span", {
				className: cls,
				style
			}, `#${index}`);
		}
		//#endregion
		//#region lib/types/client/components/EngineDetailCard.js
		const e$12 = react.createElement;
		function EngineDetailCard({ engineDef, orderIndex, draft }) {
			const { t } = useI18n();
			const config = draft.draft;
			const engineConfig = config?.engineConfigs[engineDef.id] ?? {};
			const defaultTimeout = config?.defaultTimeout ?? 8e3;
			const apiKeyInput = draft.keyInputs[engineDef.id] ?? "";
			const isMarkedForClear = draft.clearedEngineIds.includes(engineDef.id);
			const isEnabled = typeof orderIndex === "number" && orderIndex > 0;
			const currentKeyRef = engineConfig.keyRef || engineDef.defaultKeyRef || "";
			const engineName = t(`engines.${engineDef.id}.name`) || engineDef.id;
			const engineDesc = t(`engines.${engineDef.id}.description`) || "";
			const setOption = (key, value) => draft.setEngineConfig(engineDef.id, { [key]: value });
			return e$12("div", { className: `dsh-cs-card ${isEnabled ? "" : "disabled"}`.trim() }, e$12("div", { className: "dsh-cs-card-header" }, e$12("div", { className: "dsh-cs-card-identity" }, e$12(OrderBadge, {
				index: orderIndex,
				disabled: !isEnabled
			}), e$12("span", { className: "dsh-cs-card-name" }, engineName), e$12(EngineTypeBadge, { type: engineDef.type })), e$12(Switch, {
				checked: isEnabled,
				onChange: (enabled) => draft.setEnabled(engineDef.id, enabled),
				label: engineName,
				title: isEnabled ? t("badge.enabled") : t("badge.disabled")
			})), e$12("div", { className: "dsh-cs-card-desc" }, engineDesc), e$12("div", { className: "dsh-cs-card-body" }, e$12("div", { className: "dsh-cs-field" }, e$12("label", { className: "dsh-cs-field-label" }, t("detail.timeoutLabel")), e$12("input", {
				type: "number",
				className: "dsh-cs-input",
				placeholder: t("detail.timeoutPlaceholder", { timeout: defaultTimeout }),
				value: engineConfig.timeout || "",
				onChange: (ev) => {
					const val = parseInt(ev.target.value, 10);
					setOption("timeout", isNaN(val) || val <= 0 ? void 0 : val);
				},
				min: 1e3,
				step: 500
			})), engineDef.type === "keyed" ? e$12("div", { className: "dsh-cs-field" }, e$12("label", { className: "dsh-cs-field-label" }, t("detail.keyRefLabel")), e$12("input", {
				type: "text",
				className: "dsh-cs-input",
				value: currentKeyRef,
				disabled: isMarkedForClear,
				placeholder: engineDef.defaultKeyRef || t("detail.keyRefPlaceholder"),
				onChange: (ev) => setOption("keyRef", ev.target.value)
			})) : null, engineDef.type === "keyed" ? e$12("div", { className: "dsh-cs-field full-width" }, e$12("div", { className: "dsh-cs-field-label" }, e$12("span", null, t("detail.apiKeyLabel")), e$12("span", { style: {
				fontSize: "11px",
				display: "flex",
				alignItems: "center"
			} }, e$12("span", { className: `dsh-cs-dot ${isMarkedForClear ? "warning" : engineDef.hasKey ? "ok" : "missing"}` }), isMarkedForClear ? t("detail.keyStatusMarkedClear") : engineDef.hasKey ? engineDef.keySource === "credentials" ? t("detail.keyStatusCredentials") : t("detail.keyStatusEnv") : t("detail.keyStatusMissing"))), e$12("div", { style: {
				display: "flex",
				alignItems: "center",
				gap: "8px"
			} }, e$12("input", {
				type: "password",
				className: "dsh-cs-input",
				disabled: isMarkedForClear,
				placeholder: isMarkedForClear ? t("detail.apiKeyPlaceholderClearing") : engineDef.hasKey ? t("detail.apiKeyPlaceholderConfigured") : t("detail.apiKeyPlaceholderEmpty"),
				value: isMarkedForClear ? "" : apiKeyInput,
				onChange: (ev) => draft.setKeyInput(engineDef.id, ev.target.value, engineDef.defaultKeyRef),
				style: { flex: 1 }
			}), e$12("button", {
				type: "button",
				className: isMarkedForClear ? "dsh-cs-btn undo" : "dsh-cs-btn danger",
				title: isMarkedForClear ? t("detail.undoClearKeyTitle") : t("detail.clearKeyTitle"),
				onClick: () => isMarkedForClear ? draft.undoClearKey(engineDef.id) : draft.clearKey(engineDef.id, engineDef.defaultKeyRef),
				style: { flexShrink: 0 }
			}, e$12(isMarkedForClear ? IconRefreshOutlineRegular : IconTrashOutlineRegular, { size: 14 }), e$12("span", null, isMarkedForClear ? t("detail.undoClearKey") : t("detail.clearKey"))))) : null, engineDef.id === "bing" ? e$12("div", { className: "dsh-cs-field" }, e$12("label", { className: "dsh-cs-field-label" }, t("detail.marketLabel")), e$12("select", {
				className: "dsh-cs-select",
				value: engineConfig.market || "zh-CN",
				onChange: (ev) => setOption("market", ev.target.value)
			}, e$12("option", { value: "zh-CN" }, "zh-CN (简体中文)"), e$12("option", { value: "zh-TW" }, "zh-TW (繁体中文)"), e$12("option", { value: "en-US" }, "en-US (美式英语)"), e$12("option", { value: "en-GB" }, "en-GB (英式英语)"), e$12("option", { value: "ja-JP" }, "ja-JP (日语)"), e$12("option", { value: "ru-RU" }, "ru-RU (俄语)"), e$12("option", { value: "de-DE" }, "de-DE (德语)"), e$12("option", { value: "fr-FR" }, "fr-FR (法语)"))) : null, engineDef.id === "searxng" ? e$12("div", { className: "dsh-cs-field full-width" }, e$12("label", { className: "dsh-cs-field-label" }, t("detail.searxngLabel")), e$12("input", {
				type: "text",
				className: "dsh-cs-input",
				value: Array.isArray(engineConfig.instances) ? engineConfig.instances.join(", ") : "",
				placeholder: "https://searx.be, https://priv.au",
				onChange: (ev) => {
					const arr = ev.target.value.split(",").map((s) => s.trim()).filter(Boolean);
					setOption("instances", arr);
				}
			})) : null));
		}
		//#endregion
		//#region lib/types/client/components/settings/EngineDetailList.js
		const e$11 = react.createElement;
		function EngineDetailList({ entries, draft }) {
			return e$11(react.Fragment, null, entries.map(({ def, orderIndex }) => e$11(EngineDetailCard, {
				key: def.id,
				engineDef: def,
				...orderIndex === void 0 ? {} : { orderIndex },
				draft
			})));
		}
		//#endregion
		//#region lib/types/client/components/SortablePreviewCard.js
		const e$10 = react.createElement;
		function DragHandleIcon() {
			return e$10("svg", {
				width: "14",
				height: "14",
				viewBox: "0 0 16 16",
				fill: "currentColor",
				style: { opacity: .6 }
			}, e$10("circle", {
				cx: "5",
				cy: "3",
				r: "1.5"
			}), e$10("circle", {
				cx: "11",
				cy: "3",
				r: "1.5"
			}), e$10("circle", {
				cx: "5",
				cy: "8",
				r: "1.5"
			}), e$10("circle", {
				cx: "11",
				cy: "8",
				r: "1.5"
			}), e$10("circle", {
				cx: "5",
				cy: "13",
				r: "1.5"
			}), e$10("circle", {
				cx: "11",
				cy: "13",
				r: "1.5"
			}));
		}
		function DropPlaceholderCard({ orderIndex, engineDef }) {
			const { t } = useI18n();
			const engineName = engineDef ? t(`engines.${engineDef.id}.name`) || engineDef.id : "";
			return e$10("div", { className: "dsh-cs-drop-placeholder" }, e$10("div", { style: {
				display: "flex",
				alignItems: "center",
				gap: "10px"
			} }, e$10(OrderBadge, {
				index: orderIndex,
				active: true
			}), e$10("span", { style: {
				fontSize: "13px",
				fontWeight: 600,
				color: "var(--dsw-static-deepseek-450, #2563eb)"
			} }, t("sort.dropHere"))), engineDef ? e$10("div", { style: {
				fontSize: "12px",
				color: "var(--dsw-alias-label-secondary)",
				display: "flex",
				alignItems: "center",
				gap: "8px"
			} }, e$10("span", null, t("sort.placeholderEngine", { name: engineName })), e$10(EngineTypeBadge, { type: engineDef.type })) : null);
		}
		const SortablePreviewCard = react.forwardRef(function SortablePreviewCard({ engineDef, orderIndex, timeout, defaultTimeout, className, style, onPointerDown }, ref) {
			const { t } = useI18n();
			const currentTimeout = timeout && timeout > 0 ? timeout : defaultTimeout;
			const engineName = t(`engines.${engineDef.id}.name`) || engineDef.id;
			return e$10("div", {
				ref,
				className: `dsh-cs-sort-card ${className || ""}`.trim(),
				style,
				onPointerDown
			}, e$10("div", { style: {
				display: "flex",
				alignItems: "center"
			} }, e$10("span", {
				className: "dsh-cs-drag-handle",
				title: t("sort.dragHandleTitle")
			}, e$10(DragHandleIcon)), e$10(OrderBadge, {
				index: orderIndex,
				style: { marginRight: "10px" }
			}), e$10("strong", {
				className: "dsh-cs-card-name",
				style: { marginRight: "10px" }
			}, engineName), e$10(EngineTypeBadge, { type: engineDef.type })), e$10("div", { style: {
				display: "flex",
				alignItems: "center",
				gap: "8px"
			} }, e$10("span", { style: {
				fontSize: "12px",
				color: "var(--dsw-alias-label-secondary)",
				background: "var(--dsw-alias-bg-layer-2)",
				border: "1px solid var(--dsw-alias-border-l2)",
				padding: "2px 8px",
				borderRadius: "4px",
				fontFamily: "monospace"
			} }, `${currentTimeout}ms`)));
		});
		//#endregion
		//#region lib/types/client/components/settings/EngineSortList.js
		const e$9 = react.createElement;
		function EngineSortList({ enabledDefs, timeouts, defaultTimeout, drag }) {
			const { t } = useI18n();
			const { draggedId, dragActive, targetIndex, cardWidth, initialTransform } = drag;
			if (enabledDefs.length === 0) return e$9("div", { style: {
				padding: "40px 20px",
				textAlign: "center",
				color: "var(--dsw-alias-label-tertiary)",
				background: "var(--dsw-alias-bg-layer-1)",
				borderRadius: "12px",
				border: "1px dashed var(--dsw-alias-border-l2)"
			} }, t("header.noEnabledEngines"));
			const draggedDef = enabledDefs.find((def) => def.id === draggedId);
			if (dragActive && draggedDef) {
				const remainingDefs = enabledDefs.filter((def) => def.id !== draggedDef.id);
				const currentTarget = Math.max(0, Math.min(targetIndex ?? 0, remainingDefs.length));
				const elements = [];
				let remainingPtr = 0;
				const totalSlots = remainingDefs.length + 1;
				for (let slot = 0; slot < totalSlots; slot++) if (slot === currentTarget) elements.push(e$9(DropPlaceholderCard, {
					key: "__drop_placeholder__",
					orderIndex: slot + 1,
					engineDef: draggedDef
				}));
				else {
					const def = remainingDefs[remainingPtr];
					if (def) {
						elements.push(e$9(SortablePreviewCard, {
							key: def.id,
							engineDef: def,
							orderIndex: slot + 1,
							timeout: timeouts[def.id],
							defaultTimeout,
							onPointerDown: (ev) => drag.handlePointerDown(ev, def.id, slot)
						}));
						remainingPtr++;
					}
				}
				elements.push(e$9(SortablePreviewCard, {
					key: `__floating_${draggedDef.id}__`,
					ref: drag.floatingRef,
					engineDef: draggedDef,
					orderIndex: currentTarget + 1,
					timeout: timeouts[draggedDef.id],
					defaultTimeout,
					className: "dsh-cs-sort-card-floating",
					style: {
						width: cardWidth > 0 ? `${cardWidth}px` : void 0,
						transform: initialTransform
					}
				}));
				return e$9(react.Fragment, null, elements);
			}
			return e$9(react.Fragment, null, enabledDefs.map((def, idx) => e$9(SortablePreviewCard, {
				key: def.id,
				engineDef: def,
				orderIndex: idx + 1,
				timeout: timeouts[def.id],
				defaultTimeout,
				onPointerDown: (ev) => drag.handlePointerDown(ev, def.id, idx)
			})));
		}
		//#endregion
		//#region lib/types/client/components/settings/useEngineDragDrop.js
		function useEngineDragDrop({ enginesOrder, onReorder }) {
			const [draggedId, setDraggedId] = react.useState(null);
			const [dragActive, setDragActive] = react.useState(false);
			const [targetIndex, setTargetIndex] = react.useState(null);
			const [cardWidth, setCardWidth] = react.useState(0);
			const [initialTransform, setInitialTransform] = react.useState("");
			const containerRef = react.useRef(null);
			const floatingRef = react.useRef(null);
			const latestPointerRef = react.useRef({
				x: 0,
				y: 0
			});
			const pendingRafRef = react.useRef(null);
			const cleanupRef = react.useRef(null);
			const dragRef = react.useRef({
				draggedId,
				dragActive,
				targetIndex,
				enginesOrder,
				onReorder,
				startX: 0,
				startY: 0,
				offsetX: 0,
				offsetY: 0,
				slotMidpoints: []
			});
			dragRef.current = {
				...dragRef.current,
				draggedId,
				dragActive,
				targetIndex,
				enginesOrder,
				onReorder
			};
			react.useLayoutEffect(() => {
				if (dragActive && floatingRef.current) {
					const { offsetX, offsetY } = dragRef.current;
					const currX = latestPointerRef.current.x - offsetX;
					const currY = latestPointerRef.current.y - offsetY;
					floatingRef.current.style.transform = `translate3d(${currX}px, ${currY}px, 0) scale(1.025) rotate(0.4deg)`;
				}
			}, [dragActive]);
			react.useEffect(() => {
				return () => {
					if (pendingRafRef.current !== null) {
						cancelAnimationFrame(pendingRafRef.current);
						pendingRafRef.current = null;
					}
					if (cleanupRef.current) cleanupRef.current();
					document.body.classList.remove("dsh-cs-is-dragging");
				};
			}, []);
			const commitDrop = react.useCallback(() => {
				const { draggedId: curId, targetIndex: curTarget, enginesOrder: curOrder, onReorder: curOnReorder } = dragRef.current;
				if (!curId || curTarget === null || !curOrder) {
					setDraggedId(null);
					setDragActive(false);
					setTargetIndex(null);
					return;
				}
				const remaining = curOrder.filter((id) => id !== curId);
				const clampedIndex = Math.max(0, Math.min(curTarget, remaining.length));
				remaining.splice(clampedIndex, 0, curId);
				if (JSON.stringify(remaining) !== JSON.stringify(curOrder)) curOnReorder(remaining);
				setDraggedId(null);
				setDragActive(false);
				setTargetIndex(null);
			}, []);
			return {
				draggedId,
				dragActive,
				targetIndex,
				cardWidth,
				initialTransform,
				containerRef,
				floatingRef,
				handlePointerDown: react.useCallback((ev, id, initialIdx) => {
					if (ev.button !== 0) return;
					const target = ev.target;
					if (target?.closest("button") || target?.closest("input") || target?.closest("select") || target?.closest("a")) return;
					if (cleanupRef.current) cleanupRef.current();
					if (pendingRafRef.current !== null) {
						cancelAnimationFrame(pendingRafRef.current);
						pendingRafRef.current = null;
					}
					const rect = ev.currentTarget.getBoundingClientRect();
					const offsetX = ev.clientX - rect.left;
					const offsetY = ev.clientY - rect.top;
					const initX = ev.clientX - offsetX;
					const initY = ev.clientY - offsetY;
					const container = containerRef.current;
					let slotMidpoints = [];
					let initialContainerTop = 0;
					let scrollDelta = 0;
					if (container) {
						initialContainerTop = container.getBoundingClientRect().top;
						slotMidpoints = Array.from(container.querySelectorAll(".dsh-cs-sort-card:not(.dsh-cs-sort-card-floating)")).map((c) => {
							const cRect = c.getBoundingClientRect();
							return cRect.top + cRect.height / 2;
						});
					}
					dragRef.current.startX = ev.clientX;
					dragRef.current.startY = ev.clientY;
					dragRef.current.offsetX = offsetX;
					dragRef.current.offsetY = offsetY;
					dragRef.current.draggedId = id;
					dragRef.current.targetIndex = initialIdx;
					dragRef.current.dragActive = false;
					dragRef.current.slotMidpoints = slotMidpoints;
					latestPointerRef.current = {
						x: ev.clientX,
						y: ev.clientY
					};
					setDraggedId(id);
					setTargetIndex(initialIdx);
					setCardWidth(rect.width);
					setInitialTransform(`translate3d(${initX}px, ${initY}px, 0) scale(1.025) rotate(0.4deg)`);
					const calculateNextSlot = (clientY) => {
						const midpoints = dragRef.current.slotMidpoints;
						const N = midpoints.length;
						if (N <= 1) return 0;
						const curTarget = dragRef.current.targetIndex ?? 0;
						const effectiveY = clientY + scrollDelta;
						let nextSlot = N - 1;
						for (let i = 0; i < N - 1; i++) if (effectiveY < midpoints[i < curTarget ? i : i + 1]) {
							nextSlot = i;
							break;
						}
						return nextSlot;
					};
					const updateFrame = () => {
						pendingRafRef.current = null;
						if (!dragRef.current.dragActive) return;
						const { offsetX: offX, offsetY: offY } = dragRef.current;
						const currX = latestPointerRef.current.x - offX;
						const currY = latestPointerRef.current.y - offY;
						if (floatingRef.current) floatingRef.current.style.transform = `translate3d(${currX}px, ${currY}px, 0) scale(1.025) rotate(0.4deg)`;
						const nextSlot = calculateNextSlot(latestPointerRef.current.y);
						if (dragRef.current.targetIndex !== nextSlot) {
							dragRef.current.targetIndex = nextSlot;
							setTargetIndex(nextSlot);
						}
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
							} else return;
						}
						if (pendingRafRef.current === null) pendingRafRef.current = requestAnimationFrame(updateFrame);
					};
					const handleScroll = () => {
						const cont = containerRef.current;
						if (cont) {
							const currentContainerTop = cont.getBoundingClientRect().top;
							scrollDelta = initialContainerTop - currentContainerTop;
						}
						if (dragRef.current.dragActive && pendingRafRef.current === null) pendingRafRef.current = requestAnimationFrame(updateFrame);
					};
					const cleanupEvents = () => {
						window.removeEventListener("pointermove", handlePointerMove);
						window.removeEventListener("pointerup", handlePointerUp);
						window.removeEventListener("pointercancel", handlePointerUp);
						window.removeEventListener("keydown", handleKeyDown);
						window.removeEventListener("scroll", handleScroll, true);
						document.body.classList.remove("dsh-cs-is-dragging");
						cleanupRef.current = null;
					};
					const handlePointerUp = () => {
						if (pendingRafRef.current !== null) {
							cancelAnimationFrame(pendingRafRef.current);
							pendingRafRef.current = null;
						}
						cleanupEvents();
						if (dragRef.current.dragActive) {
							const finalSlot = calculateNextSlot(latestPointerRef.current.y);
							if (dragRef.current.targetIndex !== finalSlot) dragRef.current.targetIndex = finalSlot;
							commitDrop();
						} else {
							setDraggedId(null);
							setDragActive(false);
							setTargetIndex(null);
						}
					};
					const handleKeyDown = (keyEv) => {
						if (keyEv.key === "Escape") {
							if (pendingRafRef.current !== null) {
								cancelAnimationFrame(pendingRafRef.current);
								pendingRafRef.current = null;
							}
							cleanupEvents();
							setDraggedId(null);
							setDragActive(false);
							setTargetIndex(null);
						}
					};
					cleanupRef.current = cleanupEvents;
					window.addEventListener("pointermove", handlePointerMove);
					window.addEventListener("pointerup", handlePointerUp);
					window.addEventListener("pointercancel", handlePointerUp);
					window.addEventListener("keydown", handleKeyDown);
					window.addEventListener("scroll", handleScroll, {
						passive: true,
						capture: true
					});
				}, [commitDrop])
			};
		}
		//#endregion
		//#region lib/types/client/components/common/Modal.js
		const e$8 = react.createElement;
		function Modal({ open, onClose, title, icon, closeTitle, panelClassName, footer, children }) {
			react.useEffect(() => {
				if (!open) return;
				const handleKeyDown = (ev) => {
					if (ev.key === "Escape") onClose();
				};
				window.addEventListener("keydown", handleKeyDown);
				return () => window.removeEventListener("keydown", handleKeyDown);
			}, [open, onClose]);
			if (!open) return null;
			return e$8("div", {
				className: "dsh-cs-modal-overlay",
				onClick: (ev) => {
					if (ev.target === ev.currentTarget) onClose();
				}
			}, e$8("div", {
				className: `dsh-cs-modal-panel ${panelClassName || ""}`.trim(),
				role: "dialog",
				"aria-modal": true,
				"aria-label": title
			}, e$8("div", { className: "dsh-cs-modal-header" }, e$8("div", { className: "dsh-cs-modal-title-row" }, icon || null, e$8("h3", { className: "dsh-cs-modal-title" }, title)), e$8("button", {
				type: "button",
				className: "dsh-cs-modal-close-btn",
				onClick: onClose,
				title: closeTitle
			}, e$8(IconCloseOutlineRegular, { size: 16 }))), children, footer || null));
		}
		//#endregion
		//#region lib/types/client/components/test-modal/EmptyState.js
		const e$7 = react.createElement;
		function EmptyState({ noEnabledEngines, enabledEngineIds, defMap }) {
			const { t } = useI18n();
			if (noEnabledEngines) return e$7("div", { className: "dsh-cs-test-empty-notice warning" }, e$7(IconWarningOutlineRegular, { size: 16 }), e$7("span", null, t("testModal.noEnabledEngines")));
			return e$7("div", { className: "dsh-cs-test-empty-state" }, e$7("p", null, t("testModal.emptyState")), e$7("div", { className: "dsh-cs-test-pills-list" }, enabledEngineIds.map((id, idx) => {
				const name = defMap.get(id) ? t(`engines.${id}.name`) || id : id;
				return e$7("span", {
					key: id,
					className: "dsh-cs-test-engine-pill"
				}, e$7("strong", null, `#${idx + 1}`), ` ${name}`);
			})));
		}
		//#endregion
		//#region lib/types/client/components/test-modal/ResultSourceItem.js
		const e$6 = react.createElement;
		function ResultSourceItem({ src, sIdx, engineId, isExpanded, onToggleExpand }) {
			const { t } = useI18n();
			const sourceKey = `${engineId}-${sIdx}`;
			const [canExpand, setCanExpand] = react.useState(false);
			const bodyRef = react.useRef(null);
			const hasBody = Boolean(src.snippet || src.summary);
			react.useEffect(() => {
				const el = bodyRef.current;
				if (!el) return;
				const checkOverflow = () => {
					if (!isExpanded && bodyRef.current) {
						const overflows = bodyRef.current.scrollHeight > bodyRef.current.clientHeight + 2;
						setCanExpand(overflows);
					}
				};
				checkOverflow();
				if (typeof ResizeObserver !== "undefined") {
					const ro = new ResizeObserver(() => checkOverflow());
					ro.observe(el);
					return () => ro.disconnect();
				}
			}, [
				src.snippet,
				src.summary,
				isExpanded
			]);
			const handleClick = (ev) => {
				if (!canExpand) return;
				if (ev.target?.closest("a")) return;
				const selection = window.getSelection();
				if (selection && selection.toString().trim().length > 0) return;
				onToggleExpand(sourceKey);
			};
			const tooltipTitle = canExpand ? isExpanded ? t("testModal.collapseSnippet") : t("testModal.expandSnippet") : void 0;
			return e$6("div", {
				className: `dsh-cs-test-source-item ${canExpand ? "expandable" : ""} ${isExpanded ? "expanded" : ""}`,
				title: tooltipTitle,
				onClick: handleClick
			}, e$6("div", { className: "dsh-cs-test-source-title-row" }, e$6("a", {
				href: src.url,
				target: "_blank",
				rel: "noopener noreferrer",
				className: "dsh-cs-test-source-title"
			}, src.title || src.url, e$6(IconRightUpOutlineRegular, {
				size: 12,
				className: "dsh-cs-test-external-icon"
			})), src.publishedAt ? e$6("span", { className: "dsh-cs-test-source-date" }, src.publishedAt) : null), e$6("div", { className: "dsh-cs-test-source-url" }, src.url), hasBody ? e$6("div", {
				ref: bodyRef,
				className: "dsh-cs-test-source-body"
			}, src.snippet ? e$6("div", { className: "dsh-cs-test-source-snippet" }, src.snippet) : null, src.summary ? e$6("div", { className: "dsh-cs-test-source-summary" }, src.summary) : null) : null, hasBody && canExpand ? e$6("div", { className: "dsh-cs-test-source-footer" }, e$6("span", { className: "dsh-cs-test-source-hint" }, isExpanded ? `▴ ${t("testModal.collapseSnippet")}` : `▾ ${t("testModal.expandSnippet")}`)) : null);
		}
		//#endregion
		//#region lib/types/client/components/test-modal/StatusBadge.js
		const e$5 = react.createElement;
		function StatusBadge({ status }) {
			const { t } = useI18n();
			if (status.state === "loading") return e$5("span", { className: "dsh-cs-test-badge loading" }, e$5(IconLoadingOutlineRegular, {
				size: 12,
				className: "dsh-cs-spin"
			}), e$5("span", null, t("testModal.statusSearching")));
			if (status.state === "success") {
				const srcCount = status.result?.sources?.length ?? 0;
				if (srcCount > 0) return e$5("span", { className: "dsh-cs-test-badge success" }, e$5(IconCheckOutlineRegular, { size: 12 }), e$5("span", null, t("testModal.statusSuccess", {
					count: srcCount,
					ms: status.durationMs ?? 0
				})));
				return e$5("span", { className: "dsh-cs-test-badge warning" }, e$5(IconWarningOutlineRegular, { size: 12 }), e$5("span", null, t("testModal.statusEmpty", { ms: status.durationMs ?? 0 })));
			}
			if (status.state === "error") return e$5("span", { className: "dsh-cs-test-badge error" }, e$5(IconWarningOutlineRegular, { size: 12 }), e$5("span", null, t("testModal.statusFailed", { ms: status.durationMs ?? 0 })));
			return e$5("span", { className: "dsh-cs-test-badge pending" }, e$5("span", null, t("testModal.statusPending")));
		}
		//#endregion
		//#region lib/types/client/components/test-modal/EngineResultCard.js
		const e$4 = react.createElement;
		function EngineResultCard({ engineId, orderIndex, definition, status, isCollapsed, query, expandedSources, onToggleCollapse, onRetry, onToggleSourceExpand }) {
			const { t } = useI18n();
			const engineName = definition ? t(`engines.${engineId}.name`) || engineId : engineId;
			return e$4("div", { className: "dsh-cs-test-engine-card" }, e$4("div", {
				className: `dsh-cs-test-engine-header ${isCollapsed ? "collapsed" : ""}`,
				onClick: () => onToggleCollapse(engineId)
			}, e$4("div", { className: "dsh-cs-test-engine-identity" }, e$4(OrderBadge, {
				index: orderIndex,
				active: true
			}), e$4("span", { className: "dsh-cs-test-engine-name" }, engineName), definition ? e$4(EngineTypeBadge, { type: definition.type }) : null), e$4("div", { className: "dsh-cs-test-engine-actions" }, e$4(StatusBadge, { status }), e$4("button", {
				type: "button",
				className: "dsh-cs-btn secondary dsh-cs-test-retry-btn",
				disabled: status.state === "loading" || query.trim().length === 0,
				onClick: (ev) => {
					ev.stopPropagation();
					onRetry(engineId);
				},
				title: t("testModal.retry")
			}, e$4(IconRefreshOutlineRegular, { size: 13 }), e$4("span", null, t("testModal.retry"))), e$4("button", {
				type: "button",
				className: "dsh-cs-btn secondary dsh-cs-test-expand-btn",
				onClick: (ev) => {
					ev.stopPropagation();
					onToggleCollapse(engineId);
				},
				title: isCollapsed ? t("testModal.expand") : t("testModal.collapse")
			}, isCollapsed ? e$4(IconChevronDownOutlineRegular, { size: 12 }) : e$4(IconChevronUpOutlineRegular, { size: 12 }), e$4("span", null, isCollapsed ? t("testModal.expand") : t("testModal.collapse"))))), !isCollapsed ? e$4("div", { className: "dsh-cs-test-engine-body" }, status.state === "loading" ? e$4("div", { className: "dsh-cs-test-loading-hint" }, e$4(IconLoadingOutlineRegular, {
				size: 16,
				className: "dsh-cs-spin"
			}), e$4("span", null, `正在检索 ${engineName}...`)) : status.state === "error" ? e$4("div", { className: "dsh-cs-test-error-box" }, status.error || "Request failed") : status.state === "success" ? !status.result?.sources || status.result.sources.length === 0 ? e$4("div", { className: "dsh-cs-test-empty-notice" }, t("testModal.noResults")) : e$4("div", { className: "dsh-cs-test-sources-list" }, status.result.sources.map((src, sIdx) => e$4(ResultSourceItem, {
				key: `${src.url}-${sIdx}`,
				src,
				sIdx,
				engineId,
				isExpanded: Boolean(expandedSources[`${engineId}-${sIdx}`]),
				onToggleExpand: onToggleSourceExpand
			}))) : null) : null);
		}
		//#endregion
		//#region lib/types/client/components/test-modal/SearchBar.js
		const e$3 = react.createElement;
		function SearchBar({ inputRef, query, onQueryChange, onSearch, isSearching, disabled }) {
			const { t } = useI18n();
			return e$3("div", { className: "dsh-cs-test-searchbar" }, e$3("input", {
				ref: inputRef,
				type: "text",
				className: "dsh-cs-input dsh-cs-test-input",
				value: query,
				placeholder: t("testModal.searchPlaceholder"),
				onChange: (ev) => onQueryChange(ev.target.value),
				onKeyDown: (ev) => {
					if (ev.key === "Enter") {
						ev.preventDefault();
						onSearch();
					}
				}
			}), e$3("button", {
				type: "button",
				className: "dsh-cs-btn primary dsh-cs-test-search-btn",
				onClick: onSearch,
				disabled
			}, isSearching ? e$3(IconLoadingOutlineRegular, {
				size: 14,
				className: "dsh-cs-spin"
			}) : e$3(IconSearchOutlineRegular, { size: 14 }), e$3("span", null, isSearching ? t("testModal.searchingBtn") : t("testModal.searchBtn"))));
		}
		//#endregion
		//#region lib/types/client/components/test-modal/useEngineTesting.js
		/**
		* Render one failure.
		*
		* The transport decides what kind of failure it is; the page only supplies the
		* words.
		*/
		function describeFailure(failure, t) {
			switch (failure.kind) {
				case "auth": return t(failure.messageKey);
				case "timeout": return t("test.timeout");
				case "cancelled": return "";
				case "host": return failure.message;
			}
		}
		function useEngineTesting({ enabledEngineIds, engineConfigs, keyInputs, open }) {
			const { t } = useI18n();
			const [query, setQuery] = react.useState("");
			const [isSearching, setIsSearching] = react.useState(false);
			const [engineStates, setEngineStates] = react.useState({});
			const [hasSearched, setHasSearched] = react.useState(false);
			const abortControllerRef = react.useRef(null);
			react.useEffect(() => {
				if (!open && abortControllerRef.current) {
					abortControllerRef.current.abort();
					abortControllerRef.current = null;
				}
			}, [open]);
			const runTestForEngine = react.useCallback(async (engineId, searchQuery, signal) => {
				setEngineStates((prev) => ({
					...prev,
					[engineId]: { state: "loading" }
				}));
				const engineConf = engineConfigs[engineId];
				const tempKey = keyInputs[engineId];
				const outcome = await testEngine({
					engineId,
					query: searchQuery,
					maxResults: 5,
					engineConfig: engineConf,
					tempApiKey: tempKey !== void 0 ? tempKey : void 0
				}, signal);
				if (outcome.ok && outcome.result) {
					setEngineStates((prev) => ({
						...prev,
						[engineId]: {
							state: "success",
							durationMs: outcome.durationMs,
							result: outcome.result
						}
					}));
					return;
				}
				if (outcome.failure?.kind === "cancelled") return;
				setEngineStates((prev) => ({
					...prev,
					[engineId]: {
						state: "error",
						durationMs: outcome.durationMs,
						error: outcome.failure ? describeFailure(outcome.failure, t) : ""
					}
				}));
			}, [
				engineConfigs,
				keyInputs,
				t
			]);
			const handleSearchAll = react.useCallback(async (onSuccessStart) => {
				const trimmed = query.trim();
				if (!trimmed || enabledEngineIds.length === 0 || isSearching) return;
				if (abortControllerRef.current) abortControllerRef.current.abort();
				const ctrl = new AbortController();
				abortControllerRef.current = ctrl;
				setIsSearching(true);
				setHasSearched(true);
				if (onSuccessStart) onSuccessStart();
				const initialStatus = {};
				for (const id of enabledEngineIds) initialStatus[id] = { state: "loading" };
				setEngineStates(initialStatus);
				try {
					await Promise.allSettled(enabledEngineIds.map((id) => runTestForEngine(id, trimmed, ctrl.signal)));
				} finally {
					setIsSearching(false);
				}
			}, [
				query,
				enabledEngineIds,
				isSearching,
				runTestForEngine
			]);
			const handleRetrySingle = react.useCallback((engineId, onBeforeRetry) => {
				const trimmed = query.trim();
				if (!trimmed) return;
				if (onBeforeRetry) onBeforeRetry();
				runTestForEngine(engineId, trimmed);
			}, [query, runTestForEngine]);
			return {
				query,
				setQuery,
				isSearching,
				hasSearched,
				engineStates,
				summary: react.useMemo(() => {
					const total = enabledEngineIds.length;
					let success = 0;
					let failed = 0;
					for (const id of enabledEngineIds) {
						const st = engineStates[id];
						if (st?.state === "success") success++;
						if (st?.state === "error") failed++;
					}
					return {
						total,
						success,
						failed
					};
				}, [enabledEngineIds, engineStates]),
				runTestForEngine,
				handleSearchAll,
				handleRetrySingle
			};
		}
		//#endregion
		//#region lib/types/client/components/test-modal/SearchModal.js
		const e$2 = react.createElement;
		function SearchModal({ open, onClose, enabledEngineIds, definitions, engineConfigs, keyInputs }) {
			const { t } = useI18n();
			const inputRef = react.useRef(null);
			const [collapsedMap, setCollapsedMap] = react.useState({});
			const [expandedSources, setExpandedSources] = react.useState({});
			const { query, setQuery, isSearching, hasSearched, engineStates, summary, handleSearchAll, handleRetrySingle } = useEngineTesting({
				enabledEngineIds,
				engineConfigs,
				keyInputs,
				open
			});
			react.useEffect(() => {
				if (open) setTimeout(() => {
					inputRef.current?.focus();
				}, 50);
			}, [open]);
			const toggleSourceExpand = react.useCallback((key) => {
				setExpandedSources((prev) => ({
					...prev,
					[key]: !prev[key]
				}));
			}, []);
			const toggleCollapse = react.useCallback((id) => {
				setCollapsedMap((prev) => ({
					...prev,
					[id]: !prev[id]
				}));
			}, []);
			const handleExpandAll = react.useCallback(() => {
				setCollapsedMap({});
			}, []);
			const handleCollapseAll = react.useCallback(() => {
				const next = {};
				for (const id of enabledEngineIds) next[id] = true;
				setCollapsedMap(next);
			}, [enabledEngineIds]);
			const onSearch = react.useCallback(() => {
				handleSearchAll(() => {
					setCollapsedMap({});
					setExpandedSources({});
				});
			}, [handleSearchAll]);
			const onRetry = react.useCallback((id) => {
				handleRetrySingle(id, () => {
					setCollapsedMap((prev) => ({
						...prev,
						[id]: false
					}));
				});
			}, [handleRetrySingle]);
			const defMap = react.useMemo(() => {
				const map = /* @__PURE__ */ new Map();
				for (const def of definitions) map.set(def.id, def);
				return map;
			}, [definitions]);
			const modalFooter = e$2("div", { className: "dsh-cs-modal-footer" }, e$2("div", { className: "dsh-cs-modal-footer-left" }, hasSearched && summary.total > 0 ? e$2("span", { className: "dsh-cs-test-summary" }, t("testModal.summary", {
				total: summary.total,
				success: summary.success,
				failed: summary.failed
			})) : null), e$2("div", { className: "dsh-cs-modal-footer-right" }, e$2("button", {
				type: "button",
				className: "dsh-cs-btn secondary",
				onClick: onClose
			}, t("testModal.close"))));
			return e$2(Modal, {
				open,
				onClose,
				title: t("testModal.title"),
				icon: e$2(IconSearchOutlineRegular, { size: 18 }),
				closeTitle: t("testModal.close"),
				footer: modalFooter
			}, e$2(SearchBar, {
				inputRef,
				query,
				onQueryChange: setQuery,
				onSearch,
				isSearching,
				disabled: isSearching || query.trim().length === 0 || enabledEngineIds.length === 0
			}), hasSearched && enabledEngineIds.length > 0 ? e$2("div", { className: "dsh-cs-test-toolbar" }, e$2("span", { className: "dsh-cs-test-toolbar-count" }, t("footer.enabledCountRatio", {
				enabled: enabledEngineIds.length,
				total: enabledEngineIds.length
			})), e$2("div", { className: "dsh-cs-test-toolbar-actions" }, e$2("button", {
				type: "button",
				className: "dsh-cs-test-text-btn",
				onClick: handleExpandAll
			}, t("testModal.expandAll")), e$2("button", {
				type: "button",
				className: "dsh-cs-test-text-btn",
				onClick: handleCollapseAll
			}, t("testModal.collapseAll")))) : null, e$2("div", { className: "dsh-cs-test-results-container" }, enabledEngineIds.length === 0 || !hasSearched ? e$2(EmptyState, {
				noEnabledEngines: enabledEngineIds.length === 0,
				enabledEngineIds,
				defMap
			}) : enabledEngineIds.map((id, idx) => e$2(EngineResultCard, {
				key: id,
				engineId: id,
				orderIndex: idx + 1,
				definition: defMap.get(id),
				status: engineStates[id] || { state: "idle" },
				isCollapsed: Boolean(collapsedMap[id]),
				query,
				expandedSources,
				onToggleCollapse: toggleCollapse,
				onRetry,
				onToggleSourceExpand: toggleSourceExpand
			}))));
		}
		//#endregion
		//#region lib/types/client/components/SettingsView.js
		const e$1 = react.createElement;
		/**
		* The settings page.
		*
		* Layout and ordering only. Editable state and every mutation live in
		* {@link useConfigDraft}; cards read the draft themselves instead of receiving
		* a dozen forwarded closures.
		*/
		function SettingsView() {
			const { t } = useI18n();
			const draft = useConfigDraft(t);
			const [isSortMode, setIsSortMode] = react.useState(false);
			const [isTestModalOpen, setIsTestModalOpen] = react.useState(false);
			const config = draft.draft;
			const drag = useEngineDragDrop({
				enginesOrder: config?.enginesOrder ?? [],
				onReorder: draft.reorder
			});
			if (draft.loading) return e$1("div", {
				className: "dsh-cs-container",
				style: {
					padding: "60px 20px",
					display: "flex",
					flexDirection: "column",
					alignItems: "center",
					justifyContent: "center",
					gap: "10px",
					color: "var(--dsw-alias-label-secondary)"
				}
			}, e$1(IconLoadingOutlineRegular, {
				size: 24,
				className: "dsh-cs-spin"
			}), e$1("span", null, t("header.loading")));
			if (!config) return e$1("div", {
				className: "dsh-cs-container",
				style: {
					padding: "40px 20px",
					textAlign: "center",
					color: "var(--dsw-alias-state-error-primary, #ef4444)",
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					gap: "8px"
				}
			}, e$1(IconWarningOutlineRegular, { size: 18 }), e$1("span", null, draft.error || t("header.loadFailed")));
			const byId = /* @__PURE__ */ new Map();
			for (const def of draft.definitions) byId.set(def.id, def);
			const enabledDefs = config.enginesOrder.map((id) => byId.get(id)).filter((def) => def !== void 0);
			const entries = enabledDefs.map((def, idx) => ({
				def,
				orderIndex: idx + 1
			}));
			for (const def of draft.definitions) if (!config.enginesOrder.includes(def.id)) entries.push({ def });
			const timeouts = {};
			for (const [id, engineConfig] of Object.entries(config.engineConfigs)) timeouts[id] = engineConfig?.timeout;
			return e$1("div", { className: "dsh-cs-container" }, e$1(HeaderBar, {
				isSortMode,
				onToggleSortMode: () => setIsSortMode(!isSortMode),
				defaultTimeout: config.defaultTimeout,
				onChangeDefaultTimeout: draft.setDefaultTimeout
			}), e$1("div", {
				ref: drag.containerRef,
				className: "dsh-cs-list"
			}, isSortMode ? e$1(EngineSortList, {
				enabledDefs,
				timeouts,
				defaultTimeout: config.defaultTimeout,
				drag
			}) : e$1(EngineDetailList, {
				entries,
				draft
			})), e$1(FooterBar, {
				onSave: () => {
					draft.save();
				},
				saving: draft.saving,
				onOpenTestSearch: () => setIsTestModalOpen(true),
				notice: draft.notice,
				enabledCount: config.enginesOrder.length,
				totalCount: draft.definitions.length
			}), isTestModalOpen ? e$1(SearchModal, {
				open: isTestModalOpen,
				onClose: () => setIsTestModalOpen(false),
				enabledEngineIds: config.enginesOrder,
				definitions: draft.definitions,
				engineConfigs: config.engineConfigs,
				keyInputs: draft.keyInputs
			}) : null);
		}
		//#endregion
		//#region lib/types/client/locales/en.js
		/**
		* English copy for the custom web-search settings page.
		*
		* Flat dictionary: the key is the whole dotted path, which is exactly what the
		* locale namespace `cust-search` declares. `en` is the single source of truth
		* for the key union; `zh` must cover every key.
		*/
		const en = {
			"header.sortModeActive": "Sort Mode",
			"header.detailMode": "Detail Configuration Mode",
			"header.defaultTimeout": "Global Default Timeout:",
			"header.saving": "Saving...",
			"header.save": "Save Config",
			"header.saveSuccess": "Configuration saved and active",
			"header.unsavedChanges": "Configuration modified. Save config to apply.",
			"header.unsavedWithClearedOnly": "Marked to clear credentials for {names}. Save config to apply.",
			"header.unsavedWithClearedAndOther": "Configuration modified (marked to clear credentials for {names}). Save config to apply.",
			"header.saveFailed": "Save failed:",
			"header.loadFailed": "Failed to load config:",
			"error.unauthorized": "Browser session is not authenticated or has expired. Reopen the token link printed by `dsh web`.",
			"error.forbidden": "Request rejected by the DSH Host/Origin check. When reaching this deployment by a non-loopback address, add it to client-connection `trustedHosts`.",
			"header.loading": "Loading search plugin configuration...",
			"header.noEnabledEngines": "No search engines enabled. Please switch to Detail Mode to enable engines.",
			"badge.bridge": "Official Bridge",
			"badge.keyed": "Key Required",
			"badge.free": "Free (No Key)",
			"badge.disabled": "Disabled",
			"badge.enabled": "Enabled",
			"badge.clickToEnable": "Not Enabled",
			"detail.timeoutLabel": "Custom Timeout (ms)",
			"detail.timeoutPlaceholder": "Inherit Global ({timeout}ms)",
			"detail.keyRefLabel": "Credential Name (KeyRef)",
			"detail.apiKeyLabel": "API Key Configuration",
			"detail.apiKeyPlaceholderConfigured": "Configured (Type new key to override)",
			"detail.apiKeyPlaceholderEmpty": "Enter API Key",
			"detail.clearKey": "Clear Key",
			"detail.clearKeyTitle": "Remove this KeyRef from credentials store",
			"detail.undoClearKey": "Undo Clear",
			"detail.undoClearKeyTitle": "Cancel clear mark and restore credential configuration",
			"detail.keyStatusMarkedClear": "Marked to Clear",
			"detail.apiKeyPlaceholderClearing": "Marked to clear credential (applies on save)",
			"detail.clearKeyMarked": "Marked to clear credential for {name}. Save config to apply.",
			"detail.keyStatusCredentials": "Credentials Configured",
			"detail.keyStatusEnv": "Environment Var",
			"detail.keyStatusMissing": "Not configured",
			"detail.marketLabel": "Search Market",
			"detail.searxngLabel": "Custom SearXNG instances (comma separated, empty for public defaults)",
			"sort.dragHandleTitle": "Drag to reorder engine priority",
			"sort.dropHere": "Drop here",
			"sort.placeholderEngine": "Moving: {name}",
			"footer.save": "Save Config",
			"footer.saving": "Saving...",
			"footer.testSearch": "Test Search",
			"footer.enabledCount": "{count} search engine(s) enabled",
			"footer.enabledCountRatio": "Enabled {enabled} / {total}",
			"testModal.title": "Test Search",
			"testModal.searchPlaceholder": "Enter search keywords...",
			"testModal.searchBtn": "Search",
			"testModal.searchingBtn": "Searching...",
			"testModal.noEnabledEngines": "No search engines enabled. Please enable at least one engine before testing.",
			"testModal.emptyState": "Enter keywords and click \"Search\" to test all enabled search engines",
			"testModal.statusPending": "Pending",
			"testModal.statusSearching": "Searching...",
			"testModal.statusSuccess": "Success ({count} results, {ms}ms)",
			"testModal.statusEmpty": "Success (0 results, {ms}ms)",
			"testModal.statusFailed": "Failed ({ms}ms)",
			"testModal.retry": "Retry",
			"testModal.expand": "Expand",
			"testModal.collapse": "Collapse",
			"testModal.expandAll": "Expand All",
			"testModal.collapseAll": "Collapse All",
			"testModal.expandSnippet": "Click blank area to expand full snippet",
			"testModal.collapseSnippet": "Click blank area to collapse snippet",
			"testModal.close": "Close",
			"testModal.noResults": "No search results found.",
			"testModal.summary": "Tested {total} engines: {success} succeeded, {failed} failed",
			"engines.deepseek.name": "DeepSeek Official",
			"engines.deepseek.description": "Bridge to the official DeepSeek search providers, preferring the direct Search API and falling back to Messages web_search. Configure the key and endpoint in the official Web search and fetch settings.",
			"engines.bing.name": "Bing Search",
			"engines.bing.description": "Microsoft Bing web search with locale and market support",
			"engines.ddg.name": "DuckDuckGo",
			"engines.ddg.description": "Privacy search with automatic HTML/Lite fallback",
			"engines.searxng.name": "SearXNG",
			"engines.searxng.description": "Meta-search engine aggregating multiple public instances",
			"engines.tavily.name": "Tavily Search",
			"engines.tavily.description": "AI search optimized for LLMs with custom KeyRef or keyless access",
			"engines.anysearch.name": "AnySearch",
			"engines.anysearch.description": "Keyless structured AI search endpoint",
			"engines.exa.name": "Exa Search",
			"engines.exa.description": "Neural semantic search with custom KeyRef or public MCP access",
			"engines.keenable.name": "Keenable Search",
			"engines.keenable.description": "Realtime web retrieval with custom KeyRef, falling back to keyless MCP quota",
			"engines.firecrawl.name": "Firecrawl Search",
			"engines.firecrawl.description": "AI-oriented web search and scraping with custom KeyRef or keyless quota",
			"engines.parallel.name": "Parallel Search",
			"engines.parallel.description": "Parallel.ai natural-language objective search with custom KeyRef, falling back to free MCP without a key",
			"engines.perplexity.name": "Perplexity Search",
			"engines.perplexity.description": "Perplexity Sonar retrieval returning a cited generated answer; requires an API Key",
			"test.timeout": "Request timed out"
		};
		//#endregion
		//#region lib/types/client/locales/zh.js
		/**
		* Simplified Chinese copy. Typed against {@link CustSearchLocaleKey}, so a key
		* missing from (or added only to) this dictionary is a compile error.
		*/
		const zh = {
			"header.sortModeActive": "排序模式",
			"header.detailMode": "详细配置模式",
			"header.defaultTimeout": "全局默认超时:",
			"header.saving": "保存中...",
			"header.save": "保存配置",
			"header.saveSuccess": "配置已保存并生效",
			"header.unsavedChanges": "配置已修改，保存配置后生效",
			"header.unsavedWithClearedOnly": "已标记清空 {names} 的凭据，保存配置后生效",
			"header.unsavedWithClearedAndOther": "配置已修改（已标记清空 {names} 的凭据），保存配置后生效",
			"header.saveFailed": "保存失败:",
			"header.loadFailed": "加载失败:",
			"error.unauthorized": "浏览器会话未认证或已过期，请重新打开 `dsh web` 启动时打印的带 token 链接。",
			"error.forbidden": "请求被 DSH 的 Host/Origin 校验拒绝。若通过非本机地址访问，请将该地址加入 client-connection 的 `trustedHosts`。",
			"header.loading": "正在加载搜索插件配置...",
			"header.noEnabledEngines": "当前未启用任何搜索引擎，请切换至详细配置模式开启引擎。",
			"badge.bridge": "官方直连",
			"badge.keyed": "需凭据",
			"badge.free": "免费免Key",
			"badge.disabled": "已禁用",
			"badge.enabled": "已启用",
			"badge.clickToEnable": "未启用",
			"detail.timeoutLabel": "单引擎超时时间 (毫秒)",
			"detail.timeoutPlaceholder": "跟随全局 ({timeout}ms)",
			"detail.keyRefLabel": "凭据引用名 (KeyRef)",
			"detail.apiKeyLabel": "API Key 配置",
			"detail.apiKeyPlaceholderConfigured": "已配置凭据 (输入新密钥以覆盖)",
			"detail.apiKeyPlaceholderEmpty": "输入 API Key",
			"detail.clearKey": "清空凭据",
			"detail.clearKeyTitle": "从凭据中心移除该 KeyRef 的值",
			"detail.undoClearKey": "撤销清空",
			"detail.undoClearKeyTitle": "取消清空标记，恢复凭据配置",
			"detail.keyStatusMarkedClear": "已标记清空",
			"detail.apiKeyPlaceholderClearing": "已标记清空凭据 (保存配置后生效)",
			"detail.clearKeyMarked": "已标记清空 {name} 的凭据，保存配置后生效",
			"detail.keyStatusCredentials": "已设置凭据",
			"detail.keyStatusEnv": "环境变量生效",
			"detail.keyStatusMissing": "未配置凭据",
			"detail.marketLabel": "检索语言市场 (Market)",
			"detail.searxngLabel": "自定义实例列表 (逗号分隔，留空使用公共节点)",
			"sort.dragHandleTitle": "按住拖动调整引擎调用优先级",
			"sort.dropHere": "放置于此位置",
			"sort.placeholderEngine": "移动: {name}",
			"footer.save": "保存配置",
			"footer.saving": "保存中...",
			"footer.testSearch": "测试搜索",
			"footer.enabledCount": "已启用 {count} 个搜索引擎",
			"footer.enabledCountRatio": "已启用 {enabled} / {total}",
			"testModal.title": "测试搜索",
			"testModal.searchPlaceholder": "输入搜索关键词...",
			"testModal.searchBtn": "搜索",
			"testModal.searchingBtn": "检索中...",
			"testModal.noEnabledEngines": "当前未启用任何搜索引擎，请在配置中开启至少一个引擎后再测试。",
			"testModal.emptyState": "输入关键词并点击「搜索」，将测试已启用的搜索引擎",
			"testModal.statusPending": "待测试",
			"testModal.statusSearching": "检索中...",
			"testModal.statusSuccess": "成功 ({count} 条结果，耗时 {ms}ms)",
			"testModal.statusEmpty": "成功 (未返回结果，耗时 {ms}ms)",
			"testModal.statusFailed": "失败 (耗时 {ms}ms)",
			"testModal.retry": "重试",
			"testModal.expand": "展开",
			"testModal.collapse": "收起",
			"testModal.expandAll": "全部展开",
			"testModal.collapseAll": "全部收起",
			"testModal.expandSnippet": "点击空白处展开完整摘要",
			"testModal.collapseSnippet": "点击空白处收起摘要",
			"testModal.close": "关闭",
			"testModal.noResults": "未检索到匹配的网页结果。",
			"testModal.summary": "共测试 {total} 个引擎：{success} 个成功，{failed} 个失败",
			"engines.deepseek.name": "DeepSeek Official",
			"engines.deepseek.description": "桥接官方 DeepSeek 搜索提供方：优先使用直连 Search API，回退到 Messages web_search。API Key 与端点请在官方「网页搜索与获取」设置卡片中配置。",
			"engines.bing.name": "Bing Search",
			"engines.bing.description": "微软必应网页搜索，支持多语言与地区本地化检索",
			"engines.ddg.name": "DuckDuckGo",
			"engines.ddg.description": "DuckDuckGo 隐私网页搜索，HTML/Lite 双模自动重试",
			"engines.searxng.name": "SearXNG",
			"engines.searxng.description": "SearXNG 元搜索引擎，自动轮换公共与自建实例聚合检索",
			"engines.tavily.name": "Tavily Search",
			"engines.tavily.description": "针对大语言模型优化的 AI 搜索，支持自定义 KeyRef 或免 Key 匿名额度",
			"engines.anysearch.name": "AnySearch",
			"engines.anysearch.description": "免费免 Key 的 AI 结构化搜索端点",
			"engines.exa.name": "Exa Search",
			"engines.exa.description": "神经网络 AI 语义搜索，支持自定义 KeyRef 或公共 MCP 免 Key 访问",
			"engines.keenable.name": "Keenable Search",
			"engines.keenable.description": "实时网页检索，支持自定义 KeyRef；未配置凭据时自动使用免 Key MCP 匿名额度",
			"engines.firecrawl.name": "Firecrawl Search",
			"engines.firecrawl.description": "面向 AI 的网页抓取与检索，支持自定义 KeyRef 或免 Key 匿名额度",
			"engines.parallel.name": "Parallel Search",
			"engines.parallel.description": "Parallel.ai 自然语言目标检索，支持自定义 KeyRef；未配置凭据时自动使用免费 MCP 匿名额度",
			"engines.perplexity.name": "Perplexity Search",
			"engines.perplexity.description": "Perplexity Sonar 在线检索并返回带引用的生成式答案，需配置 API Key",
			"test.timeout": "请求超时"
		};
		//#endregion
		//#region lib/types/client/styles.js
		const CSS = [
			`
/* ====================================================
   Base Container & Global Layout
   ==================================================== */

/* The host section holding the page becomes the flex column the page fills.
   The page is content-sized on purpose: the Plugins page around it owns the
   scroll, so a bundle card grows with its content instead of trapping a second
   scroll region inside the page. */
:has(> .dsh-cs-container) {
  box-sizing: border-box;
  display: flex !important;
  flex-direction: column !important;
  min-height: 0 !important;
  min-width: 0 !important;
  padding: 0 !important;
}

.dsh-cs-container {
  box-sizing: border-box;
  color: var(--dsw-alias-label-primary);
  display: flex;
  flex-direction: column;
  width: 100%;
  min-height: 0;
}
.dsh-cs-container * {
  box-sizing: border-box;
}

/* The card stack. Deliberately flex: 0 0 auto (not a zero flex-basis): an
   auto-height host would collapse a 1 1 0% row to nothing. */
.dsh-cs-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 0 0 auto;
  min-height: 0;
  padding: 0 24px 16px 24px;
}

/* Standard Buttons */
.dsh-cs-btn {
  align-items: center;
  border-radius: 6px;
  box-sizing: border-box;
  cursor: pointer;
  display: inline-flex;
  font: inherit;
  font-size: 13px;
  font-weight: 500;
  gap: 6px;
  justify-content: center;
  line-height: 1;
  transition: background-color 0.15s, border-color 0.15s, opacity 0.15s;
  vertical-align: middle;
  border: 1px solid transparent;
}
.dsh-cs-btn.primary {
  background: var(--dsw-static-deepseek-450, #2563eb);
  border-color: var(--dsw-static-deepseek-450, #2563eb);
  color: #ffffff;
  height: 32px;
  padding: 0 16px;
}
.dsh-cs-btn.primary:hover:not(:disabled) {
  opacity: 0.9;
}
.dsh-cs-btn.secondary {
  background: var(--dsw-alias-bg-layer-2);
  border-color: var(--dsw-alias-border-l2);
  color: var(--dsw-alias-label-primary);
  height: 32px;
  padding: 0 12px;
}
.dsh-cs-btn.secondary:hover:not(:disabled) {
  background: var(--dsw-alias-bg-layer-3, var(--dsw-alias-bg-layer-1));
}
.dsh-cs-btn.danger {
  background: rgba(239, 68, 68, 0.1);
  border: 1px solid rgba(239, 68, 68, 0.25);
  color: #ef4444;
  height: 34px;
  padding: 0 12px;
  font-size: 13px;
  white-space: nowrap;
}
.dsh-cs-btn.danger:hover:not(:disabled) {
  background: rgba(239, 68, 68, 0.2);
  border-color: rgba(239, 68, 68, 0.4);
}
.dsh-cs-btn.undo {
  background: rgba(245, 158, 11, 0.12);
  border: 1px solid rgba(245, 158, 11, 0.35);
  color: #f59e0b;
  height: 34px;
  padding: 0 12px;
  font-size: 13px;
  white-space: nowrap;
}
.dsh-cs-btn.undo:hover:not(:disabled) {
  background: rgba(245, 158, 11, 0.22);
  border-color: rgba(245, 158, 11, 0.5);
}
.dsh-cs-btn:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}

/* Status dots */
.dsh-cs-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  display: inline-block;
  margin-right: 5px;
}
.dsh-cs-dot.ok {
  background: #10b981;
}
.dsh-cs-dot.warning {
  background: #f59e0b;
}
.dsh-cs-dot.missing {
  background: #ef4444;
}

/* Spin Animation */
@keyframes dsh-cs-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
.dsh-cs-spin {
  animation: dsh-cs-spin 1s linear infinite;
}
`,
			`
/* ====================================================
   Common UI Primitives (Switch, Badges)
   ==================================================== */

/* Switch component (Dark Mode Adapted) */
.dsh-cs-switch {
  width: 36px;
  height: 20px;
  border-radius: 9999px;
  background: var(--dsw-alias-bg-layer-3, rgba(255, 255, 255, 0.15));
  border: 1px solid var(--dsw-alias-border-l2, rgba(255, 255, 255, 0.15));
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  padding: 1px;
  position: relative;
  transition: background-color 0.2s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  flex-shrink: 0;
  outline: none;
}
.dsh-cs-switch.active {
  background: var(--dsw-static-deepseek-450, #2563eb);
  border-color: var(--dsw-static-deepseek-450, #2563eb);
}
.dsh-cs-switch-thumb {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);
  transform: translateX(0);
  transition: transform 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  display: block;
}
.dsh-cs-switch.active .dsh-cs-switch-thumb {
  transform: translateX(16px);
}

/* Order Badges (Code pill style) */
.dsh-cs-order-badge {
  font-size: 12px;
  font-weight: 600;
  font-family: var(--ds-font-family-code, ui-monospace, SFMono-Regular, Menlo, monospace);
  background: var(--dsw-alias-bg-layer-3, rgba(255, 255, 255, 0.08));
  border: 1px solid var(--dsw-alias-border-l2, rgba(255, 255, 255, 0.15));
  color: var(--dsw-alias-label-primary, #e2e8f0);
  border-radius: 6px;
  padding: 2px 7px;
  line-height: 1.2;
}
.dsh-cs-order-badge.disabled {
  opacity: 0.45;
  border-style: dashed;
  color: var(--dsw-alias-label-tertiary, #81858c);
}
.dsh-cs-order-badge.active {
  background: rgba(37, 99, 235, 0.15);
  border-color: var(--dsw-static-deepseek-450, #2563eb);
  color: var(--dsw-static-deepseek-450, #2563eb);
}

/* Engine Type Badges */
.dsh-cs-badge {
  border-radius: 4px;
  font-size: 11px;
  font-weight: 600;
  line-height: 14px;
  padding: 2px 6px;
  border: 0.5px solid transparent;
}
.dsh-cs-badge.bridge {
  background: rgba(88, 166, 255, 0.12);
  border-color: rgba(88, 166, 255, 0.25);
  color: #58a6ff;
}
.dsh-cs-badge.keyed {
  background: rgba(245, 158, 11, 0.12);
  border-color: rgba(245, 158, 11, 0.25);
  color: #f59e0b;
}
.dsh-cs-badge.free {
  background: rgba(16, 185, 129, 0.12);
  border-color: rgba(16, 185, 129, 0.25);
  color: #10b981;
}
`,
			`
/* ====================================================
   Header Toolbar & Controls (HeaderBar)
   ==================================================== */

.dsh-cs-header {
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 12px;
  padding: 12px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin: 0 24px 12px 24px;
  flex-shrink: 0;
}
.dsh-cs-header-main {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  width: 100%;
}
.dsh-cs-header-left {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}
.dsh-cs-header-right {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}
.dsh-cs-header-notice {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  line-height: 18px;
  padding-top: 8px;
  border-top: 1px solid var(--dsw-alias-border-l2);
  width: 100%;
}
.dsh-cs-header-notice.warning {
  color: #f59e0b;
}
.dsh-cs-header-notice.success {
  color: #10b981;
}
.dsh-cs-header-notice.error {
  color: #ef4444;
}

/* Mode Switch & Controls */
.dsh-cs-mode-toggle {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  user-select: none;
  font-size: 13px;
  font-weight: 500;
  color: var(--dsw-alias-label-primary);
}
.dsh-cs-timeout-group {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--dsw-alias-label-secondary);
}
`,
			`
/* ====================================================
   Engine Detail Card & Form Controls (EngineDetailCard)
   ==================================================== */

.dsh-cs-card {
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 12px;
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition: border-color 0.15s, box-shadow 0.15s, background-color 0.15s;
}
.dsh-cs-card:hover {
  border-color: var(--dsw-alias-border-l2);
}
.dsh-cs-card.disabled {
  background: var(--dsw-alias-bg-layer-2);
  border-style: dashed;
  opacity: 0.75;
}
.dsh-cs-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.dsh-cs-card-identity {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}
.dsh-cs-card-name {
  color: var(--dsw-alias-label-primary);
  font-size: 15px;
  font-weight: 600;
  line-height: 20px;
}
.dsh-cs-card-desc {
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  line-height: 18px;
  margin: 0;
}

/* Card Body Fields */
.dsh-cs-card-body {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 14px;
  padding-top: 12px;
  border-top: 1px solid var(--dsw-alias-border-l2);
}
.dsh-cs-field {
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.dsh-cs-field.full-width {
  grid-column: 1 / -1;
}
.dsh-cs-field-label {
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.dsh-cs-input {
  background: var(--dsw-alias-bg-layer-2);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 6px;
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 13px;
  height: 34px;
  padding: 0 10px;
  transition: border-color 0.15s, box-shadow 0.15s;
  outline: none;
  width: 100%;
}
.dsh-cs-input:focus {
  border-color: var(--dsw-static-deepseek-450, #2563eb);
  box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.2);
}
.dsh-cs-input:disabled {
  opacity: 0.55;
  cursor: not-allowed;
  background: var(--dsw-alias-bg-layer-1);
  border-style: dashed;
}
.dsh-cs-select {
  background: var(--dsw-alias-bg-layer-2);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 6px;
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 13px;
  height: 34px;
  padding: 0 10px;
  transition: border-color 0.15s;
  outline: none;
  width: 100%;
  color-scheme: light dark;
}
.dsh-cs-select:focus {
  border-color: var(--dsw-static-deepseek-450, #2563eb);
}
`,
			`
/* ====================================================
   Sort Mode & Drag-and-Drop (SortablePreviewCard)
   ==================================================== */

.dsh-cs-sort-card {
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 10px;
  padding: 12px 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: grab;
  user-select: none;
  touch-action: none;
  opacity: 1 !important;
  transition: border-color 0.15s, transform 0.15s, background-color 0.15s, box-shadow 0.15s;
}
.dsh-cs-sort-card:hover {
  background: var(--dsw-alias-bg-layer-2);
  border-color: var(--dsw-alias-border-l2);
}
.dsh-cs-sort-card:active {
  cursor: grabbing;
}
.dsh-cs-sort-card.dsh-cs-sort-card-floating {
  position: fixed !important;
  left: 0 !important;
  top: 0 !important;
  margin: 0 !important;
  opacity: 0.9 !important;
  pointer-events: none !important;
  z-index: 9999 !important;
  box-shadow: 0 16px 36px rgba(0, 0, 0, 0.45), 0 4px 12px rgba(0, 0, 0, 0.2) !important;
  border-color: var(--dsw-static-deepseek-450, #2563eb) !important;
  background: var(--dsw-alias-bg-layer-2) !important;
  cursor: grabbing !important;
  will-change: transform;
  transition: box-shadow 0.15s ease, opacity 0.15s ease !important;
  box-sizing: border-box !important;
}

body.dsh-cs-is-dragging,
body.dsh-cs-is-dragging * {
  cursor: grabbing !important;
  user-select: none !important;
}

/* Drop Placeholder Slot (Target Location) */
.dsh-cs-drop-placeholder {
  box-sizing: border-box;
  height: 52px;
  border-radius: 10px;
  border: 2px dashed var(--dsw-static-deepseek-450, #2563eb);
  background: rgba(37, 99, 235, 0.08);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 18px;
  user-select: none;
  animation: dsh-cs-placeholder-pulse 1.6s ease-in-out infinite alternate, dsh-cs-placeholder-pop 0.18s cubic-bezier(0.2, 0, 0, 1);
  transition: border-color 0.15s, background-color 0.15s;
}

@keyframes dsh-cs-placeholder-pop {
  from {
    opacity: 0.3;
    transform: scale(0.98);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes dsh-cs-placeholder-pulse {
  from {
    background: rgba(37, 99, 235, 0.05);
    border-color: rgba(37, 99, 235, 0.45);
  }
  to {
    background: rgba(37, 99, 235, 0.13);
    border-color: var(--dsw-static-deepseek-450, #2563eb);
  }
}

.dsh-cs-drag-handle {
  display: inline-flex;
  align-items: center;
  color: var(--dsw-alias-label-tertiary);
  margin-right: 12px;
  cursor: grab;
}
`,
			`
/* ====================================================
   Bottom Toolbar & Action Controls (FooterBar)
   ==================================================== */

/* Floating action bar: rounded, inset from the page edges, and pinned to the
   bottom of the scrolling page so Save/Test stay reachable while the engine
   list scrolls under it. It wears the product's menu material — a translucent
   fill over the theme's backdrop blur — so content passing underneath reads as
   frosted glass instead of being hidden. Stays in flow, so it settles into its
   own row once the list is scrolled to its end. */
.dsh-cs-footer {
  align-items: center;
  /* Opaque fallback first; the theme's translucent menu fill wins when defined. */
  background: var(--dsw-alias-bg-layer-2);
  background: var(--dsw-menu-surface-fill, var(--dsw-alias-bg-layer-2));
  /* The theme's own glass blur (menus, hover cards). Do NOT use --dsw-mask-blur
     here: the theme defines that one as "none" for this surface. */
  backdrop-filter: var(--dsw-menu-backdrop-filter, blur(24px) saturate(150%));
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-lg, 12px);
  bottom: 12px;
  box-shadow: var(--dsw-elevation-prominent);
  box-sizing: border-box;
  display: flex;
  flex-shrink: 0;
  gap: 16px;
  justify-content: space-between;
  margin: 12px 24px;
  padding: 12px 16px;
  position: sticky;
  z-index: 5;
}
.dsh-cs-footer-left {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  flex: 1;
}
.dsh-cs-footer-count {
  font-size: 13px;
  color: var(--dsw-alias-label-secondary);
}
.dsh-cs-footer-notice {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  line-height: 18px;
}
.dsh-cs-footer-notice.warning {
  color: #f59e0b;
}
.dsh-cs-footer-notice.success {
  color: #10b981;
}
.dsh-cs-footer-notice.error {
  color: #ef4444;
}
.dsh-cs-footer-notice.info {
  color: var(--dsw-alias-label-secondary);
}
.dsh-cs-footer-right {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}
`,
			`
/* ====================================================
   Generic Modal Framework (common/Modal)
   ==================================================== */

.dsh-cs-modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 1000;
  background: rgba(0, 0, 0, 0.65);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  box-sizing: border-box;
}
.dsh-cs-modal-panel {
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 16px;
  width: 820px;
  max-width: calc(100vw - 32px);
  height: min(85vh, 850px);
  max-height: min(85vh, 850px);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.4);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-sizing: border-box;
  animation: dsh-cs-modal-fade-in 0.15s ease-out;
}
@keyframes dsh-cs-modal-fade-in {
  from { opacity: 0; transform: scale(0.98); }
  to { opacity: 1; transform: scale(1); }
}
.dsh-cs-modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 16px 20px;
  border-bottom: 1px solid var(--dsw-alias-border-l2);
  flex-shrink: 0;
}
.dsh-cs-modal-title-row {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--dsw-alias-label-primary);
}
.dsh-cs-modal-title {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  line-height: 22px;
}
.dsh-cs-modal-close-btn {
  background: transparent;
  border: none;
  cursor: pointer;
  color: var(--dsw-alias-label-tertiary);
  border-radius: 6px;
  padding: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.15s, background-color 0.15s;
}
.dsh-cs-modal-close-btn:hover {
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-layer-2);
}

/* Modal Footer */
.dsh-cs-modal-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 12px 20px;
  border-top: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-2);
  flex-shrink: 0;
}
.dsh-cs-modal-footer-left {
  display: flex;
  align-items: center;
  gap: 8px;
}
.dsh-cs-modal-footer-right {
  display: flex;
  align-items: center;
  gap: 10px;
}
`,
			`
/* ====================================================
   Test Search Modal (test-modal/*)
   ==================================================== */

/* Modal Search Bar */
.dsh-cs-test-searchbar {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 20px;
  background: var(--dsw-alias-bg-layer-2);
  border-bottom: 1px solid var(--dsw-alias-border-l2);
  flex-shrink: 0;
}
.dsh-cs-test-input {
  flex: 1;
  height: 38px !important;
  font-size: 14px;
  box-sizing: border-box;
}
.dsh-cs-btn.primary.dsh-cs-test-search-btn,
.dsh-cs-test-search-btn {
  height: 38px !important;
  line-height: 38px;
  padding: 0 18px;
  font-size: 14px;
  flex-shrink: 0;
  box-sizing: border-box;
}

/* Modal Toolbar (Global Expand/Collapse) */
.dsh-cs-test-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 20px 4px 20px;
  flex-shrink: 0;
}
.dsh-cs-test-toolbar-count {
  font-size: 13px;
  color: var(--dsw-alias-label-secondary);
}
.dsh-cs-test-toolbar-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}
.dsh-cs-test-text-btn {
  background: transparent;
  border: 1px solid var(--dsw-alias-border-l2);
  cursor: pointer;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  padding: 3px 8px;
  border-radius: 4px;
  transition: color 0.15s, background-color 0.15s, border-color 0.15s;
}
.dsh-cs-test-text-btn:hover {
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-layer-2);
  border-color: var(--dsw-alias-border-l1);
}

/* Modal Content Results */
.dsh-cs-test-results-container {
  flex: 1 1 0%;
  min-height: 0;
  overflow-y: auto;
  padding: 8px 20px 20px 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.dsh-cs-test-empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  padding: 48px 20px;
  text-align: center;
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
}
.dsh-cs-test-pills-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: center;
}
.dsh-cs-test-engine-pill {
  background: var(--dsw-alias-bg-layer-2);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 6px;
  padding: 4px 10px;
  font-size: 12px;
  color: var(--dsw-alias-label-primary);
}
.dsh-cs-test-empty-notice {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 14px 16px;
  border-radius: 8px;
  font-size: 13px;
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-secondary);
}
.dsh-cs-test-empty-notice.warning {
  background: rgba(245, 158, 11, 0.1);
  border: 1px solid rgba(245, 158, 11, 0.25);
  color: #f59e0b;
}

/* Test Engine Card */
.dsh-cs-test-engine-card {
  background: var(--dsw-alias-bg-layer-2);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 10px;
  overflow: hidden;
  transition: border-color 0.15s;
  flex-shrink: 0;
  width: 100%;
}
.dsh-cs-test-engine-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 11px 16px;
  background: var(--dsw-alias-bg-layer-3, rgba(255, 255, 255, 0.03));
  border-bottom: 1px solid var(--dsw-alias-border-l2);
  cursor: pointer;
  user-select: none;
}
.dsh-cs-test-engine-header:hover {
  background: var(--dsw-alias-interactive-bg-hover, rgba(255, 255, 255, 0.06));
}
.dsh-cs-test-engine-header.collapsed {
  border-bottom: none;
}
.dsh-cs-test-engine-identity {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.dsh-cs-test-engine-name {
  font-size: 14px;
  font-weight: 600;
  color: var(--dsw-alias-label-primary);
}
.dsh-cs-test-engine-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}
.dsh-cs-test-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
}
.dsh-cs-test-badge.pending {
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-tertiary);
  border: 1px solid var(--dsw-alias-border-l2);
}
.dsh-cs-test-badge.loading {
  background: rgba(37, 99, 235, 0.12);
  color: var(--dsw-static-deepseek-450, #2563eb);
  border: 1px solid rgba(37, 99, 235, 0.25);
}
.dsh-cs-test-badge.success {
  background: rgba(16, 185, 129, 0.12);
  color: #10b981;
  border: 1px solid rgba(16, 185, 129, 0.25);
}
.dsh-cs-test-badge.warning {
  background: rgba(245, 158, 11, 0.12);
  color: #f59e0b;
  border: 1px solid rgba(245, 158, 11, 0.25);
}
.dsh-cs-test-badge.error {
  background: rgba(239, 68, 68, 0.12);
  color: #ef4444;
  border: 1px solid rgba(239, 68, 68, 0.25);
}
.dsh-cs-test-retry-btn {
  height: 26px;
  padding: 0 8px;
  font-size: 12px;
  gap: 4px;
}
.dsh-cs-test-expand-btn {
  height: 26px;
  padding: 0 8px;
  font-size: 12px;
  gap: 4px;
  color: var(--dsw-alias-label-secondary);
}
.dsh-cs-test-expand-btn:hover {
  color: var(--dsw-alias-label-primary);
}
.dsh-cs-test-engine-body {
  padding: 14px 16px;
}
.dsh-cs-test-loading-hint {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 6px;
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
}
.dsh-cs-test-error-box {
  background: rgba(239, 68, 68, 0.08);
  border: 1px solid rgba(239, 68, 68, 0.2);
  border-radius: 6px;
  padding: 10px 12px;
  color: #ef4444;
  font-size: 13px;
  line-height: 18px;
  word-break: break-word;
}
.dsh-cs-test-sources-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.dsh-cs-test-source-item {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 10px 12px;
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l1);
  transition: border-color 0.15s, background-color 0.15s;
  cursor: default;
}
.dsh-cs-test-source-item.expandable {
  cursor: pointer;
}
.dsh-cs-test-source-item.expandable:hover {
  border-color: var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-3, rgba(255, 255, 255, 0.04));
}
.dsh-cs-test-source-item.expanded {
  border-color: rgba(37, 99, 235, 0.4);
  background: var(--dsw-alias-bg-layer-3, rgba(255, 255, 255, 0.03));
}
.dsh-cs-test-source-title-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  user-select: text;
}
.dsh-cs-test-source-title {
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  line-height: 18px;
  cursor: pointer;
}
.dsh-cs-test-source-title:hover {
  color: var(--dsw-static-deepseek-450, #2563eb);
  text-decoration: underline;
}
.dsh-cs-test-external-icon {
  color: var(--dsw-alias-label-tertiary);
  flex-shrink: 0;
}
.dsh-cs-test-source-date {
  font-size: 11px;
  color: var(--dsw-alias-label-tertiary);
  flex-shrink: 0;
  user-select: text;
}
.dsh-cs-test-source-url {
  font-size: 11px;
  color: var(--dsw-alias-label-tertiary);
  word-break: break-all;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  line-height: 14px;
  user-select: text;
  cursor: text;
}
.dsh-cs-test-source-body {
  display: flex;
  flex-direction: column;
  gap: 2px;
  overflow: hidden;
  user-select: text;
  cursor: text;
}
.dsh-cs-test-source-snippet {
  font-size: 12px;
  color: var(--dsw-alias-label-secondary);
  line-height: 18px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  user-select: text;
  cursor: text;
}
/* The model-facing excerpt is secondary to the display snippet: same size,
   dimmer, and never clamped wider than the snippet above it until expanded. */
.dsh-cs-test-source-summary {
  font-size: 12px;
  color: var(--dsw-alias-label-tertiary);
  line-height: 18px;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  user-select: text;
  cursor: text;
}
.dsh-cs-test-source-item.expanded .dsh-cs-test-source-snippet,
.dsh-cs-test-source-item.expanded .dsh-cs-test-source-summary {
  display: block;
  -webkit-line-clamp: unset;
  -webkit-box-orient: unset;
  overflow: visible;
  white-space: pre-wrap;
  word-break: break-word;
}
.dsh-cs-test-source-footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  margin-top: 2px;
}
.dsh-cs-test-source-hint {
  font-size: 11px;
  color: var(--dsw-alias-label-tertiary);
  opacity: 0.65;
  transition: opacity 0.15s, color 0.15s;
  user-select: none;
}
.dsh-cs-test-source-item:hover .dsh-cs-test-source-hint {
  opacity: 1;
  color: var(--dsw-static-deepseek-450, #2563eb);
}

.dsh-cs-test-summary {
  font-size: 13px;
  color: var(--dsw-alias-label-secondary);
}
`
		].join("\n\n");
		//#endregion
		//#region lib/types/client/index.js
		const e = react.createElement;
		/** Locale namespace owned by this plugin; merged into LocaleNamespaceMap in locales/index.ts. */
		const NS = "cust-search";
		/**
		* Package name this plugin is installed under. The Plugins page keys a bundle's
		* own configuration by that name, so this is where our page registers.
		*/
		const BUNDLE_NAME = "@local/dsh-cust-search";
		const name = "cust-search-client";
		const inject = ["slots", "locale"];
		/** The page body; `t` is the framework-injected locale seat for {@link NS}. */
		function CustSearchConfig({ t }) {
			return e(I18nProvider, { translator: t }, e(SettingsView));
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
				return () => style.remove();
			}, "cust-search: styles");
			ctx.slots.inject("plugins.bundle.config", () => ctx.slots.register({
				name: "plugins.bundle.config",
				key: BUNDLE_NAME,
				locale: NS
			}, CustSearchConfig));
		}
		//#endregion
		exports.BUNDLE_NAME = BUNDLE_NAME;
		exports.NS = NS;
		exports.apply = apply;
		exports.inject = inject;
		exports.name = name;
		return module.exports;
	}
});

//# sourceMappingURL=client.js.map