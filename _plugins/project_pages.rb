# Fills each project page (_portfolio/<slug>.md, a stub with "project: <slug>") from its entry in
# _data/projects.yml, so the text lives in one place. The page keeps its URL, /portfolio/<slug>/.
module ProjectPages
  FIELDS = %w[title page_title tab color badge role page_lines facts topics top carousel photos video cover stats resources].freeze

  class Generator < Jekyll::Generator
    safe true
    priority :highest

    def generate(site)
      projects = site.data['projects'] || []
      by_slug = projects.each_with_object({}) { |p, h| h[p['slug']] = p }
      site.collections['portfolio'].docs.each do |doc|
        slug = doc.data['project']
        next unless slug
        p = by_slug[slug] or raise "#{doc.relative_path}: no entry with slug '#{slug}' in _data/projects.yml"
        FIELDS.each { |f| doc.data[f] = p[f] if p.key?(f) }
        doc.data['topics'] = p['page_topics'] if p['page_topics'] # same tags, ordered to fill the page's rows
        # The search description is one paragraph, so an opening phrase without a period gets one here.
        doc.data['excerpt'] = p['summary'].to_s.split(/\n{2,}/).map { |t| t.strip.sub(/(?<![.!?])\z/, '.') }.join(' ')
        doc.content = ProjectPages.story(p)
      end
    end
  end

  # The page text: story, then highlights (under highlights_title if set), then story_end.
  # page_highlights: false keeps the highlights for the timeline but leaves them off the project page.
  def self.story(p)
    parts = []
    parts << p['story'].to_s.strip if p['story']
    show = p['highlights'] && p['page_highlights'] != false
    parts << "**#{p['highlights_title']}**" if show && p['highlights_title']
    parts << p['highlights'].map { |h| "- #{h}" }.join("\n") if show
    parts << p['story_end'].to_s.strip if p['story_end']
    parts.join("\n\n") + "\n"
  end
end
