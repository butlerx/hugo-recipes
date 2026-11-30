# {{ .Title }}
{{ range .Pages.ByTitle }}
## [{{ .LinkTitle }}]({{ partial "md-link.md" . }})
{{ range .Pages.ByTitle }}
{{ partial "recipe-item.md" . }}
{{- end }}
{{ end -}}
