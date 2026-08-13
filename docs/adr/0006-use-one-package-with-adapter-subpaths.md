# Use One Package with Adapter Subpaths

SarSan will ship as one `@sarsan/core` package with the neutral API at the root
and document adapters under subpaths such as `@sarsan/core/dom` and
`@sarsan/core/text`. This keeps installation and versioning simple while keeping
adapter dependencies at the edge; a future dependency that materially changes
package size or portability can justify a split later.
