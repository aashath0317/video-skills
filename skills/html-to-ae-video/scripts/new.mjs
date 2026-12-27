// node new.mjs <folder> --look=3d|2d [--start=acts|one-cell|cup]   starts a film project from the working starter for that look. Ask the user which one first.
// 3D: acts (default) for films with many places, one-cell for a short film with one object that turns over, cup for the smallest possible film
import {cpSync,existsSync,readdirSync} from 'node:fs'
import {join,resolve} from 'node:path'
import {SKILL,args,flag} from './common.mjs'
const p=resolve(args[0]||''),look=String(flag('look','')).toLowerCase();if(!['3d','2d'].includes(look))throw Error('Ask the user "2D, 3D or Combined?" first, then add --look=3d or --look=2d (Combined: easy-saas-film/starter/new.mjs --style=combined)')
if(!args[0]||existsSync(p)&&readdirSync(p).length)throw Error('Give a new or empty folder')
const from={acts:'examples/acts','one-cell':'examples/one-cell',cup:'assets/starter'}[flag('start','acts')];if(look==='3d'&&!from)throw Error('--start is acts, one-cell or cup')
cpSync(join(SKILL,look==='2d'?'assets/starter-2d':from),p,{recursive:true});console.log('created',p,look)
