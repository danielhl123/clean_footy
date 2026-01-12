
import * as cheerio from 'cheerio';

const BASE_URL = 'https://www.footybite.to';

export interface Match {
  id: string;
  title: string;
  url: string;
  time?: string;
  competition?: string;
}

export interface Stream {
  id: string;
  channel: string;
  url: string;
  quality?: string;
  language?: string;
}

export async function getMatches(): Promise<Match[]> {
  try {
    const response = await fetch(BASE_URL, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
      },
      next: { revalidate: 60 }, // Cache for 60 seconds
    });
    const html = await response.text();
    const $ = cheerio.load(html);
    const matches: Match[] = [];

    // Select all links that look like match links
    $('a[href*="-vs-"]').each((_, element) => {
      const href = $(element).attr('href');
      if (!href) return;

      const title = $(element).find('.team-name').text().trim() || 
                    $(element).text().trim().replace(/Live Streams|Live|Stream/gi, '');
      
      const time = $(element).find('.status').text().trim();
      
      // Extract specific parts if structure allows, otherwise fallback to simple text
      // URL pattern: https://www.footybite.to/Team-A-vs-Team-B/12345
      const parts = href.split('/');
      const id = parts[parts.length - 1] || parts[parts.length - 2];

      // Avoid duplicates or malformed links
      if (id && parseInt(id)) {
          matches.push({
            id,
            title: title.replace(/\s+/g, ' ').trim(),
            url: href.startsWith('http') ? href : `${BASE_URL}${href}`,
            time: time,
          });
      }
    });

    // Remove duplicates based on ID
    return Array.from(new Map(matches.map(m => [m.id, m])).values());

  } catch (error) {
    console.error('Error fetching matches:', error);
    return [];
  }
}

export async function getStreams(matchUrl: string): Promise<Stream[]> {
  try {
     const response = await fetch(matchUrl, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
      },
      cache: 'no-store',
    });
    const html = await response.text();
    const $ = cheerio.load(html);
    const streams: Stream[] = [];

    // Logic: Look for the hidden inputs with id starting with "linkk"
    $('input[id^="linkk"]').each((_, element) => {
      const id = $(element).attr('id');
      const url = $(element).attr('value');
      
      if (id && url) {
        // Now try to find the corresponding row to get metadata
        // The id is usually "linkk" + number. The row might help identify it.
        // Actually, often the 'view(ID)' function call is in the row.
        // Let's iterate rows instead if possible, OR just map these inputs.
        // Since the browser analysis showed the input has the URL, we trust that.
        // To get the channel name, we might need to find the button that calls view(associated_id).
        
        // This is a bit tricky with just hidden inputs. Let's look for the table rows.
      }
    });
    
    // Better approach: Iterate rows.
    $('table tr').each((_, row) => {
        const $row = $(row);
        // Find the button with onclick="view(...)"
        const onclick = $row.find('[onclick^="view("]').attr('onclick');
        if (onclick) {
            const match = onclick.match(/view\((\d+)\)/);
            if (match) {
                const linkId = match[1];
                const hiddenInput = $(`#linkk${linkId}`);
                const streamUrl = hiddenInput.val();
                
                const channelName = $row.find('td').eq(0).text().trim() || 'Unknown Channel'; 
                // Index 0 is usually name in footybite tables, based on subagent analysis (cell[0])
                
                if (streamUrl && typeof streamUrl === 'string') {
                    streams.push({
                        id: linkId,
                        channel: channelName,
                        url: streamUrl,
                    });
                }
            }
        }
    });

    return streams;

  } catch (error) {
    console.error('Error fetching streams:', error);
    return [];
  }
}
