# {{ .Title }}
{{ with .Params.servings }}
- Servings: {{ . }}{{ end }}{{ with .Params.prep_time }}
- Prep time: {{ . }} min{{ end }}{{ with .Params.cook_time }}
- Cook time: {{ . }} min{{ end }}{{ with .Params.tags }}
- Tags: {{ delimit . ", " }}{{ end }}
- Source: {{ .Permalink }}

{{ .RawContent }}
