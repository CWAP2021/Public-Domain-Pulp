import { signupResponse } from '../../lib/giveaway-signup.mjs';
export default (request)=>signupResponse(request,{apiKey:process.env.EMAILOCTOPUS_GIVEAWAY_API_KEY});
export const config={path:'/api/giveaways/taas/signup',rateLimit:{windowLimit:5,windowSize:60,aggregateBy:['ip','domain']}};
