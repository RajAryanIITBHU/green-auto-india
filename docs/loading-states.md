# Loading state standard

No Figma changes. Skeleton styles derive from existing surface and border tokens. All motion is CSS-only and disabled for reduced motion. Skeleton elements are decorative; regions announce loading via accessible status and aria-busy.

Home is eagerly imported so its static sections can render immediately, without a route-level blank screen. Only the two release-dependent metrics and chart contents use skeletons, retaining the static research metadata and section geometry. Route transitions to lazy pages use page-shaped skeletons, with table/detail/library variants. Dataset Explorer and Record Details use matching in-region skeletons; error and empty states remain real states. Loading should not insert fake records or artificially delay the data. Minimum heights reduce shifts, but unknown record lengths and future chart distributions may still change heights. Validate at each breakpoint, on slow network, with CLS measurement when browser automation is available.

Observatory filters use the same FilterDropdown component in the route fallback and data-loading state. Their fixed responsive geometry is independent of available options; loading retains the placeholder and disables interaction without dimming the control.
