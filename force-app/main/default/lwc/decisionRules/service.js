// Independent fixtures for an offline training console.
export const routes = { Billing: 'Billing support', Repair: 'Technical support' };
export const tiers = [{max:500,queue:'Team lead'}, {max:2000,queue:'Service manager'}, {max:Infinity,queue:'Director'}];
const contacts = [
    ['Ari Lee','ari@example.com','2025550101'],
    ['Sam Lee','sam@example.com','2025550101'],
    ['Jo Ray','jo@example.com','2025550112']
];
const articles = [
    ['password reset sign login','KB-101 · Restore account access'],
    ['invoice billing charge payment','KB-204 · Review a charge'],
    ['tracking delivery shipment','KB-305 · Track a shipment']
];
export function decide(id,value) {
    const raw = String(value).trim();
    const q = raw.toLowerCase();
    if (!q) return ['Input required','Enter a sample value.'];
    const n = Number(raw);
    if ([4,5,7].includes(id) && (!Number.isFinite(n) || n < 0))
        return ['Invalid number','Use a non-negative number.'];
    switch (id) {
        case 1: {
            const [topic, priority] = raw.split('/');
            const key = Object.keys(routes).find(k=>k.toLowerCase()===topic.trim().toLowerCase());
            return [priority?.trim().toLowerCase()==='high' ? 'Urgent support' : routes[key] || 'General support',
                'Queue recommendation only. Confirm ownership before routing.'];
        }
        case 2: {
            const flag = ['claim prize','free gift','bulk offer'].find(term=>q.includes(term));
            return flag ? ['Manual review','Matched phrase “'+flag+'”. Retain the email.'] : ['Continue intake','No configured phrase matched.'];
        }
        case 3: {
            const digits=q.replace(/\D/g,'');
            const hits=contacts.filter(([name,email,phone])=>name.toLowerCase().includes(q)||email.includes(q)||
                (digits.length>=7 && phone.endsWith(digits.slice(-10))));
            return [hits.length+(hits.length===1?' possible contact':' possible contacts'),hits.map(c=>c[0]+' · '+c[1]).join(' / ')||'Check the caller details.'];
        }
        case 4: {
            if (Math.abs(n*100-Math.round(n*100))>0.000001) return ["Invalid precision","Use up to two decimal places."];
            const tier=tiers.find(t=>n<=t.max);
            return [tier.queue,'Credit request • '+n+' units. '+(isFinite(tier.max)?'Tier limit '+tier.max+'.':'Above 2000 units.')+' No approval submitted.'];
        }
        case 5: {
            const left=480-n;
            return [left<=0?'Escalate':left<=120?'At risk':'On track',Math.abs(left)+' min '+(left<0?'overdue':'remaining')+' on the first response clock.'];
        }
        case 6: {
            const key=q.replace(/[^a-z0-9]/g,'');
            return key==='a17invoicecopy' ? ['Review case C-104','Same contact reference and normalized subject. Compare both histories before merging.'] :
            ['No exact match','Keep separate pending review.'];
        }
        case 7: {
            if (!Number.isInteger(n)||n<100||n>599) return ['Invalid status','Enter an HTTP status from 100 to 599.'];
            return n>=200&&n<300?['Success','Record the response.']:n===429||n>=500?['Retry candidate','Check Retry-After and idempotency before retrying.']:['Review response','Do not retry automatically.'];
        }
        case 8: {
            const safe=raw.replace(/(bearer\s+|token=)\S+/gi,'$1[hidden]').replace(/\S+@\S+/g,'[email]');
            return [q.includes('timeout')?'Integration timeout':'Application event',safe];
        }
        case 9: {
            const [issue,action]=raw.split('|');
            return ['Draft for review','Customer reports '+issue.trim()+'. Next step: '+(action?.trim()||'ask for details')+'.'];
        }
        case 10: {
            const words=new Set(q.match(/[a-z]+/g)||[]);
            const ranked=articles.map(([terms,title])=>({title,score:terms.split(' ').filter(t=>words.has(t)).length})).filter(a=>a.score).sort((a,b)=>b.score-a.score);
            return [ranked[0]?.title||'No suggestion',ranked.length?ranked[0].score+' matching terms. Verify article relevance.':'Try a more specific search.'];
        }
        default: throw new Error('Unknown lab');
    }
}
