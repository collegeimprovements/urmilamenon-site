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

Object.assign(pages,{
 '/privacy':['Privacy Notice | Urmila Menon','Learn how Urmila Menon handles speaking enquiries, uses website analytics and embedded videos, and how to ask about your personal information.'],
 '/corporate-workshops':['Corporate Workshops in Hong Kong | Urmila Menon','Explore practical workshops for teams on leadership communication, storytelling, belonging and independent judgement in the age of AI.'],
 '/international-womens-day-speaker-hong-kong':['International Women’s Day Speaker Hong Kong | Urmila Menon','Plan an International Women’s Day keynote, workshop or private gathering with Urmila Menon on confidence, identity and belonging at work.'],
 '/keynotes/human-agency-in-the-age-of-ai':['Human Agency in the Age of AI | Urmila Menon','Explore how teams can challenge AI recommendations, exercise independent judgement and take responsibility for the decisions they make.'],
 '/keynotes/leadership-communication-in-the-age-of-ai':['Leadership Communication in the Age of AI | Urmila Menon','Discover how leaders can use personal stories to explain what matters, build trust and influence decisions when AI helps draft the message.'],
 '/keynotes/storytelling-for-trust-and-influence':['Storytelling for Trust and Influence | Urmila Menon','Learn how to choose stories from your own experience, decide how much to share and connect with the people you want to influence.'],
 '/keynotes/the-misfit-advantage':['The Misfit Advantage | Urmila Menon · Hong Kong','Explore Urmila Menon’s signature keynote on the ideas teams lose when people edit themselves to fit in, and how leaders can invite those ideas back.'],
 '/insights/misfit':['The Paper Stars I Took to TEDx | Urmila Menon','How eleven pink paper stars became the opening of Urmila Menon’s TEDxHKUST talk about identity, difference and belonging.'],
 '/insights/leadership':['Are we more patient with AI than with people? | Urmila Menon','Urmila Menon asks why we give AI another chance to understand us and what a little more patience could change in conversations at work.'],
 '/insights/connection':['What Can a Colour Reveal About You? | Urmila Menon','How a question about colour can open a conversation about identity and the stories behind a job title at a Color-Coded gathering.']
});
const eventsMeta={
 'egn-peer-network':['EGN | Leadership Communication and AI','Urmila Menon introduced senior leaders at EGN to a storytelling framework for building trust and explaining a proposal to different audiences.'],
 'vodafone-min':['Vodafone | Belonging at Work','A London lunch and learn with Vodafone’s Multicultural Inclusion Network explored how overlapping identities shape who feels able to speak up.'],
 'offbeat-sparks':['Offbeat Sparks | Human Agency and AI','At Offbeat Sparks Hong Kong, Urmila Menon explored how people can question conformity and reclaim their judgement as AI shapes everyday decisions.'],
 'harpers-bazaar':['Harper’s BAZAAR × Color Coded'],
 'tedxhkust':['TEDxHKUST | The MisFit Advantage','In her TEDxHKUST talk, Urmila Menon asks what feeling out of place can tell us about ourselves and how we make room for others.'],
 'green-woman-festival':['Green Woman Festival | The Misfit Advantage','Through the story of a light pink star, Urmila Menon’s closing keynote invited festival guests to reconsider what makes them feel different.'],
 'cuhk':['CUHK | Indian Culture and Society','Urmila Menon shared her journey from India to Hong Kong with CUHK students, exploring identity, migration and expectations of Indian women.'],
 'hong-kong-academy':['Hong Kong Academy | Literacy Week and IB'],
 'stamford':['Stamford American School | Career Choices','At Stamford American School Hong Kong, Urmila Menon showed students how interests in technology, education and art can come together in a career.'],
 'bookazine':['Bookazine Tai Kwun | Color Coded Launch'],
 'hong-kong-literary-festival':['Hong Kong International Literary Festival'],
 'women-of-hong-kong':['Women of Hong Kong | Storytelling','Urmila Menon shared how to build a collection of personal stories and decide which experiences to share in a professional conversation.'],
 'walk-and-talk':['Walk & Talk | Color Coded Community'],
 'community-conversations':['Color-Coded Conversations | Community','Sixteen women introduced themselves through colour at a sold-out gathering hosted by Urmila Menon, sharing stories beyond their professional roles.'],
 'symbiosis-ssodl':['Symbiosis SSODL | Leadership and AI']
};
for(const e of events){
 const [title,description]=eventsMeta[e.slug]||[e.organisation+' | '+e.title];
 pages['/engagements/'+e.slug]=[title+' | Urmila Menon',description||e.summary];
}
for(const path of [...topics.map(t=>urls[t.key]),...articles.map(a=>'/insights/'+a.id)]){
 if(!pages[path])throw Error('Missing metadata for '+path);
}
return pages
}
