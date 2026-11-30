{{- $link := .Permalink -}}
{{- with .OutputFormats.Get "markdown" }}{{ $link = .Permalink }}{{ end -}}
{{- $meta := slice -}}
{{- with .Params.prep_time }}{{ $meta = $meta | append (printf "%v %s prep" . ($.Params.prep_increment | default "min")) }}{{ end -}}
{{- with .Params.cook_time }}{{ $meta = $meta | append (printf "%v %s cook" . ($.Params.cook_increment | default "min")) }}{{ end -}}
{{- with .Params.servings }}{{ $meta = $meta | append (printf "%v servings" .) }}{{ end -}}
{{- with .Params.tags }}{{ $meta = $meta | append (printf "tags: %s" (delimit . ", ")) }}{{ end -}}
- [{{ .Title }}]({{ $link }}){{ with $meta }} — {{ delimit . " · " }}{{ end }}{{- /* trim */ -}}
