"use client";
import { useMemo, useState } from 'react';
import { generateAll } from '../lib/generator';
import CopyButton from '../components/CopyButton';

const defaultState = {
  destination: 'Amalfi Coast, Italy',
  theme: 'beach',
  audience: 'luxury_seekers',
  platform: 'instagram',
  tone: 'elegant',
  brand: 'Azur? Journeys',
  callToAction: 'DM us to craft your escape',
  days: 3
};

export default function HomePage(){
  const [form, setForm] = useState(defaultState);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target?.value ?? e }));
  };

  const run = async () => {
    setLoading(true);
    const out = generateAll({ ...form, now: new Date() });
    setResult(out);
    setLoading(false);
  };

  const joined = useMemo(() => {
    if(!result) return '';
    const blocks = [];
    blocks.push(`# ${result.platformTitle}`);
    blocks.push(result.caption.primary);
    blocks.push(result.caption.alternates.join('\n\n'));
    blocks.push(result.hashtags.join(' '));
    blocks.push('\n?\n');
    blocks.push('HOOKS');
    blocks.push(result.hooks.map((h,i)=> `${i+1}. ${h}`).join('\n'));
    blocks.push('\n?\n');
    blocks.push('CAROUSEL OUTLINE');
    blocks.push(result.carousel.map((s,i)=> `Slide ${i+1}: ${s}`).join('\n'));
    blocks.push('\n?\n');
    blocks.push('ITINERARY (48?72h)\n' + result.itinerary);
    blocks.push('\n?\n');
    blocks.push('LINKEDIN VARIANT\n' + result.linkedin);
    blocks.push('\n?\n');
    blocks.push('IMAGE PROMPTS');
    blocks.push(result.imagePrompts.map((p,i)=> `Prompt ${i+1}: ${p}`).join('\n'));
    blocks.push('\n?\n');
    blocks.push('POSTING WINDOWS');
    blocks.push(result.bestTimes.map(t=> `? ${t}`).join('\n'));
    return blocks.join('\n\n');
  },[result]);

  return (
    <div className="container">
      <div className="header">
        <span className="badge">Agent</span>
        <div className="h1">Luxury Travel Social Agent</div>
      </div>

      <div className="grid">
        <div className="panel">
          <div className="row">
            <div>
              <div className="label">Destination</div>
              <input className="input" value={form.destination} onChange={handleChange('destination')} placeholder="e.g. Maldives" />
            </div>
            <div>
              <div className="label">Brand</div>
              <input className="input" value={form.brand} onChange={handleChange('brand')} placeholder="Your brand name" />
            </div>
          </div>

          <div className="row" style={{marginTop:12}}>
            <div>
              <div className="label">Platform</div>
              <select className="select" value={form.platform} onChange={handleChange('platform')}>
                <option value="instagram">Instagram</option>
                <option value="tiktok">TikTok</option>
                <option value="x">X / Twitter</option>
                <option value="facebook">Facebook</option>
                <option value="linkedin">LinkedIn</option>
                <option value="pinterest">Pinterest</option>
              </select>
            </div>
            <div>
              <div className="label">Tone</div>
              <select className="select" value={form.tone} onChange={handleChange('tone')}>
                <option value="elegant">Elegant</option>
                <option value="playful">Playful</option>
                <option value="inspirational">Inspirational</option>
                <option value="editorial">Editorial</option>
              </select>
            </div>
          </div>

          <div className="row" style={{marginTop:12}}>
            <div>
              <div className="label">Theme</div>
              <select className="select" value={form.theme} onChange={handleChange('theme')}>
                <option value="beach">Beach</option>
                <option value="adventure">Adventure</option>
                <option value="urban">Urban</option>
                <option value="wellness">Wellness</option>
                <option value="gastronomy">Gastronomy</option>
                <option value="safari">Safari</option>
                <option value="cruise">Cruise</option>
                <option value="alpine">Alpine</option>
              </select>
            </div>
            <div>
              <div className="label">Audience</div>
              <select className="select" value={form.audience} onChange={handleChange('audience')}>
                <option value="luxury_seekers">Luxury Seekers</option>
                <option value="honeymooners">Honeymooners</option>
                <option value="families">Families</option>
                <option value="solo">Solo Travelers</option>
                <option value="business">Business</option>
              </select>
            </div>
          </div>

          <div className="row" style={{marginTop:12}}>
            <div>
              <div className="label">Call to action</div>
              <input className="input" value={form.callToAction} onChange={handleChange('callToAction')} placeholder="CTA" />
            </div>
            <div>
              <div className="label">Trip length (days)</div>
              <input className="input" type="number" min={2} max={7} value={form.days} onChange={handleChange('days')} />
            </div>
          </div>

          <div style={{display:'flex',gap:12,marginTop:16}}>
            <button className="button" onClick={run} disabled={loading}>
              {loading ? 'Generating?' : 'Generate content'}
            </button>
            {joined && <CopyButton text={joined} />}
          </div>

          <div className="footer" style={{marginTop:12}}>
            Tip: Use <span className="kbd">Shift</span> + <span className="kbd">Click</span> to select and copy blocks faster.
          </div>
        </div>

        <div className="panel">
          {!result && (
            <div className="small">Your content will appear here after generation. Supports captions, hooks, carousel outline, itineraries, prompts, hashtags, and best posting times.</div>
          )}
          {result && (
            <div className="card">
              <div className="small">Platform</div>
              <div style={{fontWeight:700,marginBottom:8}}>{result.platformTitle}</div>

              <div className="small">Primary caption</div>
              <div className="code" style={{marginTop:6}}>{result.caption.primary}</div>

              <div className="small" style={{marginTop:12}}>Alternates</div>
              <div className="code" style={{marginTop:6}}>{result.caption.alternates.join('\n\n')}</div>

              <div className="small" style={{marginTop:12}}>Hashtags</div>
              <div className="code" style={{marginTop:6}}>{result.hashtags.join(' ')}</div>

              <div className="small" style={{marginTop:12}}>Hooks</div>
              <div className="code" style={{marginTop:6}}>{result.hooks.map((h,i)=> `${i+1}. ${h}`).join('\n')}</div>

              <div className="small" style={{marginTop:12}}>Carousel outline</div>
              <div className="code" style={{marginTop:6}}>{result.carousel.map((s,i)=> `Slide ${i+1}: ${s}`).join('\n')}</div>

              <div className="small" style={{marginTop:12}}>Itinerary</div>
              <div className="code" style={{marginTop:6}}>{result.itinerary}</div>

              <div className="small" style={{marginTop:12}}>LinkedIn variant</div>
              <div className="code" style={{marginTop:6}}>{result.linkedin}</div>

              <div className="small" style={{marginTop:12}}>Image prompts</div>
              <div className="code" style={{marginTop:6}}>{result.imagePrompts.map((p,i)=> `Prompt ${i+1}: ${p}`).join('\n')}</div>

              <div className="small" style={{marginTop:12}}>Best posting windows</div>
              <div className="code" style={{marginTop:6}}>{result.bestTimes.map(t=> `? ${t}`).join('\n')}</div>
            </div>
          )}
        </div>
      </div>

      <div className="footer">Built for high-conversion luxury travel content ? captions, hooks, hashtags, itineraries, prompts, and schedules.</div>
    </div>
  );
}
