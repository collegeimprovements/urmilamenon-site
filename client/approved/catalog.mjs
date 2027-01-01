export function pages({events,articles,topics,urls}){
const pages={
 '/':['Urmila Menon | Hong Kong Keynote Speaker & Author','Urmila Menon helps leaders and teams think independently, communicate with confidence and make better decisions in a world increasingly shaped by AI.'],
 '/speaker-reel':['Urmila Menon | 2027 Keynote Speaker Reel','Watch Urmila Menon’s 2027 keynote speaker reel, read the transcript, download organiser resources and enquire about a conference or corporate event.'],
 '/keynotes':['Keynotes & Corporate Workshops | Urmila Menon','Explore keynote talks and workshops on independent thinking, leadership communication and belonging for companies and conferences.'],
 '/schools':['School Keynotes & Author Visits | Urmila Menon','Plan a school keynote, author visit or education conference session with Urmila Menon. Explore identity, creativity, belonging and independent thinking.'],
 '/author':['Color Coded | Author Urmila Menon','Explore Color Coded: Finding Ourselves and Our Stories, meet author Urmila Menon and find literary festival sessions and author talks.'],
 '/color-coded-conversations':['Color-Coded Conversations | Urmila Menon','Explore Urmila Menon’s signature experience for private clients, luxury brands and executive retreats through colour, identity and storytelling.'],
 '/community':['Color Coded Community — Urmila Menon','A community for women to become the author of their own life. Inspired by Color Coded by Urmila Menon. Join the waitlist for future gatherings.'],
 '/insights':['Insights on Leadership & Storytelling | Urmila Menon','Read Urmila Menon’s articles on leading in the age of AI, finding your voice and creating space for different perspectives.'],
 '/engagements':['Speaking Engagements | Urmila Menon','Browse talks, workshops, author visits and signature experiences by Urmila Menon, with event photos, recordings and audience feedback.'],
 '/media':['Media & Press | Urmila Menon','Explore interviews, press coverage and stage appearances by Urmila Menon, including RTHK Brunch, Entrepreneur Stories and TEDxHKUST.']
};
for(const t of topics)pages[urls[t.key]]=[t.title+' | Urmila Menon · Hong Kong',t.lead+' '+t.body.split('. ')[0]+'.'];
for(const a of articles)pages['/insights/'+a.id]=[a.title+' | Urmila Menon',({misfit:'How a gift of eleven pink paper stars opened a TEDxHKUST talk on identity, difference and belonging.',leadership:'Urmila Menon explores the patience we give AI and what it takes to listen to people at work.',connection:'How a question about colour can open a conversation about identity and the stories behind a job title.'})[a.id]];
for(const e of events)pages['/engagements/'+e.slug]=[e.organisation+' | '+e.title+' | Urmila Menon',e.summary];
return pages
}
