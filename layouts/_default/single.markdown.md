# {{ .Title }}
{{ with .Params.servings }}
- Servings: {{ . }}{{ end }}{{ with .Params.prep_time }}
- Prep time: {{ . }} {{ $.Params.prep_increment | default "min" }}{{ end }}{{ with .Params.cook_time }}
- Cook time: {{ . }} {{ $.Params.cook_increment | default "min" }}{{ end }}{{ with .Params.tags }}
- Tags: {{ delimit . ", " }}{{ end }}
- Source: <{{ .Permalink }}>

{{ .RawContent | strings.TrimSpace }}
