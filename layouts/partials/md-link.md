{{- $link := .Permalink -}}
{{- with .OutputFormats.Get "markdown" }}{{ $link = .Permalink }}{{ end -}}
{{- $link -}}
