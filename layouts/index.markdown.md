# {{ .Site.Title }}
{{ with .Site.Params.description }}
{{ . | strings.TrimSpace }}
{{ end }}{{ with .RawContent }}
{{ . }}
{{ end }}{{ with .Site.Taxonomies.tags }}
## Tags
{{ range .Alphabetical }}
- [{{ .Page.LinkTitle }}]({{ partial "md-link.md" .Page }}) ({{ .Count }})
{{- end }}
{{ end }}
## All Recipes
{{ range .Site.RegularPages.ByTitle }}
{{ partial "recipe-item.md" . }}
{{- end }}
