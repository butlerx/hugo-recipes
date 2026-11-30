# {{ .Title }}
{{ with .RawContent }}
{{ . | strings.TrimSpace }}
{{ end }}
{{ range .Pages.ByTitle -}}
{{ partial "recipe-item.md" . }}
{{ end -}}
