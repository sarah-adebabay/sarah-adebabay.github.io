# Keeps "K-12" on one line everywhere: wraps it in <span class="nb"> in the visible text of each built page.
# Tags (so attributes such as alt text), comments, scripts, styles and anything before <body> are left alone.
module KeepTogether
  SKIP = /<!--.*?-->|<(script|style|textarea)\b.*?<\/\1>|<(?:"[^"]*"|'[^']*'|[^'">])*>/mi
  TERM = 'K-12'.freeze

  def self.wrap(html)
    head, body_tag, rest = html.partition(/<body\b[^>]*>/i)
    head + body_tag + rest.gsub(/#{SKIP}|#{TERM}/) { |m| m == TERM ? %(<span class="nb">#{m}</span>) : m }
  end
end

Jekyll::Hooks.register [:pages, :documents], :post_render do |doc|
  doc.output = KeepTogether.wrap(doc.output) if doc.output_ext == '.html' && doc.output.include?(KeepTogether::TERM)
end
