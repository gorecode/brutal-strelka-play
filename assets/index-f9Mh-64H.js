import{c as $a,N as Bt,S as Ui,C as ke,R as Za,V as gt,w as Ei,M as An,F as ca,W as Qi,a as en,b as rt,L as Sn,H as Zn,U as tn,D as Ct,B as xt,d as Rn,e as Fe,f as Qn,p as Qa,E as Ja,g as pt,P as Jt,A as ja,h as si,i as Nt,j as Wn,k as Di,l as bn,m as Cn,n as fa,o as eo,q as $t,r as Xn,s as to,t as no,u as _n,O as io,v as ro,x as ao,y as oo,z as so,G as lo,I as co,J as fo,K as uo,Q as po,T as ho,X as mo,Y as _o,Z as go,_ as vo,$ as So,a0 as Eo,a1 as Jn,a2 as li,a3 as sn,a4 as Dn,a5 as Mo,a6 as Mn,a7 as xo,a8 as To,a9 as Ao,aa as Ro,ab as da,ac as bo,ad as Co,ae as wo,af as Po,ag as Ge,ah as yo,ai as Lo,aj as Uo,ak as Vt,al as Pn,am as fn,an as ct,ao as ua,ap as jt,aq as It,ar as Yn,as as pa,at as ha,au as ma,av as nn,aw as Do,ax as Io,ay as No,az as Oo,aA as _a,aB as Qt,aC as Fo,aD as Bo,aE as Go,aF as ga,aG as Ho,aH as va,aI as Sa,aJ as ci,aK as fi,aL as di,aM as ui,aN as Ke,aO as Ji,aP as ji,aQ as er,aR as tr,aS as nr,aT as ir,aU as rr,aV as ar,aW as or,aX as sr,aY as lr,aZ as cr,a_ as fr,a$ as dr,b0 as ur,b1 as pr,b2 as hr,b3 as mr,b4 as _r,b5 as gr,b6 as vr,b7 as Sr,b8 as Er,b9 as Mr,ba as xr,bb as Tr,bc as Ar,bd as Rr,be as Mi,bf as xi,bg as Ti,bh as Ai,bi as Ri,bj as bi,bk as Ci,bl as Vo,bm as br,bn as ko,bo as Hn,bp as zo,bq as Cr,br as wr,bs as dn,bt as wi,bu as Pi,bv as Wo,bw as Ea,bx as Xo,by as jn,bz as Yo,bA as qo,bB as Ma,bC as pn,bD as Pr,bE as xa,bF as yr,bG as Ta,bH as wn,bI as un,bJ as Ko,bK as Gt,bL as $o,bM as Zo,bN as Qo,bO as Lr,bP as _t,bQ as Jo,bR as jo,bS as es,bT as ts,bU as ns,bV as is,bW as rs,bX as as,bY as os,bZ as ss,b_ as ls,b$ as cs,c0 as fs,c1 as ds,c2 as us,c3 as ps,c4 as hs,c5 as ms,c6 as _s,c7 as vt,c8 as Ht,c9 as gs,ca as Vn,cb as vs,cc as Ss,cd as Es,ce as Ii,cf as Aa,cg as Ra,ch as yn,ci as kt,cj as Ni,ck as Oi,cl as Ms,cm as ba,cn as qn,co as xs,cp as Ts,cq as As,cr as Rs}from"./three-CtBcM2z_.js";(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const a of r)if(a.type==="childList")for(const s of a.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function t(r){const a={};return r.integrity&&(a.integrity=r.integrity),r.referrerPolicy&&(a.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?a.credentials="include":r.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(r){if(r.ep)return;r.ep=!0;const a=t(r);fetch(r.href,a)}})();const Ur="strelka.record.1",In=e=>Number.isSafeInteger(e)&&e>=0;function bs(e=()=>localStorage){let n={waves:0,score:0},t=!0,i=!1;try{const r=e().getItem(Ur);if(r){const a=JSON.parse(r);a&&In(a.waves)&&In(a.score)&&(n={waves:a.waves,score:a.score},i=!0)}}catch{t=!1}return{get value(){return n},get saved(){return t},get exists(){return i},update(r,a){if(!In(r)||!In(a)||i&&(r<n.waves||r===n.waves&&a<=n.score))return!1;n={waves:r,score:a},i=!0;try{e().setItem(Ur,JSON.stringify(n)),t=!0}catch{t=!1}return!0}}}const Pt=(e,n,t)=>Math.max(n,Math.min(t,e)),at=(e,n)=>Math.hypot(e.x-n.x,e.z-n.z);function Nn(e,n,t){return((t.x-e.x)*Math.sin(n)-(t.z-e.z)*Math.cos(n))/Math.max(.001,at(e,t))}const bt={x:0,z:-2.3,w:1.72,d:.36},Ca=[-1,1].map(e=>({x:e*3,z:bt.z,w:1.28,d:.52})),wa=[-1,1].flatMap(e=>[{x:-8.8*e,z:-4.5*e,w:.32,d:2.7},{x:8.9*e,z:-4.8*e,w:.1,d:2.25}]),Fi=[...Ca,...wa],Bi=[{...bt,w:4.28,d:.52},...wa];function Pa(e,n,t){return Math.abs(e.x-n.x)<n.w+t&&Math.abs(e.z-n.z)<n.d+t}function Cs(e,n,t,i){let r=0,a=1;for(const s of["x","z"]){const c=n[s]-e[s],p=t[s]-e[s],u=(s==="x"?t.w:t.d)+i;if(Math.abs(c)<1e-5){if(Math.abs(p)>=u)return!1}else{const m=p/c,_=u/Math.abs(c);if(r=Math.max(r,m-_),a=Math.min(a,m+_),r>=a)return!1}}return!0}function Lt(e,n,t,i=0){return!(t?Fi:Bi).some(r=>Cs(e,n,r,i))}function Ft(e,n,t,i,r=.32){let a=!1;for(const s of["x","z"]){const c=s==="x"?n:t;if(c===0)continue;const p=s==="x"?10:11,u=e[s]+c;e[s]=Pt(u,-p,p),e[s]!==u&&(a=!0);for(const m of i?Fi:Bi){if(!Pa(e,m,r))continue;const _=s==="x"?m.w:m.d;e[s]=m[s]-Math.sign(c)*(_+r+1e-5),a=!0}}return a}function ws(e,n,t){return Pa({x:e.x+n,z:e.z+t},bt,.53)}function Dr(e){const n=[];for(const i of e?Fi:Bi)for(const r of[-1,1])for(const a of[-1,1])n.push({x:i.x+r*(i.w+.47),z:i.z+a*(i.d+.47)});const t=n.map(i=>n.map(r=>Lt(i,r,e,.31)?at(i,r):1/0));for(let i=0;i<n.length;i++)for(const r of t)for(let a=0;a<n.length;a++)r[a]=Math.min(r[a],r[i]+t[i][a]);return{corners:n,costs:t}}const Ps=[Dr(!1),Dr(!0)];function ys(e,n,t){if(Lt(e,n,t,.31))return n;const{corners:i,costs:r}=Ps[Number(t)];let a=1/0,s=n;for(const[c,p]of i.entries()){if(!Lt(n,p,t,.31))continue;const u=at(n,p);for(const[m,_]of i.entries()){const g=at(e,_)+r[m][c]+u;g<a&&at(e,_)>.025&&Lt(e,_,t,.31)&&(a=g,s=_)}}return s}function ya(){let e=null,n=!1,t=null,i=null;function r(a,s){t(a,s),i=e.requestAnimationFrame(r)}return{start:function(){n!==!0&&t!==null&&(i=e.requestAnimationFrame(r),n=!0)},stop:function(){e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(a){t=a},setContext:function(a){e=a}}}function Ls(e){const n=new WeakMap;function t(c,p){const u=c.array,m=c.usage,_=u.byteLength,g=e.createBuffer();e.bindBuffer(p,g),e.bufferData(p,u,m),c.onUploadCallback();let v;if(u instanceof Float32Array)v=e.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)v=e.HALF_FLOAT;else if(u instanceof Uint16Array)c.isFloat16BufferAttribute?v=e.HALF_FLOAT:v=e.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=e.SHORT;else if(u instanceof Uint32Array)v=e.UNSIGNED_INT;else if(u instanceof Int32Array)v=e.INT;else if(u instanceof Int8Array)v=e.BYTE;else if(u instanceof Uint8Array)v=e.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:_}}function i(c,p,u){const m=p.array,_=p.updateRanges;if(e.bindBuffer(u,c),_.length===0)e.bufferSubData(u,0,m);else{_.sort((v,E)=>v.start-E.start);let g=0;for(let v=1;v<_.length;v++){const E=_[g],x=_[v];x.start<=E.start+E.count+1?E.count=Math.max(E.count,x.start+x.count-E.start):(++g,_[g]=x)}_.length=g+1;for(let v=0,E=_.length;v<E;v++){const x=_[v];e.bufferSubData(u,x.start*m.BYTES_PER_ELEMENT,m,x.start,x.count)}p.clearUpdateRanges()}p.onUploadCallback()}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const p=n.get(c);p&&(e.deleteBuffer(p.buffer),n.delete(c))}function s(c,p){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const m=n.get(c);(!m||m.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const u=n.get(c);if(u===void 0)n.set(c,t(c,p));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,c,p),u.version=c.version}}return{get:r,remove:a,update:s}}var Us=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ds=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Is=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ns=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Os=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fs=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bs=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Gs=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hs=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Vs=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ks=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zs=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ws=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Xs=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Ys=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,qs=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Ks=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$s=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zs=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qs=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Js=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,js=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,el=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,tl=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,nl=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,il=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,rl=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,al=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ol=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sl=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ll="gl_FragColor = linearToOutputTexel( gl_FragColor );",cl=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fl=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,dl=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ul=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,pl=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hl=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ml=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_l=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gl=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vl=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sl=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,El=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ml=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xl=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tl=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Al=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Rl=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bl=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cl=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wl=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pl=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,yl=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ll=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ul=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Dl=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Il=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nl=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ol=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bl=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gl=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hl=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Vl=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kl=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zl=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wl=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xl=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Yl=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ql=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Kl=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$l=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Zl=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ql=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jl=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ec=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,tc=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nc=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ic=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rc=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ac=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,oc=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,sc=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lc=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cc=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fc=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dc=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,uc=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pc=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,hc=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,mc=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,_c=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,gc=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vc=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Sc=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ec=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Mc=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xc=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tc=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ac=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rc=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,bc=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Cc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,wc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Pc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,yc=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Lc=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Uc=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ic=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Oc=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fc=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Bc=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Gc=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Hc=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Vc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kc=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zc=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Wc=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Xc=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Yc=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qc=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Kc=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$c=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Zc=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qc=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Jc=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,jc=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ef=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tf=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,nf=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rf=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,af=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,of=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,sf=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,lf=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cf=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ff=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,df=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ie={alphahash_fragment:Us,alphahash_pars_fragment:Ds,alphamap_fragment:Is,alphamap_pars_fragment:Ns,alphatest_fragment:Os,alphatest_pars_fragment:Fs,aomap_fragment:Bs,aomap_pars_fragment:Gs,batching_pars_vertex:Hs,batching_vertex:Vs,begin_vertex:ks,beginnormal_vertex:zs,bsdfs:Ws,iridescence_fragment:Xs,bumpmap_pars_fragment:Ys,clipping_planes_fragment:qs,clipping_planes_pars_fragment:Ks,clipping_planes_pars_vertex:$s,clipping_planes_vertex:Zs,color_fragment:Qs,color_pars_fragment:Js,color_pars_vertex:js,color_vertex:el,common:tl,cube_uv_reflection_fragment:nl,defaultnormal_vertex:il,displacementmap_pars_vertex:rl,displacementmap_vertex:al,emissivemap_fragment:ol,emissivemap_pars_fragment:sl,colorspace_fragment:ll,colorspace_pars_fragment:cl,envmap_fragment:fl,envmap_common_pars_fragment:dl,envmap_pars_fragment:ul,envmap_pars_vertex:pl,envmap_physical_pars_fragment:Al,envmap_vertex:hl,fog_vertex:ml,fog_pars_vertex:_l,fog_fragment:gl,fog_pars_fragment:vl,gradientmap_pars_fragment:Sl,lightmap_pars_fragment:El,lights_lambert_fragment:Ml,lights_lambert_pars_fragment:xl,lights_pars_begin:Tl,lights_toon_fragment:Rl,lights_toon_pars_fragment:bl,lights_phong_fragment:Cl,lights_phong_pars_fragment:wl,lights_physical_fragment:Pl,lights_physical_pars_fragment:yl,lights_fragment_begin:Ll,lights_fragment_maps:Ul,lights_fragment_end:Dl,logdepthbuf_fragment:Il,logdepthbuf_pars_fragment:Nl,logdepthbuf_pars_vertex:Ol,logdepthbuf_vertex:Fl,map_fragment:Bl,map_pars_fragment:Gl,map_particle_fragment:Hl,map_particle_pars_fragment:Vl,metalnessmap_fragment:kl,metalnessmap_pars_fragment:zl,morphinstance_vertex:Wl,morphcolor_vertex:Xl,morphnormal_vertex:Yl,morphtarget_pars_vertex:ql,morphtarget_vertex:Kl,normal_fragment_begin:$l,normal_fragment_maps:Zl,normal_pars_fragment:Ql,normal_pars_vertex:Jl,normal_vertex:jl,normalmap_pars_fragment:ec,clearcoat_normal_fragment_begin:tc,clearcoat_normal_fragment_maps:nc,clearcoat_pars_fragment:ic,iridescence_pars_fragment:rc,opaque_fragment:ac,packing:oc,premultiplied_alpha_fragment:sc,project_vertex:lc,dithering_fragment:cc,dithering_pars_fragment:fc,roughnessmap_fragment:dc,roughnessmap_pars_fragment:uc,shadowmap_pars_fragment:pc,shadowmap_pars_vertex:hc,shadowmap_vertex:mc,shadowmask_pars_fragment:_c,skinbase_vertex:gc,skinning_pars_vertex:vc,skinning_vertex:Sc,skinnormal_vertex:Ec,specularmap_fragment:Mc,specularmap_pars_fragment:xc,tonemapping_fragment:Tc,tonemapping_pars_fragment:Ac,transmission_fragment:Rc,transmission_pars_fragment:bc,uv_pars_fragment:Cc,uv_pars_vertex:wc,uv_vertex:Pc,worldpos_vertex:yc,background_vert:Lc,background_frag:Uc,backgroundCube_vert:Dc,backgroundCube_frag:Ic,cube_vert:Nc,cube_frag:Oc,depth_vert:Fc,depth_frag:Bc,distanceRGBA_vert:Gc,distanceRGBA_frag:Hc,equirect_vert:Vc,equirect_frag:kc,linedashed_vert:zc,linedashed_frag:Wc,meshbasic_vert:Xc,meshbasic_frag:Yc,meshlambert_vert:qc,meshlambert_frag:Kc,meshmatcap_vert:$c,meshmatcap_frag:Zc,meshnormal_vert:Qc,meshnormal_frag:Jc,meshphong_vert:jc,meshphong_frag:ef,meshphysical_vert:tf,meshphysical_frag:nf,meshtoon_vert:rf,meshtoon_frag:af,points_vert:of,points_frag:sf,shadow_vert:lf,shadow_frag:cf,sprite_vert:ff,sprite_frag:df},ie={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},Ut={basic:{uniforms:_t([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:_t([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new ke(0)}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:_t([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:_t([ie.common,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.roughnessmap,ie.metalnessmap,ie.fog,ie.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:_t([ie.common,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.gradientmap,ie.fog,ie.lights,{emissive:{value:new ke(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:_t([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:_t([ie.points,ie.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:_t([ie.common,ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:_t([ie.common,ie.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:_t([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.meshnormal_vert,fragmentShader:Ie.meshnormal_frag},sprite:{uniforms:_t([ie.sprite,ie.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Ie.backgroundCube_vert,fragmentShader:Ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distanceRGBA:{uniforms:_t([ie.common,ie.displacementmap,{referencePosition:{value:new Fe},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distanceRGBA_vert,fragmentShader:Ie.distanceRGBA_frag},shadow:{uniforms:_t([ie.lights,ie.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};Ut.physical={uniforms:_t([Ut.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};const On={r:0,b:0,g:0},Yt=new xa,uf=new An;function pf(e,n,t,i,r,a,s){const c=new ke(0);let p=a===!0?0:1,u,m,_=null,g=0,v=null;function E(C){let A=C.isScene===!0?C.background:null;return A&&A.isTexture&&(A=(C.backgroundBlurriness>0?t:n).get(A)),A}function x(C){let A=!1;const O=E(C);O===null?o(c,p):O&&O.isColor&&(o(O,1),A=!0);const P=e.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,s):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(e.autoClear||A)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function f(C,A){const O=E(A);O&&(O.isCubeTexture||O.mapping===jn)?(m===void 0&&(m=new ct(new pn(1,1,1),new Vt({name:"BackgroundCubeMaterial",uniforms:Pr(Ut.backgroundCube.uniforms),vertexShader:Ut.backgroundCube.vertexShader,fragmentShader:Ut.backgroundCube.fragmentShader,side:xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(P,N,V){this.matrixWorld.copyPosition(V.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(m)),Yt.copy(A.backgroundRotation),Yt.x*=-1,Yt.y*=-1,Yt.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(Yt.y*=-1,Yt.z*=-1),m.material.uniforms.envMap.value=O,m.material.uniforms.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,m.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(uf.makeRotationFromEuler(Yt)),m.material.toneMapped=rt.getTransfer(O.colorSpace)!==Ke,(_!==O||g!==O.version||v!==e.toneMapping)&&(m.material.needsUpdate=!0,_=O,g=O.version,v=e.toneMapping),m.layers.enableAll(),C.unshift(m,m.geometry,m.material,0,0,null)):O&&O.isTexture&&(u===void 0&&(u=new ct(new nn(2,2),new Vt({name:"BackgroundMaterial",uniforms:Pr(Ut.background.uniforms),vertexShader:Ut.background.vertexShader,fragmentShader:Ut.background.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(u)),u.material.uniforms.t2D.value=O,u.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,u.material.toneMapped=rt.getTransfer(O.colorSpace)!==Ke,O.matrixAutoUpdate===!0&&O.updateMatrix(),u.material.uniforms.uvTransform.value.copy(O.matrix),(_!==O||g!==O.version||v!==e.toneMapping)&&(u.material.needsUpdate=!0,_=O,g=O.version,v=e.toneMapping),u.layers.enableAll(),C.unshift(u,u.geometry,u.material,0,0,null))}function o(C,A){C.getRGB(On,Ma(e)),i.buffers.color.setClear(On.r,On.g,On.b,A,s)}function T(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return c},setClearColor:function(C,A=1){c.set(C),p=A,o(c,p)},getClearAlpha:function(){return p},setClearAlpha:function(C){p=C,o(c,p)},render:x,addToRenderList:f,dispose:T}}function hf(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},r=g(null);let a=r,s=!1;function c(l,R,y,D,B){let X=!1;const H=_(D,y,R);a!==H&&(a=H,u(a.object)),X=v(l,D,y,B),X&&E(l,D,y,B),B!==null&&n.update(B,e.ELEMENT_ARRAY_BUFFER),(X||s)&&(s=!1,A(l,R,y,D),B!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(B).buffer))}function p(){return e.createVertexArray()}function u(l){return e.bindVertexArray(l)}function m(l){return e.deleteVertexArray(l)}function _(l,R,y){const D=y.wireframe===!0;let B=i[l.id];B===void 0&&(B={},i[l.id]=B);let X=B[R.id];X===void 0&&(X={},B[R.id]=X);let H=X[D];return H===void 0&&(H=g(p()),X[D]=H),H}function g(l){const R=[],y=[],D=[];for(let B=0;B<t;B++)R[B]=0,y[B]=0,D[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:y,attributeDivisors:D,object:l,attributes:{},index:null}}function v(l,R,y,D){const B=a.attributes,X=R.attributes;let H=0;const Q=y.getAttributes();for(const z in Q)if(Q[z].location>=0){const xe=B[z];let Ue=X[z];if(Ue===void 0&&(z==="instanceMatrix"&&l.instanceMatrix&&(Ue=l.instanceMatrix),z==="instanceColor"&&l.instanceColor&&(Ue=l.instanceColor)),xe===void 0||xe.attribute!==Ue||Ue&&xe.data!==Ue.data)return!0;H++}return a.attributesNum!==H||a.index!==D}function E(l,R,y,D){const B={},X=R.attributes;let H=0;const Q=y.getAttributes();for(const z in Q)if(Q[z].location>=0){let xe=X[z];xe===void 0&&(z==="instanceMatrix"&&l.instanceMatrix&&(xe=l.instanceMatrix),z==="instanceColor"&&l.instanceColor&&(xe=l.instanceColor));const Ue={};Ue.attribute=xe,xe&&xe.data&&(Ue.data=xe.data),B[z]=Ue,H++}a.attributes=B,a.attributesNum=H,a.index=D}function x(){const l=a.newAttributes;for(let R=0,y=l.length;R<y;R++)l[R]=0}function f(l){o(l,0)}function o(l,R){const y=a.newAttributes,D=a.enabledAttributes,B=a.attributeDivisors;y[l]=1,D[l]===0&&(e.enableVertexAttribArray(l),D[l]=1),B[l]!==R&&(e.vertexAttribDivisor(l,R),B[l]=R)}function T(){const l=a.newAttributes,R=a.enabledAttributes;for(let y=0,D=R.length;y<D;y++)R[y]!==l[y]&&(e.disableVertexAttribArray(y),R[y]=0)}function C(l,R,y,D,B,X,H){H===!0?e.vertexAttribIPointer(l,R,y,B,X):e.vertexAttribPointer(l,R,y,D,B,X)}function A(l,R,y,D){x();const B=D.attributes,X=y.getAttributes(),H=R.defaultAttributeValues;for(const Q in X){const z=X[Q];if(z.location>=0){let se=B[Q];if(se===void 0&&(Q==="instanceMatrix"&&l.instanceMatrix&&(se=l.instanceMatrix),Q==="instanceColor"&&l.instanceColor&&(se=l.instanceColor)),se!==void 0){const xe=se.normalized,Ue=se.itemSize,He=n.get(se);if(He===void 0)continue;const tt=He.buffer,je=He.type,We=He.bytesPerElement,Y=je===e.INT||je===e.UNSIGNED_INT||se.gpuType===_a;if(se.isInterleavedBufferAttribute){const $=se.data,fe=$.stride,we=se.offset;if($.isInstancedInterleavedBuffer){for(let Se=0;Se<z.locationSize;Se++)o(z.location+Se,$.meshPerAttribute);l.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Se=0;Se<z.locationSize;Se++)f(z.location+Se);e.bindBuffer(e.ARRAY_BUFFER,tt);for(let Se=0;Se<z.locationSize;Se++)C(z.location+Se,Ue/z.locationSize,je,xe,fe*We,(we+Ue/z.locationSize*Se)*We,Y)}else{if(se.isInstancedBufferAttribute){for(let $=0;$<z.locationSize;$++)o(z.location+$,se.meshPerAttribute);l.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let $=0;$<z.locationSize;$++)f(z.location+$);e.bindBuffer(e.ARRAY_BUFFER,tt);for(let $=0;$<z.locationSize;$++)C(z.location+$,Ue/z.locationSize,je,xe,Ue*We,Ue/z.locationSize*$*We,Y)}}else if(H!==void 0){const xe=H[Q];if(xe!==void 0)switch(xe.length){case 2:e.vertexAttrib2fv(z.location,xe);break;case 3:e.vertexAttrib3fv(z.location,xe);break;case 4:e.vertexAttrib4fv(z.location,xe);break;default:e.vertexAttrib1fv(z.location,xe)}}}}T()}function O(){V();for(const l in i){const R=i[l];for(const y in R){const D=R[y];for(const B in D)m(D[B].object),delete D[B];delete R[y]}delete i[l]}}function P(l){if(i[l.id]===void 0)return;const R=i[l.id];for(const y in R){const D=R[y];for(const B in D)m(D[B].object),delete D[B];delete R[y]}delete i[l.id]}function N(l){for(const R in i){const y=i[R];if(y[l.id]===void 0)continue;const D=y[l.id];for(const B in D)m(D[B].object),delete D[B];delete y[l.id]}}function V(){S(),s=!0,a!==r&&(a=r,u(a.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:c,reset:V,resetDefaultState:S,dispose:O,releaseStatesOfGeometry:P,releaseStatesOfProgram:N,initAttributes:x,enableAttribute:f,disableUnusedAttributes:T}}function mf(e,n,t){let i;function r(u){i=u}function a(u,m){e.drawArrays(i,u,m),t.update(m,i,1)}function s(u,m,_){_!==0&&(e.drawArraysInstanced(i,u,m,_),t.update(m,i,_))}function c(u,m,_){if(_===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,m,0,_);let v=0;for(let E=0;E<_;E++)v+=m[E];t.update(v,i,1)}function p(u,m,_,g){if(_===0)return;const v=n.get("WEBGL_multi_draw");if(v===null)for(let E=0;E<u.length;E++)s(u[E],m[E],g[E]);else{v.multiDrawArraysInstancedWEBGL(i,u,0,m,0,g,0,_);let E=0;for(let x=0;x<_;x++)E+=m[x]*g[x];t.update(E,i,1)}}this.setMode=r,this.render=a,this.renderInstances=s,this.renderMultiDraw=c,this.renderMultiDrawInstances=p}function _f(e,n,t,i){let r;function a(){if(r!==void 0)return r;if(n.has("EXT_texture_filter_anisotropic")===!0){const N=n.get("EXT_texture_filter_anisotropic");r=e.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(N){return!(N!==Nt&&i.convert(N)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(N){const V=N===Zn&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(N!==tn&&i.convert(N)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==Qt&&!V)}function p(N){if(N==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const m=p(u);m!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",m,"instead."),u=m);const _=t.logarithmicDepthBuffer===!0,g=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),v=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),E=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_TEXTURE_SIZE),f=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),o=e.getParameter(e.MAX_VERTEX_ATTRIBS),T=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),C=e.getParameter(e.MAX_VARYING_VECTORS),A=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),O=E>0,P=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:p,textureFormatReadable:s,textureTypeReadable:c,precision:u,logarithmicDepthBuffer:_,reversedDepthBuffer:g,maxTextures:v,maxVertexTextures:E,maxTextureSize:x,maxCubemapSize:f,maxAttributes:o,maxVertexUniforms:T,maxVaryings:C,maxFragmentUniforms:A,vertexTextures:O,maxSamples:P}}function gf(e){const n=this;let t=null,i=0,r=!1,a=!1;const s=new Po,c=new Ge,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(_,g){const v=_.length!==0||g||i!==0||r;return r=g,i=_.length,v},this.beginShadows=function(){a=!0,m(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(_,g){t=m(_,g,0)},this.setState=function(_,g,v){const E=_.clippingPlanes,x=_.clipIntersection,f=_.clipShadows,o=e.get(_);if(!r||E===null||E.length===0||a&&!f)a?m(null):u();else{const T=a?0:i,C=T*4;let A=o.clippingState||null;p.value=A,A=m(E,g,C,v);for(let O=0;O!==C;++O)A[O]=t[O];o.clippingState=A,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=T}};function u(){p.value!==t&&(p.value=t,p.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function m(_,g,v,E){const x=_!==null?_.length:0;let f=null;if(x!==0){if(f=p.value,E!==!0||f===null){const o=v+x*4,T=g.matrixWorldInverse;c.getNormalMatrix(T),(f===null||f.length<o)&&(f=new Float32Array(o));for(let C=0,A=v;C!==x;++C,A+=4)s.copy(_[C]).applyMatrix4(T,c),s.normal.toArray(f,A),f[A+3]=s.constant}p.value=f,p.needsUpdate=!0}return n.numPlanes=x,n.numIntersection=0,f}}function vf(e){let n=new WeakMap;function t(s,c){return c===wi?s.mapping=wn:c===Pi&&(s.mapping=un),s}function i(s){if(s&&s.isTexture){const c=s.mapping;if(c===wi||c===Pi)if(n.has(s)){const p=n.get(s).texture;return t(p,s.mapping)}else{const p=s.image;if(p&&p.height>0){const u=new Wo(p.height);return u.fromEquirectangularTexture(e,s),n.set(s,u),s.addEventListener("dispose",r),t(u.texture,s.mapping)}else return null}}return s}function r(s){const c=s.target;c.removeEventListener("dispose",r);const p=n.get(c);p!==void 0&&(n.delete(c),p.dispose())}function a(){n=new WeakMap}return{get:i,dispose:a}}const ln=4,Ir=[.125,.215,.35,.446,.526,.582],Zt=20,pi=new Ko,Nr=new ke;let hi=null,mi=0,_i=0,gi=!1;const Kt=(1+Math.sqrt(5))/2,an=1/Kt,Or=[new Fe(-Kt,an,0),new Fe(Kt,an,0),new Fe(-an,0,Kt),new Fe(an,0,Kt),new Fe(0,Kt,-an),new Fe(0,Kt,an),new Fe(-1,1,-1),new Fe(1,1,-1),new Fe(-1,1,1),new Fe(1,1,1)],Sf=new Fe;class Fr{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,t=0,i=.1,r=100,a={}){const{size:s=256,position:c=Sf}=a;hi=this._renderer.getRenderTarget(),mi=this._renderer.getActiveCubeFace(),_i=this._renderer.getActiveMipmapLevel(),gi=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(n,i,r,p,c),t>0&&this._blur(p,0,0,t),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hr(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(hi,mi,_i),this._renderer.xr.enabled=gi,n.scissorTest=!1,Fn(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===wn||n.mapping===un?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),hi=this._renderer.getRenderTarget(),mi=this._renderer.getActiveCubeFace(),_i=this._renderer.getActiveMipmapLevel(),gi=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(n,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:sn,minFilter:sn,generateMipmaps:!1,type:Zn,format:Nt,colorSpace:Qn,depthBuffer:!1},r=Br(n,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Br(n,t,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ef(a)),this._blurMaterial=Mf(a,n,t)}return r}_compileMaterial(n){const t=new ct(this._lodPlanes[0],n);this._renderer.compile(t,pi)}_sceneToCubeUV(n,t,i,r,a){const p=new Jt(90,1,t,i),u=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],_=this._renderer,g=_.autoClear,v=_.toneMapping;_.getClearColor(Nr),_.toneMapping=Bt,_.autoClear=!1,_.state.buffers.depth.getReversed()&&(_.setRenderTarget(r),_.clearDepth(),_.setRenderTarget(null));const x=new Gt({name:"PMREM.Background",side:xt,depthWrite:!1,depthTest:!1}),f=new ct(new pn,x);let o=!1;const T=n.background;T?T.isColor&&(x.color.copy(T),n.background=null,o=!0):(x.color.copy(Nr),o=!0);for(let C=0;C<6;C++){const A=C%3;A===0?(p.up.set(0,u[C],0),p.position.set(a.x,a.y,a.z),p.lookAt(a.x+m[C],a.y,a.z)):A===1?(p.up.set(0,0,u[C]),p.position.set(a.x,a.y,a.z),p.lookAt(a.x,a.y+m[C],a.z)):(p.up.set(0,u[C],0),p.position.set(a.x,a.y,a.z),p.lookAt(a.x,a.y,a.z+m[C]));const O=this._cubeSize;Fn(r,A*O,C>2?O:0,O,O),_.setRenderTarget(r),o&&_.render(f,p),_.render(n,p)}f.geometry.dispose(),f.material.dispose(),_.toneMapping=v,_.autoClear=g,n.background=T}_textureToCubeUV(n,t){const i=this._renderer,r=n.mapping===wn||n.mapping===un;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hr()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gr());const a=r?this._cubemapMaterial:this._equirectMaterial,s=new ct(this._lodPlanes[0],a),c=a.uniforms;c.envMap.value=n;const p=this._cubeSize;Fn(t,0,0,3*p,2*p),i.setRenderTarget(t),i.render(s,pi)}_applyPMREM(n){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let a=1;a<r;a++){const s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),c=Or[(r-a-1)%Or.length];this._blur(n,a-1,a,s,c)}t.autoClear=i}_blur(n,t,i,r,a){const s=this._pingPongRenderTarget;this._halfBlur(n,s,t,i,r,"latitudinal",a),this._halfBlur(s,n,i,i,r,"longitudinal",a)}_halfBlur(n,t,i,r,a,s,c){const p=this._renderer,u=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const m=3,_=new ct(this._lodPlanes[r],u),g=u.uniforms,v=this._sizeLods[i]-1,E=isFinite(a)?Math.PI/(2*v):2*Math.PI/(2*Zt-1),x=a/E,f=isFinite(a)?1+Math.floor(m*x):Zt;f>Zt&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Zt}`);const o=[];let T=0;for(let N=0;N<Zt;++N){const V=N/x,S=Math.exp(-V*V/2);o.push(S),N===0?T+=S:N<f&&(T+=2*S)}for(let N=0;N<o.length;N++)o[N]=o[N]/T;g.envMap.value=n.texture,g.samples.value=f,g.weights.value=o,g.latitudinal.value=s==="latitudinal",c&&(g.poleAxis.value=c);const{_lodMax:C}=this;g.dTheta.value=E,g.mipInt.value=C-i;const A=this._sizeLods[r],O=3*A*(r>C-ln?r-C+ln:0),P=4*(this._cubeSize-A);Fn(t,O,P,3*A,2*A),p.setRenderTarget(t),p.render(_,pi)}}function Ef(e){const n=[],t=[],i=[];let r=e;const a=e-ln+1+Ir.length;for(let s=0;s<a;s++){const c=Math.pow(2,r);t.push(c);let p=1/c;s>e-ln?p=Ir[s-e+ln-1]:s===0&&(p=0),i.push(p);const u=1/(c-2),m=-u,_=1+u,g=[m,m,_,m,_,_,m,m,_,_,m,_],v=6,E=6,x=3,f=2,o=1,T=new Float32Array(x*E*v),C=new Float32Array(f*E*v),A=new Float32Array(o*E*v);for(let P=0;P<v;P++){const N=P%3*2/3-1,V=P>2?0:-1,S=[N,V,0,N+2/3,V,0,N+2/3,V+1,0,N,V,0,N+2/3,V+1,0,N,V+1,0];T.set(S,x*E*P),C.set(g,f*E*P);const l=[P,P,P,P,P,P];A.set(l,o*E*P)}const O=new Pn;O.setAttribute("position",new fn(T,x)),O.setAttribute("uv",new fn(C,f)),O.setAttribute("faceIndex",new fn(A,o)),n.push(O),r>ln&&r--}return{lodPlanes:n,sizeLods:t,sigmas:i}}function Br(e,n,t){const i=new en(e,n,t);return i.texture.mapping=jn,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Fn(e,n,t,i,r){e.viewport.set(n,t,i,r),e.scissor.set(n,t,i,r)}function Mf(e,n,t){const i=new Float32Array(Zt),r=new Fe(0,1,0);return new Vt({name:"SphericalGaussianBlur",defines:{n:Zt,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Gi(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:jt,depthTest:!1,depthWrite:!1})}function Gr(){return new Vt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gi(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:jt,depthTest:!1,depthWrite:!1})}function Hr(){return new Vt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gi(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jt,depthTest:!1,depthWrite:!1})}function Gi(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function xf(e){let n=new WeakMap,t=null;function i(c){if(c&&c.isTexture){const p=c.mapping,u=p===wi||p===Pi,m=p===wn||p===un;if(u||m){let _=n.get(c);const g=_!==void 0?_.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==g)return t===null&&(t=new Fr(e)),_=u?t.fromEquirectangular(c,_):t.fromCubemap(c,_),_.texture.pmremVersion=c.pmremVersion,n.set(c,_),_.texture;if(_!==void 0)return _.texture;{const v=c.image;return u&&v&&v.height>0||m&&v&&r(v)?(t===null&&(t=new Fr(e)),_=u?t.fromEquirectangular(c):t.fromCubemap(c),_.texture.pmremVersion=c.pmremVersion,n.set(c,_),c.addEventListener("dispose",a),_.texture):null}}}return c}function r(c){let p=0;const u=6;for(let m=0;m<u;m++)c[m]!==void 0&&p++;return p===u}function a(c){const p=c.target;p.removeEventListener("dispose",a);const u=n.get(p);u!==void 0&&(n.delete(p),u.dispose())}function s(){n=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:s}}function Tf(e){const n={};function t(i){if(n[i]!==void 0)return n[i];let r;switch(i){case"WEBGL_depth_texture":r=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=e.getExtension(i)}return n[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Ei("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Af(e,n,t,i){const r={},a=new WeakMap;function s(_){const g=_.target;g.index!==null&&n.remove(g.index);for(const E in g.attributes)n.remove(g.attributes[E]);g.removeEventListener("dispose",s),delete r[g.id];const v=a.get(g);v&&(n.remove(v),a.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(_,g){return r[g.id]===!0||(g.addEventListener("dispose",s),r[g.id]=!0,t.memory.geometries++),g}function p(_){const g=_.attributes;for(const v in g)n.update(g[v],e.ARRAY_BUFFER)}function u(_){const g=[],v=_.index,E=_.attributes.position;let x=0;if(v!==null){const T=v.array;x=v.version;for(let C=0,A=T.length;C<A;C+=3){const O=T[C+0],P=T[C+1],N=T[C+2];g.push(O,P,P,N,N,O)}}else if(E!==void 0){const T=E.array;x=E.version;for(let C=0,A=T.length/3-1;C<A;C+=3){const O=C+0,P=C+1,N=C+2;g.push(O,P,P,N,N,O)}}else return;const f=new(Qo(g)?$o:Zo)(g,1);f.version=x;const o=a.get(_);o&&n.remove(o),a.set(_,f)}function m(_){const g=a.get(_);if(g){const v=_.index;v!==null&&g.version<v.version&&u(_)}else u(_);return a.get(_)}return{get:c,update:p,getWireframeAttribute:m}}function Rf(e,n,t){let i;function r(g){i=g}let a,s;function c(g){a=g.type,s=g.bytesPerElement}function p(g,v){e.drawElements(i,v,a,g*s),t.update(v,i,1)}function u(g,v,E){E!==0&&(e.drawElementsInstanced(i,v,a,g*s,E),t.update(v,i,E))}function m(g,v,E){if(E===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,v,0,a,g,0,E);let f=0;for(let o=0;o<E;o++)f+=v[o];t.update(f,i,1)}function _(g,v,E,x){if(E===0)return;const f=n.get("WEBGL_multi_draw");if(f===null)for(let o=0;o<g.length;o++)u(g[o]/s,v[o],x[o]);else{f.multiDrawElementsInstancedWEBGL(i,v,0,a,g,0,x,0,E);let o=0;for(let T=0;T<E;T++)o+=v[T]*x[T];t.update(o,i,1)}}this.setMode=r,this.setIndex=c,this.render=p,this.renderInstances=u,this.renderMultiDraw=m,this.renderMultiDrawInstances=_}function bf(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,s,c){switch(t.calls++,s){case e.TRIANGLES:t.triangles+=c*(a/3);break;case e.LINES:t.lines+=c*(a/2);break;case e.LINE_STRIP:t.lines+=c*(a-1);break;case e.LINE_LOOP:t.lines+=c*a;break;case e.POINTS:t.points+=c*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Cf(e,n,t){const i=new WeakMap,r=new gt;function a(s,c,p){const u=s.morphTargetInfluences,m=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,_=m!==void 0?m.length:0;let g=i.get(c);if(g===void 0||g.count!==_){let S=function(){N.dispose(),i.delete(c),c.removeEventListener("dispose",S)};g!==void 0&&g.texture.dispose();const v=c.morphAttributes.position!==void 0,E=c.morphAttributes.normal!==void 0,x=c.morphAttributes.color!==void 0,f=c.morphAttributes.position||[],o=c.morphAttributes.normal||[],T=c.morphAttributes.color||[];let C=0;v===!0&&(C=1),E===!0&&(C=2),x===!0&&(C=3);let A=c.attributes.position.count*C,O=1;A>n.maxTextureSize&&(O=Math.ceil(A/n.maxTextureSize),A=n.maxTextureSize);const P=new Float32Array(A*O*4*_),N=new Ea(P,A,O,_);N.type=Qt,N.needsUpdate=!0;const V=C*4;for(let l=0;l<_;l++){const R=f[l],y=o[l],D=T[l],B=A*O*4*l;for(let X=0;X<R.count;X++){const H=X*V;v===!0&&(r.fromBufferAttribute(R,X),P[B+H+0]=r.x,P[B+H+1]=r.y,P[B+H+2]=r.z,P[B+H+3]=0),E===!0&&(r.fromBufferAttribute(y,X),P[B+H+4]=r.x,P[B+H+5]=r.y,P[B+H+6]=r.z,P[B+H+7]=0),x===!0&&(r.fromBufferAttribute(D,X),P[B+H+8]=r.x,P[B+H+9]=r.y,P[B+H+10]=r.z,P[B+H+11]=D.itemSize===4?r.w:1)}}g={count:_,texture:N,size:new pt(A,O)},i.set(c,g),c.addEventListener("dispose",S)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)p.getUniforms().setValue(e,"morphTexture",s.morphTexture,t);else{let v=0;for(let x=0;x<u.length;x++)v+=u[x];const E=c.morphTargetsRelative?1:1-v;p.getUniforms().setValue(e,"morphTargetBaseInfluence",E),p.getUniforms().setValue(e,"morphTargetInfluences",u)}p.getUniforms().setValue(e,"morphTargetsTexture",g.texture,t),p.getUniforms().setValue(e,"morphTargetsTextureSize",g.size)}return{update:a}}function wf(e,n,t,i){let r=new WeakMap;function a(p){const u=i.render.frame,m=p.geometry,_=n.get(p,m);if(r.get(_)!==u&&(n.update(_),r.set(_,u)),p.isInstancedMesh&&(p.hasEventListener("dispose",c)===!1&&p.addEventListener("dispose",c),r.get(p)!==u&&(t.update(p.instanceMatrix,e.ARRAY_BUFFER),p.instanceColor!==null&&t.update(p.instanceColor,e.ARRAY_BUFFER),r.set(p,u))),p.isSkinnedMesh){const g=p.skeleton;r.get(g)!==u&&(g.update(),r.set(g,u))}return _}function s(){r=new WeakMap}function c(p){const u=p.target;u.removeEventListener("dispose",c),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:s}}const La=new cs,Vr=new fa(1,1),Ua=new Ea,Da=new ls,Ia=new ss,kr=[],zr=[],Wr=new Float32Array(16),Xr=new Float32Array(9),Yr=new Float32Array(4);function hn(e,n,t){const i=e[0];if(i<=0||i>0)return e;const r=n*t;let a=kr[r];if(a===void 0&&(a=new Float32Array(r),kr[r]=a),n!==0){i.toArray(a,0);for(let s=1,c=0;s!==n;++s)c+=t,e[s].toArray(a,c)}return a}function ot(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function st(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function ei(e,n){let t=zr[n];t===void 0&&(t=new Int32Array(n),zr[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function Pf(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function yf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ot(t,n))return;e.uniform2fv(this.addr,n),st(t,n)}}function Lf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(ot(t,n))return;e.uniform3fv(this.addr,n),st(t,n)}}function Uf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ot(t,n))return;e.uniform4fv(this.addr,n),st(t,n)}}function Df(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ot(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),st(t,n)}else{if(ot(t,i))return;Yr.set(i),e.uniformMatrix2fv(this.addr,!1,Yr),st(t,i)}}function If(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ot(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),st(t,n)}else{if(ot(t,i))return;Xr.set(i),e.uniformMatrix3fv(this.addr,!1,Xr),st(t,i)}}function Nf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ot(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),st(t,n)}else{if(ot(t,i))return;Wr.set(i),e.uniformMatrix4fv(this.addr,!1,Wr),st(t,i)}}function Of(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function Ff(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ot(t,n))return;e.uniform2iv(this.addr,n),st(t,n)}}function Bf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(ot(t,n))return;e.uniform3iv(this.addr,n),st(t,n)}}function Gf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ot(t,n))return;e.uniform4iv(this.addr,n),st(t,n)}}function Hf(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function Vf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ot(t,n))return;e.uniform2uiv(this.addr,n),st(t,n)}}function kf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(ot(t,n))return;e.uniform3uiv(this.addr,n),st(t,n)}}function zf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ot(t,n))return;e.uniform4uiv(this.addr,n),st(t,n)}}function Wf(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let a;this.type===e.SAMPLER_2D_SHADOW?(Vr.compareFunction=da,a=Vr):a=La,t.setTexture2D(n||a,r)}function Xf(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(n||Da,r)}function Yf(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(n||Ia,r)}function qf(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(n||Ua,r)}function Kf(e){switch(e){case 5126:return Pf;case 35664:return yf;case 35665:return Lf;case 35666:return Uf;case 35674:return Df;case 35675:return If;case 35676:return Nf;case 5124:case 35670:return Of;case 35667:case 35671:return Ff;case 35668:case 35672:return Bf;case 35669:case 35673:return Gf;case 5125:return Hf;case 36294:return Vf;case 36295:return kf;case 36296:return zf;case 35678:case 36198:case 36298:case 36306:case 35682:return Wf;case 35679:case 36299:case 36307:return Xf;case 35680:case 36300:case 36308:case 36293:return Yf;case 36289:case 36303:case 36311:case 36292:return qf}}function $f(e,n){e.uniform1fv(this.addr,n)}function Zf(e,n){const t=hn(n,this.size,2);e.uniform2fv(this.addr,t)}function Qf(e,n){const t=hn(n,this.size,3);e.uniform3fv(this.addr,t)}function Jf(e,n){const t=hn(n,this.size,4);e.uniform4fv(this.addr,t)}function jf(e,n){const t=hn(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function ed(e,n){const t=hn(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function td(e,n){const t=hn(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function nd(e,n){e.uniform1iv(this.addr,n)}function id(e,n){e.uniform2iv(this.addr,n)}function rd(e,n){e.uniform3iv(this.addr,n)}function ad(e,n){e.uniform4iv(this.addr,n)}function od(e,n){e.uniform1uiv(this.addr,n)}function sd(e,n){e.uniform2uiv(this.addr,n)}function ld(e,n){e.uniform3uiv(this.addr,n)}function cd(e,n){e.uniform4uiv(this.addr,n)}function fd(e,n,t){const i=this.cache,r=n.length,a=ei(t,r);ot(i,a)||(e.uniform1iv(this.addr,a),st(i,a));for(let s=0;s!==r;++s)t.setTexture2D(n[s]||La,a[s])}function dd(e,n,t){const i=this.cache,r=n.length,a=ei(t,r);ot(i,a)||(e.uniform1iv(this.addr,a),st(i,a));for(let s=0;s!==r;++s)t.setTexture3D(n[s]||Da,a[s])}function ud(e,n,t){const i=this.cache,r=n.length,a=ei(t,r);ot(i,a)||(e.uniform1iv(this.addr,a),st(i,a));for(let s=0;s!==r;++s)t.setTextureCube(n[s]||Ia,a[s])}function pd(e,n,t){const i=this.cache,r=n.length,a=ei(t,r);ot(i,a)||(e.uniform1iv(this.addr,a),st(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(n[s]||Ua,a[s])}function hd(e){switch(e){case 5126:return $f;case 35664:return Zf;case 35665:return Qf;case 35666:return Jf;case 35674:return jf;case 35675:return ed;case 35676:return td;case 5124:case 35670:return nd;case 35667:case 35671:return id;case 35668:case 35672:return rd;case 35669:case 35673:return ad;case 5125:return od;case 36294:return sd;case 36295:return ld;case 36296:return cd;case 35678:case 36198:case 36298:case 36306:case 35682:return fd;case 35679:case 36299:case 36307:return dd;case 35680:case 36300:case 36308:case 36293:return ud;case 36289:case 36303:case 36311:case 36292:return pd}}class md{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Kf(t.type)}}class _d{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hd(t.type)}}class gd{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const r=this.seq;for(let a=0,s=r.length;a!==s;++a){const c=r[a];c.setValue(n,t[c.id],i)}}}const vi=/(\w+)(\])?(\[|\.)?/g;function qr(e,n){e.seq.push(n),e.map[n.id]=n}function vd(e,n,t){const i=e.name,r=i.length;for(vi.lastIndex=0;;){const a=vi.exec(i),s=vi.lastIndex;let c=a[1];const p=a[2]==="]",u=a[3];if(p&&(c=c|0),u===void 0||u==="["&&s+2===r){qr(t,u===void 0?new md(c,e,n):new _d(c,e,n));break}else{let _=t.map[c];_===void 0&&(_=new gd(c),qr(t,_)),t=_}}}class kn{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const a=n.getActiveUniform(t,r),s=n.getUniformLocation(t,a.name);vd(a,s,this)}}setValue(n,t,i,r){const a=this.map[t];a!==void 0&&a.setValue(n,i,r)}setOptional(n,t,i){const r=t[i];r!==void 0&&this.setValue(n,i,r)}static upload(n,t,i,r){for(let a=0,s=t.length;a!==s;++a){const c=t[a],p=i[c.id];p.needsUpdate!==!1&&c.setValue(n,p.value,r)}}static seqWithValue(n,t){const i=[];for(let r=0,a=n.length;r!==a;++r){const s=n[r];s.id in t&&i.push(s)}return i}}function Kr(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const Sd=37297;let Ed=0;function Md(e,n){const t=e.split(`
`),i=[],r=Math.max(n-6,0),a=Math.min(n+6,t.length);for(let s=r;s<a;s++){const c=s+1;i.push(`${c===n?">":" "} ${c}: ${t[s]}`)}return i.join(`
`)}const $r=new Ge;function xd(e){rt._getMatrix($r,rt.workingColorSpace,e);const n=`mat3( ${$r.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(e)){case Ta:return[n,"LinearTransferOETF"];case Ke:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function Zr(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),a=(e.getShaderInfoLog(n)||"").trim();if(i&&a==="")return"";const s=/ERROR: 0:(\d+)/.exec(a);if(s){const c=parseInt(s[1]);return t.toUpperCase()+`

`+a+`

`+Md(e.getShaderSource(n),c)}else return a}function Td(e,n){const t=xd(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ad(e,n){let t;switch(n){case os:t="Linear";break;case as:t="Reinhard";break;case rs:t="Cineon";break;case is:t="ACESFilmic";break;case ns:t="AgX";break;case ts:t="Neutral";break;case es:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),t="Linear"}return"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Bn=new Fe;function Rd(){rt.getLuminanceCoefficients(Bn);const e=Bn.x.toFixed(4),n=Bn.y.toFixed(4),t=Bn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bd(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(En).join(`
`)}function Cd(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function wd(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const a=e.getActiveAttrib(n,r),s=a.name;let c=1;a.type===e.FLOAT_MAT2&&(c=2),a.type===e.FLOAT_MAT3&&(c=3),a.type===e.FLOAT_MAT4&&(c=4),t[s]={type:a.type,location:e.getAttribLocation(n,s),locationSize:c}}return t}function En(e){return e!==""}function Qr(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function Jr(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const Pd=/^[ \t]*#include +<([\w\d./]+)>/gm;function yi(e){return e.replace(Pd,Ld)}const yd=new Map;function Ld(e,n){let t=Ie[n];if(t===void 0){const i=yd.get(n);if(i!==void 0)t=Ie[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,i);else throw new Error("Can not resolve #include <"+n+">")}return yi(t)}const Ud=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jr(e){return e.replace(Ud,Dd)}function Dd(e,n,t,i){let r="";for(let a=parseInt(n);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function ea(e){let n=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}function Id(e){let n="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===ua?n="SHADOWMAP_TYPE_PCF":e.shadowMapType===jo?n="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===It&&(n="SHADOWMAP_TYPE_VSM"),n}function Nd(e){let n="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case wn:case un:n="ENVMAP_TYPE_CUBE";break;case jn:n="ENVMAP_TYPE_CUBE_UV";break}return n}function Od(e){let n="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===un&&(n="ENVMAP_MODE_REFRACTION"),n}function Fd(e){let n="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case ps:n="ENVMAP_BLENDING_MULTIPLY";break;case us:n="ENVMAP_BLENDING_MIX";break;case ds:n="ENVMAP_BLENDING_ADD";break}return n}function Bd(e){const n=e.envMapCubeUVHeight;if(n===null)return null;const t=Math.log2(n)-2,i=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Gd(e,n,t,i){const r=e.getContext(),a=t.defines;let s=t.vertexShader,c=t.fragmentShader;const p=Id(t),u=Nd(t),m=Od(t),_=Fd(t),g=Bd(t),v=bd(t),E=Cd(a),x=r.createProgram();let f,o,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(En).join(`
`),f.length>0&&(f+=`
`),o=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(En).join(`
`),o.length>0&&(o+=`
`)):(f=[ea(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(En).join(`
`),o=[ea(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+m:"",t.envMap?"#define "+_:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bt?"#define TONE_MAPPING":"",t.toneMapping!==Bt?Ie.tonemapping_pars_fragment:"",t.toneMapping!==Bt?Ad("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ie.colorspace_pars_fragment,Td("linearToOutputTexel",t.outputColorSpace),Rd(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(En).join(`
`)),s=yi(s),s=Qr(s,t),s=Jr(s,t),c=yi(c),c=Qr(c,t),c=Jr(c,t),s=jr(s),c=jr(c),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,f=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,o=["#define varying in",t.glslVersion===Lr?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Lr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+o);const C=T+f+s,A=T+o+c,O=Kr(r,r.VERTEX_SHADER,C),P=Kr(r,r.FRAGMENT_SHADER,A);r.attachShader(x,O),r.attachShader(x,P),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function N(R){if(e.debug.checkShaderErrors){const y=r.getProgramInfoLog(x)||"",D=r.getShaderInfoLog(O)||"",B=r.getShaderInfoLog(P)||"",X=y.trim(),H=D.trim(),Q=B.trim();let z=!0,se=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(z=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,x,O,P);else{const xe=Zr(r,O,"vertex"),Ue=Zr(r,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+X+`
`+xe+`
`+Ue)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(H===""||Q==="")&&(se=!1);se&&(R.diagnostics={runnable:z,programLog:X,vertexShader:{log:H,prefix:f},fragmentShader:{log:Q,prefix:o}})}r.deleteShader(O),r.deleteShader(P),V=new kn(r,x),S=wd(r,x)}let V;this.getUniforms=function(){return V===void 0&&N(this),V};let S;this.getAttributes=function(){return S===void 0&&N(this),S};let l=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return l===!1&&(l=r.getProgramParameter(x,Sd)),l},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ed++,this.cacheKey=n,this.usedTimes=1,this.program=x,this.vertexShader=O,this.fragmentShader=P,this}let Hd=0;class Vd{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const t=n.vertexShader,i=n.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),s=this._getShaderCacheForMaterial(n);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new kd(n),t.set(n,i)),i}}class kd{constructor(n){this.id=Hd++,this.code=n,this.usedTimes=0}}function zd(e,n,t,i,r,a,s){const c=new Jo,p=new Vd,u=new Set,m=[],_=r.logarithmicDepthBuffer,g=r.vertexTextures;let v=r.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return u.add(S),S===0?"uv":`uv${S}`}function f(S,l,R,y,D){const B=y.fog,X=D.geometry,H=S.isMeshStandardMaterial?y.environment:null,Q=(S.isMeshStandardMaterial?t:n).get(S.envMap||H),z=Q&&Q.mapping===jn?Q.image.height:null,se=E[S.type];S.precision!==null&&(v=r.getMaxPrecision(S.precision),v!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",v,"instead."));const xe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ue=xe!==void 0?xe.length:0;let He=0;X.morphAttributes.position!==void 0&&(He=1),X.morphAttributes.normal!==void 0&&(He=2),X.morphAttributes.color!==void 0&&(He=3);let tt,je,We,Y;if(se){const Ve=Ut[se];tt=Ve.vertexShader,je=Ve.fragmentShader}else tt=S.vertexShader,je=S.fragmentShader,p.update(S),We=p.getVertexShaderID(S),Y=p.getFragmentShaderID(S);const $=e.getRenderTarget(),fe=e.state.buffers.depth.getReversed(),we=D.isInstancedMesh===!0,Se=D.isBatchedMesh===!0,Oe=!!S.map,ft=!!S.matcap,b=!!Q,$e=!!S.aoMap,ye=!!S.lightMap,Re=!!S.bumpMap,pe=!!S.normalMap,Ze=!!S.displacementMap,he=!!S.emissiveMap,De=!!S.metalnessMap,lt=!!S.roughnessMap,nt=S.anisotropy>0,M=S.clearcoat>0,d=S.dispersion>0,I=S.iridescence>0,W=S.sheen>0,K=S.transmission>0,k=nt&&!!S.anisotropyMap,ve=M&&!!S.clearcoatMap,te=M&&!!S.clearcoatNormalMap,me=M&&!!S.clearcoatRoughnessMap,_e=I&&!!S.iridescenceMap,j=I&&!!S.iridescenceThicknessMap,oe=W&&!!S.sheenColorMap,Ae=W&&!!S.sheenRoughnessMap,ge=!!S.specularMap,re=!!S.specularColorMap,Le=!!S.specularIntensityMap,w=K&&!!S.transmissionMap,ee=K&&!!S.thicknessMap,ne=!!S.gradientMap,ce=!!S.alphaMap,Z=S.alphaTest>0,q=!!S.alphaHash,ue=!!S.extensions;let Pe=Bt;S.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Pe=e.toneMapping);const Ye={shaderID:se,shaderType:S.type,shaderName:S.name,vertexShader:tt,fragmentShader:je,defines:S.defines,customVertexShaderID:We,customFragmentShaderID:Y,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:v,batching:Se,batchingColor:Se&&D._colorsTexture!==null,instancing:we,instancingColor:we&&D.instanceColor!==null,instancingMorph:we&&D.morphTexture!==null,supportsVertexTextures:g,outputColorSpace:$===null?e.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Qn,alphaToCoverage:!!S.alphaToCoverage,map:Oe,matcap:ft,envMap:b,envMapMode:b&&Q.mapping,envMapCubeUVHeight:z,aoMap:$e,lightMap:ye,bumpMap:Re,normalMap:pe,displacementMap:g&&Ze,emissiveMap:he,normalMapObjectSpace:pe&&S.normalMapType===qo,normalMapTangentSpace:pe&&S.normalMapType===Yo,metalnessMap:De,roughnessMap:lt,anisotropy:nt,anisotropyMap:k,clearcoat:M,clearcoatMap:ve,clearcoatNormalMap:te,clearcoatRoughnessMap:me,dispersion:d,iridescence:I,iridescenceMap:_e,iridescenceThicknessMap:j,sheen:W,sheenColorMap:oe,sheenRoughnessMap:Ae,specularMap:ge,specularColorMap:re,specularIntensityMap:Le,transmission:K,transmissionMap:w,thicknessMap:ee,gradientMap:ne,opaque:S.transparent===!1&&S.blending===Hn&&S.alphaToCoverage===!1,alphaMap:ce,alphaTest:Z,alphaHash:q,combine:S.combine,mapUv:Oe&&x(S.map.channel),aoMapUv:$e&&x(S.aoMap.channel),lightMapUv:ye&&x(S.lightMap.channel),bumpMapUv:Re&&x(S.bumpMap.channel),normalMapUv:pe&&x(S.normalMap.channel),displacementMapUv:Ze&&x(S.displacementMap.channel),emissiveMapUv:he&&x(S.emissiveMap.channel),metalnessMapUv:De&&x(S.metalnessMap.channel),roughnessMapUv:lt&&x(S.roughnessMap.channel),anisotropyMapUv:k&&x(S.anisotropyMap.channel),clearcoatMapUv:ve&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:te&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:j&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&x(S.sheenRoughnessMap.channel),specularMapUv:ge&&x(S.specularMap.channel),specularColorMapUv:re&&x(S.specularColorMap.channel),specularIntensityMapUv:Le&&x(S.specularIntensityMap.channel),transmissionMapUv:w&&x(S.transmissionMap.channel),thicknessMapUv:ee&&x(S.thicknessMap.channel),alphaMapUv:ce&&x(S.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(pe||nt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!X.attributes.uv&&(Oe||ce),fog:!!B,useFog:S.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:fe,skinning:D.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Ue,morphTextureStride:He,numDirLights:l.directional.length,numPointLights:l.point.length,numSpotLights:l.spot.length,numSpotLightMaps:l.spotLightMap.length,numRectAreaLights:l.rectArea.length,numHemiLights:l.hemi.length,numDirLightShadows:l.directionalShadowMap.length,numPointLightShadows:l.pointShadowMap.length,numSpotLightShadows:l.spotShadowMap.length,numSpotLightShadowsWithMaps:l.numSpotLightShadowsWithMaps,numLightProbes:l.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:S.dithering,shadowMapEnabled:e.shadowMap.enabled&&R.length>0,shadowMapType:e.shadowMap.type,toneMapping:Pe,decodeVideoTexture:Oe&&S.map.isVideoTexture===!0&&rt.getTransfer(S.map.colorSpace)===Ke,decodeVideoTextureEmissive:he&&S.emissiveMap.isVideoTexture===!0&&rt.getTransfer(S.emissiveMap.colorSpace)===Ke,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ct,flipSided:S.side===xt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ue&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&S.extensions.multiDraw===!0||Se)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ye.vertexUv1s=u.has(1),Ye.vertexUv2s=u.has(2),Ye.vertexUv3s=u.has(3),u.clear(),Ye}function o(S){const l=[];if(S.shaderID?l.push(S.shaderID):(l.push(S.customVertexShaderID),l.push(S.customFragmentShaderID)),S.defines!==void 0)for(const R in S.defines)l.push(R),l.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(T(l,S),C(l,S),l.push(e.outputColorSpace)),l.push(S.customProgramCacheKey),l.join()}function T(S,l){S.push(l.precision),S.push(l.outputColorSpace),S.push(l.envMapMode),S.push(l.envMapCubeUVHeight),S.push(l.mapUv),S.push(l.alphaMapUv),S.push(l.lightMapUv),S.push(l.aoMapUv),S.push(l.bumpMapUv),S.push(l.normalMapUv),S.push(l.displacementMapUv),S.push(l.emissiveMapUv),S.push(l.metalnessMapUv),S.push(l.roughnessMapUv),S.push(l.anisotropyMapUv),S.push(l.clearcoatMapUv),S.push(l.clearcoatNormalMapUv),S.push(l.clearcoatRoughnessMapUv),S.push(l.iridescenceMapUv),S.push(l.iridescenceThicknessMapUv),S.push(l.sheenColorMapUv),S.push(l.sheenRoughnessMapUv),S.push(l.specularMapUv),S.push(l.specularColorMapUv),S.push(l.specularIntensityMapUv),S.push(l.transmissionMapUv),S.push(l.thicknessMapUv),S.push(l.combine),S.push(l.fogExp2),S.push(l.sizeAttenuation),S.push(l.morphTargetsCount),S.push(l.morphAttributeCount),S.push(l.numDirLights),S.push(l.numPointLights),S.push(l.numSpotLights),S.push(l.numSpotLightMaps),S.push(l.numHemiLights),S.push(l.numRectAreaLights),S.push(l.numDirLightShadows),S.push(l.numPointLightShadows),S.push(l.numSpotLightShadows),S.push(l.numSpotLightShadowsWithMaps),S.push(l.numLightProbes),S.push(l.shadowMapType),S.push(l.toneMapping),S.push(l.numClippingPlanes),S.push(l.numClipIntersection),S.push(l.depthPacking)}function C(S,l){c.disableAll(),l.supportsVertexTextures&&c.enable(0),l.instancing&&c.enable(1),l.instancingColor&&c.enable(2),l.instancingMorph&&c.enable(3),l.matcap&&c.enable(4),l.envMap&&c.enable(5),l.normalMapObjectSpace&&c.enable(6),l.normalMapTangentSpace&&c.enable(7),l.clearcoat&&c.enable(8),l.iridescence&&c.enable(9),l.alphaTest&&c.enable(10),l.vertexColors&&c.enable(11),l.vertexAlphas&&c.enable(12),l.vertexUv1s&&c.enable(13),l.vertexUv2s&&c.enable(14),l.vertexUv3s&&c.enable(15),l.vertexTangents&&c.enable(16),l.anisotropy&&c.enable(17),l.alphaHash&&c.enable(18),l.batching&&c.enable(19),l.dispersion&&c.enable(20),l.batchingColor&&c.enable(21),l.gradientMap&&c.enable(22),S.push(c.mask),c.disableAll(),l.fog&&c.enable(0),l.useFog&&c.enable(1),l.flatShading&&c.enable(2),l.logarithmicDepthBuffer&&c.enable(3),l.reversedDepthBuffer&&c.enable(4),l.skinning&&c.enable(5),l.morphTargets&&c.enable(6),l.morphNormals&&c.enable(7),l.morphColors&&c.enable(8),l.premultipliedAlpha&&c.enable(9),l.shadowMapEnabled&&c.enable(10),l.doubleSided&&c.enable(11),l.flipSided&&c.enable(12),l.useDepthPacking&&c.enable(13),l.dithering&&c.enable(14),l.transmission&&c.enable(15),l.sheen&&c.enable(16),l.opaque&&c.enable(17),l.pointsUvs&&c.enable(18),l.decodeVideoTexture&&c.enable(19),l.decodeVideoTextureEmissive&&c.enable(20),l.alphaToCoverage&&c.enable(21),S.push(c.mask)}function A(S){const l=E[S.type];let R;if(l){const y=Ut[l];R=Xo.clone(y.uniforms)}else R=S.uniforms;return R}function O(S,l){let R;for(let y=0,D=m.length;y<D;y++){const B=m[y];if(B.cacheKey===l){R=B,++R.usedTimes;break}}return R===void 0&&(R=new Gd(e,l,S,a),m.push(R)),R}function P(S){if(--S.usedTimes===0){const l=m.indexOf(S);m[l]=m[m.length-1],m.pop(),S.destroy()}}function N(S){p.remove(S)}function V(){p.dispose()}return{getParameters:f,getProgramCacheKey:o,getUniforms:A,acquireProgram:O,releaseProgram:P,releaseShaderCache:N,programs:m,dispose:V}}function Wd(){let e=new WeakMap;function n(s){return e.has(s)}function t(s){let c=e.get(s);return c===void 0&&(c={},e.set(s,c)),c}function i(s){e.delete(s)}function r(s,c,p){e.get(s)[c]=p}function a(){e=new WeakMap}return{has:n,get:t,remove:i,update:r,dispose:a}}function Xd(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.z!==n.z?e.z-n.z:e.id-n.id}function ta(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function na(){const e=[];let n=0;const t=[],i=[],r=[];function a(){n=0,t.length=0,i.length=0,r.length=0}function s(_,g,v,E,x,f){let o=e[n];return o===void 0?(o={id:_.id,object:_,geometry:g,material:v,groupOrder:E,renderOrder:_.renderOrder,z:x,group:f},e[n]=o):(o.id=_.id,o.object=_,o.geometry=g,o.material=v,o.groupOrder=E,o.renderOrder=_.renderOrder,o.z=x,o.group=f),n++,o}function c(_,g,v,E,x,f){const o=s(_,g,v,E,x,f);v.transmission>0?i.push(o):v.transparent===!0?r.push(o):t.push(o)}function p(_,g,v,E,x,f){const o=s(_,g,v,E,x,f);v.transmission>0?i.unshift(o):v.transparent===!0?r.unshift(o):t.unshift(o)}function u(_,g){t.length>1&&t.sort(_||Xd),i.length>1&&i.sort(g||ta),r.length>1&&r.sort(g||ta)}function m(){for(let _=n,g=e.length;_<g;_++){const v=e[_];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:i,transparent:r,init:a,push:c,unshift:p,finish:m,sort:u}}function Yd(){let e=new WeakMap;function n(i,r){const a=e.get(i);let s;return a===void 0?(s=new na,e.set(i,[s])):r>=a.length?(s=new na,a.push(s)):s=a[r],s}function t(){e=new WeakMap}return{get:n,dispose:t}}function qd(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={direction:new Fe,color:new ke};break;case"SpotLight":t={position:new Fe,direction:new Fe,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Fe,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Fe,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new Fe,halfWidth:new Fe,halfHeight:new Fe};break}return e[n.id]=t,t}}}function Kd(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let $d=0;function Zd(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function Qd(e){const n=new qd,t=Kd(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new Fe);const r=new Fe,a=new An,s=new An;function c(u){let m=0,_=0,g=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let v=0,E=0,x=0,f=0,o=0,T=0,C=0,A=0,O=0,P=0,N=0;u.sort(Zd);for(let S=0,l=u.length;S<l;S++){const R=u[S],y=R.color,D=R.intensity,B=R.distance,X=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)m+=y.r*D,_+=y.g*D,g+=y.b*D;else if(R.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(R.sh.coefficients[H],D);N++}else if(R.isDirectionalLight){const H=n.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const Q=R.shadow,z=t.get(R);z.shadowIntensity=Q.intensity,z.shadowBias=Q.bias,z.shadowNormalBias=Q.normalBias,z.shadowRadius=Q.radius,z.shadowMapSize=Q.mapSize,i.directionalShadow[v]=z,i.directionalShadowMap[v]=X,i.directionalShadowMatrix[v]=R.shadow.matrix,T++}i.directional[v]=H,v++}else if(R.isSpotLight){const H=n.get(R);H.position.setFromMatrixPosition(R.matrixWorld),H.color.copy(y).multiplyScalar(D),H.distance=B,H.coneCos=Math.cos(R.angle),H.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),H.decay=R.decay,i.spot[x]=H;const Q=R.shadow;if(R.map&&(i.spotLightMap[O]=R.map,O++,Q.updateMatrices(R),R.castShadow&&P++),i.spotLightMatrix[x]=Q.matrix,R.castShadow){const z=t.get(R);z.shadowIntensity=Q.intensity,z.shadowBias=Q.bias,z.shadowNormalBias=Q.normalBias,z.shadowRadius=Q.radius,z.shadowMapSize=Q.mapSize,i.spotShadow[x]=z,i.spotShadowMap[x]=X,A++}x++}else if(R.isRectAreaLight){const H=n.get(R);H.color.copy(y).multiplyScalar(D),H.halfWidth.set(R.width*.5,0,0),H.halfHeight.set(0,R.height*.5,0),i.rectArea[f]=H,f++}else if(R.isPointLight){const H=n.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),H.distance=R.distance,H.decay=R.decay,R.castShadow){const Q=R.shadow,z=t.get(R);z.shadowIntensity=Q.intensity,z.shadowBias=Q.bias,z.shadowNormalBias=Q.normalBias,z.shadowRadius=Q.radius,z.shadowMapSize=Q.mapSize,z.shadowCameraNear=Q.camera.near,z.shadowCameraFar=Q.camera.far,i.pointShadow[E]=z,i.pointShadowMap[E]=X,i.pointShadowMatrix[E]=R.shadow.matrix,C++}i.point[E]=H,E++}else if(R.isHemisphereLight){const H=n.get(R);H.skyColor.copy(R.color).multiplyScalar(D),H.groundColor.copy(R.groundColor).multiplyScalar(D),i.hemi[o]=H,o++}}f>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ie.LTC_FLOAT_1,i.rectAreaLTC2=ie.LTC_FLOAT_2):(i.rectAreaLTC1=ie.LTC_HALF_1,i.rectAreaLTC2=ie.LTC_HALF_2)),i.ambient[0]=m,i.ambient[1]=_,i.ambient[2]=g;const V=i.hash;(V.directionalLength!==v||V.pointLength!==E||V.spotLength!==x||V.rectAreaLength!==f||V.hemiLength!==o||V.numDirectionalShadows!==T||V.numPointShadows!==C||V.numSpotShadows!==A||V.numSpotMaps!==O||V.numLightProbes!==N)&&(i.directional.length=v,i.spot.length=x,i.rectArea.length=f,i.point.length=E,i.hemi.length=o,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.pointShadow.length=C,i.pointShadowMap.length=C,i.spotShadow.length=A,i.spotShadowMap.length=A,i.directionalShadowMatrix.length=T,i.pointShadowMatrix.length=C,i.spotLightMatrix.length=A+O-P,i.spotLightMap.length=O,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=N,V.directionalLength=v,V.pointLength=E,V.spotLength=x,V.rectAreaLength=f,V.hemiLength=o,V.numDirectionalShadows=T,V.numPointShadows=C,V.numSpotShadows=A,V.numSpotMaps=O,V.numLightProbes=N,i.version=$d++)}function p(u,m){let _=0,g=0,v=0,E=0,x=0;const f=m.matrixWorldInverse;for(let o=0,T=u.length;o<T;o++){const C=u[o];if(C.isDirectionalLight){const A=i.directional[_];A.direction.setFromMatrixPosition(C.matrixWorld),r.setFromMatrixPosition(C.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(f),_++}else if(C.isSpotLight){const A=i.spot[v];A.position.setFromMatrixPosition(C.matrixWorld),A.position.applyMatrix4(f),A.direction.setFromMatrixPosition(C.matrixWorld),r.setFromMatrixPosition(C.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(f),v++}else if(C.isRectAreaLight){const A=i.rectArea[E];A.position.setFromMatrixPosition(C.matrixWorld),A.position.applyMatrix4(f),s.identity(),a.copy(C.matrixWorld),a.premultiply(f),s.extractRotation(a),A.halfWidth.set(C.width*.5,0,0),A.halfHeight.set(0,C.height*.5,0),A.halfWidth.applyMatrix4(s),A.halfHeight.applyMatrix4(s),E++}else if(C.isPointLight){const A=i.point[g];A.position.setFromMatrixPosition(C.matrixWorld),A.position.applyMatrix4(f),g++}else if(C.isHemisphereLight){const A=i.hemi[x];A.direction.setFromMatrixPosition(C.matrixWorld),A.direction.transformDirection(f),x++}}}return{setup:c,setupView:p,state:i}}function ia(e){const n=new Qd(e),t=[],i=[];function r(m){u.camera=m,t.length=0,i.length=0}function a(m){t.push(m)}function s(m){i.push(m)}function c(){n.setup(t)}function p(m){n.setupView(t,m)}const u={lightsArray:t,shadowsArray:i,camera:null,lights:n,transmissionRenderTarget:{}};return{init:r,state:u,setupLights:c,setupLightsView:p,pushLight:a,pushShadow:s}}function Jd(e){let n=new WeakMap;function t(r,a=0){const s=n.get(r);let c;return s===void 0?(c=new ia(e),n.set(r,[c])):a>=s.length?(c=new ia(e),s.push(c)):c=s[a],c}function i(){n=new WeakMap}return{get:t,dispose:i}}const jd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eu=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function tu(e,n,t){let i=new ca;const r=new pt,a=new pt,s=new gt,c=new yo({depthPacking:Lo}),p=new Uo,u={},m=t.maxTextureSize,_={[Rn]:xt,[xt]:Rn,[Ct]:Ct},g=new Vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:jd,fragmentShader:eu}),v=g.clone();v.defines.HORIZONTAL_PASS=1;const E=new Pn;E.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ct(E,g),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ua;let o=this.type;this.render=function(P,N,V){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||P.length===0)return;const S=e.getRenderTarget(),l=e.getActiveCubeFace(),R=e.getActiveMipmapLevel(),y=e.state;y.setBlending(jt),y.buffers.depth.getReversed()===!0?y.buffers.color.setClear(0,0,0,0):y.buffers.color.setClear(1,1,1,1),y.buffers.depth.setTest(!0),y.setScissorTest(!1);const D=o!==It&&this.type===It,B=o===It&&this.type!==It;for(let X=0,H=P.length;X<H;X++){const Q=P[X],z=Q.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);const se=z.getFrameExtents();if(r.multiply(se),a.copy(z.mapSize),(r.x>m||r.y>m)&&(r.x>m&&(a.x=Math.floor(m/se.x),r.x=a.x*se.x,z.mapSize.x=a.x),r.y>m&&(a.y=Math.floor(m/se.y),r.y=a.y*se.y,z.mapSize.y=a.y)),z.map===null||D===!0||B===!0){const Ue=this.type!==It?{minFilter:Mn,magFilter:Mn}:{};z.map!==null&&z.map.dispose(),z.map=new en(r.x,r.y,Ue),z.map.texture.name=Q.name+".shadowMap",z.camera.updateProjectionMatrix()}e.setRenderTarget(z.map),e.clear();const xe=z.getViewportCount();for(let Ue=0;Ue<xe;Ue++){const He=z.getViewport(Ue);s.set(a.x*He.x,a.y*He.y,a.x*He.z,a.y*He.w),y.viewport(s),z.updateMatrices(Q,Ue),i=z.getFrustum(),A(N,V,z.camera,Q,this.type)}z.isPointLightShadow!==!0&&this.type===It&&T(z,V),z.needsUpdate=!1}o=this.type,f.needsUpdate=!1,e.setRenderTarget(S,l,R)};function T(P,N){const V=n.update(x);g.defines.VSM_SAMPLES!==P.blurSamples&&(g.defines.VSM_SAMPLES=P.blurSamples,v.defines.VSM_SAMPLES=P.blurSamples,g.needsUpdate=!0,v.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new en(r.x,r.y)),g.uniforms.shadow_pass.value=P.map.texture,g.uniforms.resolution.value=P.mapSize,g.uniforms.radius.value=P.radius,e.setRenderTarget(P.mapPass),e.clear(),e.renderBufferDirect(N,null,V,g,x,null),v.uniforms.shadow_pass.value=P.mapPass.texture,v.uniforms.resolution.value=P.mapSize,v.uniforms.radius.value=P.radius,e.setRenderTarget(P.map),e.clear(),e.renderBufferDirect(N,null,V,v,x,null)}function C(P,N,V,S){let l=null;const R=V.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(R!==void 0)l=R;else if(l=V.isPointLight===!0?p:c,e.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0||N.alphaToCoverage===!0){const y=l.uuid,D=N.uuid;let B=u[y];B===void 0&&(B={},u[y]=B);let X=B[D];X===void 0&&(X=l.clone(),B[D]=X,N.addEventListener("dispose",O)),l=X}if(l.visible=N.visible,l.wireframe=N.wireframe,S===It?l.side=N.shadowSide!==null?N.shadowSide:N.side:l.side=N.shadowSide!==null?N.shadowSide:_[N.side],l.alphaMap=N.alphaMap,l.alphaTest=N.alphaToCoverage===!0?.5:N.alphaTest,l.map=N.map,l.clipShadows=N.clipShadows,l.clippingPlanes=N.clippingPlanes,l.clipIntersection=N.clipIntersection,l.displacementMap=N.displacementMap,l.displacementScale=N.displacementScale,l.displacementBias=N.displacementBias,l.wireframeLinewidth=N.wireframeLinewidth,l.linewidth=N.linewidth,V.isPointLight===!0&&l.isMeshDistanceMaterial===!0){const y=e.properties.get(l);y.light=V}return l}function A(P,N,V,S,l){if(P.visible===!1)return;if(P.layers.test(N.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&l===It)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,P.matrixWorld);const D=n.update(P),B=P.material;if(Array.isArray(B)){const X=D.groups;for(let H=0,Q=X.length;H<Q;H++){const z=X[H],se=B[z.materialIndex];if(se&&se.visible){const xe=C(P,se,S,l);P.onBeforeShadow(e,P,N,V,D,xe,z),e.renderBufferDirect(V,null,D,xe,P,z),P.onAfterShadow(e,P,N,V,D,xe,z)}}}else if(B.visible){const X=C(P,B,S,l);P.onBeforeShadow(e,P,N,V,D,X,null),e.renderBufferDirect(V,null,D,X,P,null),P.onAfterShadow(e,P,N,V,D,X,null)}}const y=P.children;for(let D=0,B=y.length;D<B;D++)A(y[D],N,V,S,l)}function O(P){P.target.removeEventListener("dispose",O);for(const V in u){const S=u[V],l=P.target.uuid;l in S&&(S[l].dispose(),delete S[l])}}}const nu={[Ci]:bi,[Ri]:xi,[Ai]:Mi,[Xn]:Ti,[bi]:Ci,[xi]:Ri,[Mi]:Ai,[Ti]:Xn};function iu(e,n){function t(){let w=!1;const ee=new gt;let ne=null;const ce=new gt(0,0,0,0);return{setMask:function(Z){ne!==Z&&!w&&(e.colorMask(Z,Z,Z,Z),ne=Z)},setLocked:function(Z){w=Z},setClear:function(Z,q,ue,Pe,Ye){Ye===!0&&(Z*=Pe,q*=Pe,ue*=Pe),ee.set(Z,q,ue,Pe),ce.equals(ee)===!1&&(e.clearColor(Z,q,ue,Pe),ce.copy(ee))},reset:function(){w=!1,ne=null,ce.set(-1,0,0,0)}}}function i(){let w=!1,ee=!1,ne=null,ce=null,Z=null;return{setReversed:function(q){if(ee!==q){const ue=n.get("EXT_clip_control");q?ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.ZERO_TO_ONE_EXT):ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.NEGATIVE_ONE_TO_ONE_EXT),ee=q;const Pe=Z;Z=null,this.setClear(Pe)}},getReversed:function(){return ee},setTest:function(q){q?$(e.DEPTH_TEST):fe(e.DEPTH_TEST)},setMask:function(q){ne!==q&&!w&&(e.depthMask(q),ne=q)},setFunc:function(q){if(ee&&(q=nu[q]),ce!==q){switch(q){case Ci:e.depthFunc(e.NEVER);break;case bi:e.depthFunc(e.ALWAYS);break;case Ri:e.depthFunc(e.LESS);break;case Xn:e.depthFunc(e.LEQUAL);break;case Ai:e.depthFunc(e.EQUAL);break;case Ti:e.depthFunc(e.GEQUAL);break;case xi:e.depthFunc(e.GREATER);break;case Mi:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ce=q}},setLocked:function(q){w=q},setClear:function(q){Z!==q&&(ee&&(q=1-q),e.clearDepth(q),Z=q)},reset:function(){w=!1,ne=null,ce=null,Z=null,ee=!1}}}function r(){let w=!1,ee=null,ne=null,ce=null,Z=null,q=null,ue=null,Pe=null,Ye=null;return{setTest:function(Ve){w||(Ve?$(e.STENCIL_TEST):fe(e.STENCIL_TEST))},setMask:function(Ve){ee!==Ve&&!w&&(e.stencilMask(Ve),ee=Ve)},setFunc:function(Ve,Dt,yt){(ne!==Ve||ce!==Dt||Z!==yt)&&(e.stencilFunc(Ve,Dt,yt),ne=Ve,ce=Dt,Z=yt)},setOp:function(Ve,Dt,yt){(q!==Ve||ue!==Dt||Pe!==yt)&&(e.stencilOp(Ve,Dt,yt),q=Ve,ue=Dt,Pe=yt)},setLocked:function(Ve){w=Ve},setClear:function(Ve){Ye!==Ve&&(e.clearStencil(Ve),Ye=Ve)},reset:function(){w=!1,ee=null,ne=null,ce=null,Z=null,q=null,ue=null,Pe=null,Ye=null}}}const a=new t,s=new i,c=new r,p=new WeakMap,u=new WeakMap;let m={},_={},g=new WeakMap,v=[],E=null,x=!1,f=null,o=null,T=null,C=null,A=null,O=null,P=null,N=new ke(0,0,0),V=0,S=!1,l=null,R=null,y=null,D=null,B=null;const X=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,Q=0;const z=e.getParameter(e.VERSION);z.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(z)[1]),H=Q>=1):z.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),H=Q>=2);let se=null,xe={};const Ue=e.getParameter(e.SCISSOR_BOX),He=e.getParameter(e.VIEWPORT),tt=new gt().fromArray(Ue),je=new gt().fromArray(He);function We(w,ee,ne,ce){const Z=new Uint8Array(4),q=e.createTexture();e.bindTexture(w,q),e.texParameteri(w,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(w,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let ue=0;ue<ne;ue++)w===e.TEXTURE_3D||w===e.TEXTURE_2D_ARRAY?e.texImage3D(ee,0,e.RGBA,1,1,ce,0,e.RGBA,e.UNSIGNED_BYTE,Z):e.texImage2D(ee+ue,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Z);return q}const Y={};Y[e.TEXTURE_2D]=We(e.TEXTURE_2D,e.TEXTURE_2D,1),Y[e.TEXTURE_CUBE_MAP]=We(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[e.TEXTURE_2D_ARRAY]=We(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Y[e.TEXTURE_3D]=We(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),c.setClear(0),$(e.DEPTH_TEST),s.setFunc(Xn),Re(!1),pe(br),$(e.CULL_FACE),$e(jt);function $(w){m[w]!==!0&&(e.enable(w),m[w]=!0)}function fe(w){m[w]!==!1&&(e.disable(w),m[w]=!1)}function we(w,ee){return _[w]!==ee?(e.bindFramebuffer(w,ee),_[w]=ee,w===e.DRAW_FRAMEBUFFER&&(_[e.FRAMEBUFFER]=ee),w===e.FRAMEBUFFER&&(_[e.DRAW_FRAMEBUFFER]=ee),!0):!1}function Se(w,ee){let ne=v,ce=!1;if(w){ne=g.get(ee),ne===void 0&&(ne=[],g.set(ee,ne));const Z=w.textures;if(ne.length!==Z.length||ne[0]!==e.COLOR_ATTACHMENT0){for(let q=0,ue=Z.length;q<ue;q++)ne[q]=e.COLOR_ATTACHMENT0+q;ne.length=Z.length,ce=!0}}else ne[0]!==e.BACK&&(ne[0]=e.BACK,ce=!0);ce&&e.drawBuffers(ne)}function Oe(w){return E!==w?(e.useProgram(w),E=w,!0):!1}const ft={[_n]:e.FUNC_ADD,[no]:e.FUNC_SUBTRACT,[to]:e.FUNC_REVERSE_SUBTRACT};ft[hs]=e.MIN,ft[ms]=e.MAX;const b={[vo]:e.ZERO,[go]:e.ONE,[_o]:e.SRC_COLOR,[mo]:e.SRC_ALPHA,[ho]:e.SRC_ALPHA_SATURATE,[po]:e.DST_COLOR,[uo]:e.DST_ALPHA,[fo]:e.ONE_MINUS_SRC_COLOR,[co]:e.ONE_MINUS_SRC_ALPHA,[lo]:e.ONE_MINUS_DST_COLOR,[so]:e.ONE_MINUS_DST_ALPHA,[oo]:e.CONSTANT_COLOR,[ao]:e.ONE_MINUS_CONSTANT_COLOR,[ro]:e.CONSTANT_ALPHA,[io]:e.ONE_MINUS_CONSTANT_ALPHA};function $e(w,ee,ne,ce,Z,q,ue,Pe,Ye,Ve){if(w===jt){x===!0&&(fe(e.BLEND),x=!1);return}if(x===!1&&($(e.BLEND),x=!0),w!==zo){if(w!==f||Ve!==S){if((o!==_n||A!==_n)&&(e.blendEquation(e.FUNC_ADD),o=_n,A=_n),Ve)switch(w){case Hn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case dn:e.blendFunc(e.ONE,e.ONE);break;case wr:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Cr:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",w);break}else switch(w){case Hn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case dn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case wr:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cr:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",w);break}T=null,C=null,O=null,P=null,N.set(0,0,0),V=0,f=w,S=Ve}return}Z=Z||ee,q=q||ne,ue=ue||ce,(ee!==o||Z!==A)&&(e.blendEquationSeparate(ft[ee],ft[Z]),o=ee,A=Z),(ne!==T||ce!==C||q!==O||ue!==P)&&(e.blendFuncSeparate(b[ne],b[ce],b[q],b[ue]),T=ne,C=ce,O=q,P=ue),(Pe.equals(N)===!1||Ye!==V)&&(e.blendColor(Pe.r,Pe.g,Pe.b,Ye),N.copy(Pe),V=Ye),f=w,S=!1}function ye(w,ee){w.side===Ct?fe(e.CULL_FACE):$(e.CULL_FACE);let ne=w.side===xt;ee&&(ne=!ne),Re(ne),w.blending===Hn&&w.transparent===!1?$e(jt):$e(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),s.setFunc(w.depthFunc),s.setTest(w.depthTest),s.setMask(w.depthWrite),a.setMask(w.colorWrite);const ce=w.stencilWrite;c.setTest(ce),ce&&(c.setMask(w.stencilWriteMask),c.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),c.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),he(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?$(e.SAMPLE_ALPHA_TO_COVERAGE):fe(e.SAMPLE_ALPHA_TO_COVERAGE)}function Re(w){l!==w&&(w?e.frontFace(e.CW):e.frontFace(e.CCW),l=w)}function pe(w){w!==Vo?($(e.CULL_FACE),w!==R&&(w===br?e.cullFace(e.BACK):w===ko?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):fe(e.CULL_FACE),R=w}function Ze(w){w!==y&&(H&&e.lineWidth(w),y=w)}function he(w,ee,ne){w?($(e.POLYGON_OFFSET_FILL),(D!==ee||B!==ne)&&(e.polygonOffset(ee,ne),D=ee,B=ne)):fe(e.POLYGON_OFFSET_FILL)}function De(w){w?$(e.SCISSOR_TEST):fe(e.SCISSOR_TEST)}function lt(w){w===void 0&&(w=e.TEXTURE0+X-1),se!==w&&(e.activeTexture(w),se=w)}function nt(w,ee,ne){ne===void 0&&(se===null?ne=e.TEXTURE0+X-1:ne=se);let ce=xe[ne];ce===void 0&&(ce={type:void 0,texture:void 0},xe[ne]=ce),(ce.type!==w||ce.texture!==ee)&&(se!==ne&&(e.activeTexture(ne),se=ne),e.bindTexture(w,ee||Y[w]),ce.type=w,ce.texture=ee)}function M(){const w=xe[se];w!==void 0&&w.type!==void 0&&(e.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)}function d(){try{e.compressedTexImage2D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function I(){try{e.compressedTexImage3D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function W(){try{e.texSubImage2D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function K(){try{e.texSubImage3D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function k(){try{e.compressedTexSubImage2D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function ve(){try{e.compressedTexSubImage3D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function te(){try{e.texStorage2D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function me(){try{e.texStorage3D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function _e(){try{e.texImage2D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function j(){try{e.texImage3D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function oe(w){tt.equals(w)===!1&&(e.scissor(w.x,w.y,w.z,w.w),tt.copy(w))}function Ae(w){je.equals(w)===!1&&(e.viewport(w.x,w.y,w.z,w.w),je.copy(w))}function ge(w,ee){let ne=u.get(ee);ne===void 0&&(ne=new WeakMap,u.set(ee,ne));let ce=ne.get(w);ce===void 0&&(ce=e.getUniformBlockIndex(ee,w.name),ne.set(w,ce))}function re(w,ee){const ce=u.get(ee).get(w);p.get(ee)!==ce&&(e.uniformBlockBinding(ee,ce,w.__bindingPointIndex),p.set(ee,ce))}function Le(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),m={},se=null,xe={},_={},g=new WeakMap,v=[],E=null,x=!1,f=null,o=null,T=null,C=null,A=null,O=null,P=null,N=new ke(0,0,0),V=0,S=!1,l=null,R=null,y=null,D=null,B=null,tt.set(0,0,e.canvas.width,e.canvas.height),je.set(0,0,e.canvas.width,e.canvas.height),a.reset(),s.reset(),c.reset()}return{buffers:{color:a,depth:s,stencil:c},enable:$,disable:fe,bindFramebuffer:we,drawBuffers:Se,useProgram:Oe,setBlending:$e,setMaterial:ye,setFlipSided:Re,setCullFace:pe,setLineWidth:Ze,setPolygonOffset:he,setScissorTest:De,activeTexture:lt,bindTexture:nt,unbindTexture:M,compressedTexImage2D:d,compressedTexImage3D:I,texImage2D:_e,texImage3D:j,updateUBOMapping:ge,uniformBlockBinding:re,texStorage2D:te,texStorage3D:me,texSubImage2D:W,texSubImage3D:K,compressedTexSubImage2D:k,compressedTexSubImage3D:ve,scissor:oe,viewport:Ae,reset:Le}}function ru(e,n,t,i,r,a,s){const c=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new pt,m=new WeakMap;let _;const g=new WeakMap;let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(M,d){return v?new OffscreenCanvas(M,d):fs("canvas")}function x(M,d,I){let W=1;const K=nt(M);if((K.width>I||K.height>I)&&(W=I/Math.max(K.width,K.height)),W<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){const k=Math.floor(W*K.width),ve=Math.floor(W*K.height);_===void 0&&(_=E(k,ve));const te=d?E(k,ve):_;return te.width=k,te.height=ve,te.getContext("2d").drawImage(M,0,0,k,ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+k+"x"+ve+")."),te}else return"data"in M&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),M;return M}function f(M){return M.generateMipmaps}function o(M){e.generateMipmap(M)}function T(M){return M.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?e.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function C(M,d,I,W,K=!1){if(M!==null){if(e[M]!==void 0)return e[M];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let k=d;if(d===e.RED&&(I===e.FLOAT&&(k=e.R32F),I===e.HALF_FLOAT&&(k=e.R16F),I===e.UNSIGNED_BYTE&&(k=e.R8)),d===e.RED_INTEGER&&(I===e.UNSIGNED_BYTE&&(k=e.R8UI),I===e.UNSIGNED_SHORT&&(k=e.R16UI),I===e.UNSIGNED_INT&&(k=e.R32UI),I===e.BYTE&&(k=e.R8I),I===e.SHORT&&(k=e.R16I),I===e.INT&&(k=e.R32I)),d===e.RG&&(I===e.FLOAT&&(k=e.RG32F),I===e.HALF_FLOAT&&(k=e.RG16F),I===e.UNSIGNED_BYTE&&(k=e.RG8)),d===e.RG_INTEGER&&(I===e.UNSIGNED_BYTE&&(k=e.RG8UI),I===e.UNSIGNED_SHORT&&(k=e.RG16UI),I===e.UNSIGNED_INT&&(k=e.RG32UI),I===e.BYTE&&(k=e.RG8I),I===e.SHORT&&(k=e.RG16I),I===e.INT&&(k=e.RG32I)),d===e.RGB_INTEGER&&(I===e.UNSIGNED_BYTE&&(k=e.RGB8UI),I===e.UNSIGNED_SHORT&&(k=e.RGB16UI),I===e.UNSIGNED_INT&&(k=e.RGB32UI),I===e.BYTE&&(k=e.RGB8I),I===e.SHORT&&(k=e.RGB16I),I===e.INT&&(k=e.RGB32I)),d===e.RGBA_INTEGER&&(I===e.UNSIGNED_BYTE&&(k=e.RGBA8UI),I===e.UNSIGNED_SHORT&&(k=e.RGBA16UI),I===e.UNSIGNED_INT&&(k=e.RGBA32UI),I===e.BYTE&&(k=e.RGBA8I),I===e.SHORT&&(k=e.RGBA16I),I===e.INT&&(k=e.RGBA32I)),d===e.RGB&&(I===e.UNSIGNED_INT_5_9_9_9_REV&&(k=e.RGB9_E5),I===e.UNSIGNED_INT_10F_11F_11F_REV&&(k=e.R11F_G11F_B10F)),d===e.RGBA){const ve=K?Ta:rt.getTransfer(W);I===e.FLOAT&&(k=e.RGBA32F),I===e.HALF_FLOAT&&(k=e.RGBA16F),I===e.UNSIGNED_BYTE&&(k=ve===Ke?e.SRGB8_ALPHA8:e.RGBA8),I===e.UNSIGNED_SHORT_4_4_4_4&&(k=e.RGBA4),I===e.UNSIGNED_SHORT_5_5_5_1&&(k=e.RGB5_A1)}return(k===e.R16F||k===e.R32F||k===e.RG16F||k===e.RG32F||k===e.RGBA16F||k===e.RGBA32F)&&n.get("EXT_color_buffer_float"),k}function A(M,d){let I;return M?d===null||d===Cn||d===bn?I=e.DEPTH24_STENCIL8:d===Qt?I=e.DEPTH32F_STENCIL8:d===Yn&&(I=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):d===null||d===Cn||d===bn?I=e.DEPTH_COMPONENT24:d===Qt?I=e.DEPTH_COMPONENT32F:d===Yn&&(I=e.DEPTH_COMPONENT16),I}function O(M,d){return f(M)===!0||M.isFramebufferTexture&&M.minFilter!==Mn&&M.minFilter!==sn?Math.log2(Math.max(d.width,d.height))+1:M.mipmaps!==void 0&&M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?d.mipmaps.length:1}function P(M){const d=M.target;d.removeEventListener("dispose",P),V(d),d.isVideoTexture&&m.delete(d)}function N(M){const d=M.target;d.removeEventListener("dispose",N),l(d)}function V(M){const d=i.get(M);if(d.__webglInit===void 0)return;const I=M.source,W=g.get(I);if(W){const K=W[d.__cacheKey];K.usedTimes--,K.usedTimes===0&&S(M),Object.keys(W).length===0&&g.delete(I)}i.remove(M)}function S(M){const d=i.get(M);e.deleteTexture(d.__webglTexture);const I=M.source,W=g.get(I);delete W[d.__cacheKey],s.memory.textures--}function l(M){const d=i.get(M);if(M.depthTexture&&(M.depthTexture.dispose(),i.remove(M.depthTexture)),M.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(d.__webglFramebuffer[W]))for(let K=0;K<d.__webglFramebuffer[W].length;K++)e.deleteFramebuffer(d.__webglFramebuffer[W][K]);else e.deleteFramebuffer(d.__webglFramebuffer[W]);d.__webglDepthbuffer&&e.deleteRenderbuffer(d.__webglDepthbuffer[W])}else{if(Array.isArray(d.__webglFramebuffer))for(let W=0;W<d.__webglFramebuffer.length;W++)e.deleteFramebuffer(d.__webglFramebuffer[W]);else e.deleteFramebuffer(d.__webglFramebuffer);if(d.__webglDepthbuffer&&e.deleteRenderbuffer(d.__webglDepthbuffer),d.__webglMultisampledFramebuffer&&e.deleteFramebuffer(d.__webglMultisampledFramebuffer),d.__webglColorRenderbuffer)for(let W=0;W<d.__webglColorRenderbuffer.length;W++)d.__webglColorRenderbuffer[W]&&e.deleteRenderbuffer(d.__webglColorRenderbuffer[W]);d.__webglDepthRenderbuffer&&e.deleteRenderbuffer(d.__webglDepthRenderbuffer)}const I=M.textures;for(let W=0,K=I.length;W<K;W++){const k=i.get(I[W]);k.__webglTexture&&(e.deleteTexture(k.__webglTexture),s.memory.textures--),i.remove(I[W])}i.remove(M)}let R=0;function y(){R=0}function D(){const M=R;return M>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+M+" texture units while this GPU supports only "+r.maxTextures),R+=1,M}function B(M){const d=[];return d.push(M.wrapS),d.push(M.wrapT),d.push(M.wrapR||0),d.push(M.magFilter),d.push(M.minFilter),d.push(M.anisotropy),d.push(M.internalFormat),d.push(M.format),d.push(M.type),d.push(M.generateMipmaps),d.push(M.premultiplyAlpha),d.push(M.flipY),d.push(M.unpackAlignment),d.push(M.colorSpace),d.join()}function X(M,d){const I=i.get(M);if(M.isVideoTexture&&De(M),M.isRenderTargetTexture===!1&&M.isExternalTexture!==!0&&M.version>0&&I.__version!==M.version){const W=M.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(I,M,d);return}}else M.isExternalTexture&&(I.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,I.__webglTexture,e.TEXTURE0+d)}function H(M,d){const I=i.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&I.__version!==M.version){Y(I,M,d);return}t.bindTexture(e.TEXTURE_2D_ARRAY,I.__webglTexture,e.TEXTURE0+d)}function Q(M,d){const I=i.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&I.__version!==M.version){Y(I,M,d);return}t.bindTexture(e.TEXTURE_3D,I.__webglTexture,e.TEXTURE0+d)}function z(M,d){const I=i.get(M);if(M.version>0&&I.__version!==M.version){$(I,M,d);return}t.bindTexture(e.TEXTURE_CUBE_MAP,I.__webglTexture,e.TEXTURE0+d)}const se={[Jn]:e.REPEAT,[Eo]:e.CLAMP_TO_EDGE,[So]:e.MIRRORED_REPEAT},xe={[Mn]:e.NEAREST,[Mo]:e.NEAREST_MIPMAP_NEAREST,[Dn]:e.NEAREST_MIPMAP_LINEAR,[sn]:e.LINEAR,[li]:e.LINEAR_MIPMAP_NEAREST,[Sn]:e.LINEAR_MIPMAP_LINEAR},Ue={[wo]:e.NEVER,[Co]:e.ALWAYS,[bo]:e.LESS,[da]:e.LEQUAL,[Ro]:e.EQUAL,[Ao]:e.GEQUAL,[To]:e.GREATER,[xo]:e.NOTEQUAL};function He(M,d){if(d.type===Qt&&n.has("OES_texture_float_linear")===!1&&(d.magFilter===sn||d.magFilter===li||d.magFilter===Dn||d.magFilter===Sn||d.minFilter===sn||d.minFilter===li||d.minFilter===Dn||d.minFilter===Sn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(M,e.TEXTURE_WRAP_S,se[d.wrapS]),e.texParameteri(M,e.TEXTURE_WRAP_T,se[d.wrapT]),(M===e.TEXTURE_3D||M===e.TEXTURE_2D_ARRAY)&&e.texParameteri(M,e.TEXTURE_WRAP_R,se[d.wrapR]),e.texParameteri(M,e.TEXTURE_MAG_FILTER,xe[d.magFilter]),e.texParameteri(M,e.TEXTURE_MIN_FILTER,xe[d.minFilter]),d.compareFunction&&(e.texParameteri(M,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(M,e.TEXTURE_COMPARE_FUNC,Ue[d.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(d.magFilter===Mn||d.minFilter!==Dn&&d.minFilter!==Sn||d.type===Qt&&n.has("OES_texture_float_linear")===!1)return;if(d.anisotropy>1||i.get(d).__currentAnisotropy){const I=n.get("EXT_texture_filter_anisotropic");e.texParameterf(M,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(d.anisotropy,r.getMaxAnisotropy())),i.get(d).__currentAnisotropy=d.anisotropy}}}function tt(M,d){let I=!1;M.__webglInit===void 0&&(M.__webglInit=!0,d.addEventListener("dispose",P));const W=d.source;let K=g.get(W);K===void 0&&(K={},g.set(W,K));const k=B(d);if(k!==M.__cacheKey){K[k]===void 0&&(K[k]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,I=!0),K[k].usedTimes++;const ve=K[M.__cacheKey];ve!==void 0&&(K[M.__cacheKey].usedTimes--,ve.usedTimes===0&&S(d)),M.__cacheKey=k,M.__webglTexture=K[k].texture}return I}function je(M,d,I){return Math.floor(Math.floor(M/I)/d)}function We(M,d,I,W){const k=M.updateRanges;if(k.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,d.width,d.height,I,W,d.data);else{k.sort((j,oe)=>j.start-oe.start);let ve=0;for(let j=1;j<k.length;j++){const oe=k[ve],Ae=k[j],ge=oe.start+oe.count,re=je(Ae.start,d.width,4),Le=je(oe.start,d.width,4);Ae.start<=ge+1&&re===Le&&je(Ae.start+Ae.count-1,d.width,4)===re?oe.count=Math.max(oe.count,Ae.start+Ae.count-oe.start):(++ve,k[ve]=Ae)}k.length=ve+1;const te=e.getParameter(e.UNPACK_ROW_LENGTH),me=e.getParameter(e.UNPACK_SKIP_PIXELS),_e=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,d.width);for(let j=0,oe=k.length;j<oe;j++){const Ae=k[j],ge=Math.floor(Ae.start/4),re=Math.ceil(Ae.count/4),Le=ge%d.width,w=Math.floor(ge/d.width),ee=re,ne=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Le),e.pixelStorei(e.UNPACK_SKIP_ROWS,w),t.texSubImage2D(e.TEXTURE_2D,0,Le,w,ee,ne,I,W,d.data)}M.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,te),e.pixelStorei(e.UNPACK_SKIP_PIXELS,me),e.pixelStorei(e.UNPACK_SKIP_ROWS,_e)}}function Y(M,d,I){let W=e.TEXTURE_2D;(d.isDataArrayTexture||d.isCompressedArrayTexture)&&(W=e.TEXTURE_2D_ARRAY),d.isData3DTexture&&(W=e.TEXTURE_3D);const K=tt(M,d),k=d.source;t.bindTexture(W,M.__webglTexture,e.TEXTURE0+I);const ve=i.get(k);if(k.version!==ve.__version||K===!0){t.activeTexture(e.TEXTURE0+I);const te=rt.getPrimaries(rt.workingColorSpace),me=d.colorSpace===$t?null:rt.getPrimaries(d.colorSpace),_e=d.colorSpace===$t||te===me?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,d.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,d.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,d.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let j=x(d.image,!1,r.maxTextureSize);j=lt(d,j);const oe=a.convert(d.format,d.colorSpace),Ae=a.convert(d.type);let ge=C(d.internalFormat,oe,Ae,d.colorSpace,d.isVideoTexture);He(W,d);let re;const Le=d.mipmaps,w=d.isVideoTexture!==!0,ee=ve.__version===void 0||K===!0,ne=k.dataReady,ce=O(d,j);if(d.isDepthTexture)ge=A(d.format===Wn,d.type),ee&&(w?t.texStorage2D(e.TEXTURE_2D,1,ge,j.width,j.height):t.texImage2D(e.TEXTURE_2D,0,ge,j.width,j.height,0,oe,Ae,null));else if(d.isDataTexture)if(Le.length>0){w&&ee&&t.texStorage2D(e.TEXTURE_2D,ce,ge,Le[0].width,Le[0].height);for(let Z=0,q=Le.length;Z<q;Z++)re=Le[Z],w?ne&&t.texSubImage2D(e.TEXTURE_2D,Z,0,0,re.width,re.height,oe,Ae,re.data):t.texImage2D(e.TEXTURE_2D,Z,ge,re.width,re.height,0,oe,Ae,re.data);d.generateMipmaps=!1}else w?(ee&&t.texStorage2D(e.TEXTURE_2D,ce,ge,j.width,j.height),ne&&We(d,j,oe,Ae)):t.texImage2D(e.TEXTURE_2D,0,ge,j.width,j.height,0,oe,Ae,j.data);else if(d.isCompressedTexture)if(d.isCompressedArrayTexture){w&&ee&&t.texStorage3D(e.TEXTURE_2D_ARRAY,ce,ge,Le[0].width,Le[0].height,j.depth);for(let Z=0,q=Le.length;Z<q;Z++)if(re=Le[Z],d.format!==Nt)if(oe!==null)if(w){if(ne)if(d.layerUpdates.size>0){const ue=yr(re.width,re.height,d.format,d.type);for(const Pe of d.layerUpdates){const Ye=re.data.subarray(Pe*ue/re.data.BYTES_PER_ELEMENT,(Pe+1)*ue/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,Pe,re.width,re.height,1,oe,Ye)}d.clearLayerUpdates()}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,0,re.width,re.height,j.depth,oe,re.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Z,ge,re.width,re.height,j.depth,0,re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else w?ne&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,0,re.width,re.height,j.depth,oe,Ae,re.data):t.texImage3D(e.TEXTURE_2D_ARRAY,Z,ge,re.width,re.height,j.depth,0,oe,Ae,re.data)}else{w&&ee&&t.texStorage2D(e.TEXTURE_2D,ce,ge,Le[0].width,Le[0].height);for(let Z=0,q=Le.length;Z<q;Z++)re=Le[Z],d.format!==Nt?oe!==null?w?ne&&t.compressedTexSubImage2D(e.TEXTURE_2D,Z,0,0,re.width,re.height,oe,re.data):t.compressedTexImage2D(e.TEXTURE_2D,Z,ge,re.width,re.height,0,re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):w?ne&&t.texSubImage2D(e.TEXTURE_2D,Z,0,0,re.width,re.height,oe,Ae,re.data):t.texImage2D(e.TEXTURE_2D,Z,ge,re.width,re.height,0,oe,Ae,re.data)}else if(d.isDataArrayTexture)if(w){if(ee&&t.texStorage3D(e.TEXTURE_2D_ARRAY,ce,ge,j.width,j.height,j.depth),ne)if(d.layerUpdates.size>0){const Z=yr(j.width,j.height,d.format,d.type);for(const q of d.layerUpdates){const ue=j.data.subarray(q*Z/j.data.BYTES_PER_ELEMENT,(q+1)*Z/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,q,j.width,j.height,1,oe,Ae,ue)}d.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,oe,Ae,j.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,ge,j.width,j.height,j.depth,0,oe,Ae,j.data);else if(d.isData3DTexture)w?(ee&&t.texStorage3D(e.TEXTURE_3D,ce,ge,j.width,j.height,j.depth),ne&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,oe,Ae,j.data)):t.texImage3D(e.TEXTURE_3D,0,ge,j.width,j.height,j.depth,0,oe,Ae,j.data);else if(d.isFramebufferTexture){if(ee)if(w)t.texStorage2D(e.TEXTURE_2D,ce,ge,j.width,j.height);else{let Z=j.width,q=j.height;for(let ue=0;ue<ce;ue++)t.texImage2D(e.TEXTURE_2D,ue,ge,Z,q,0,oe,Ae,null),Z>>=1,q>>=1}}else if(Le.length>0){if(w&&ee){const Z=nt(Le[0]);t.texStorage2D(e.TEXTURE_2D,ce,ge,Z.width,Z.height)}for(let Z=0,q=Le.length;Z<q;Z++)re=Le[Z],w?ne&&t.texSubImage2D(e.TEXTURE_2D,Z,0,0,oe,Ae,re):t.texImage2D(e.TEXTURE_2D,Z,ge,oe,Ae,re);d.generateMipmaps=!1}else if(w){if(ee){const Z=nt(j);t.texStorage2D(e.TEXTURE_2D,ce,ge,Z.width,Z.height)}ne&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,oe,Ae,j)}else t.texImage2D(e.TEXTURE_2D,0,ge,oe,Ae,j);f(d)&&o(W),ve.__version=k.version,d.onUpdate&&d.onUpdate(d)}M.__version=d.version}function $(M,d,I){if(d.image.length!==6)return;const W=tt(M,d),K=d.source;t.bindTexture(e.TEXTURE_CUBE_MAP,M.__webglTexture,e.TEXTURE0+I);const k=i.get(K);if(K.version!==k.__version||W===!0){t.activeTexture(e.TEXTURE0+I);const ve=rt.getPrimaries(rt.workingColorSpace),te=d.colorSpace===$t?null:rt.getPrimaries(d.colorSpace),me=d.colorSpace===$t||ve===te?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,d.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,d.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,d.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);const _e=d.isCompressedTexture||d.image[0].isCompressedTexture,j=d.image[0]&&d.image[0].isDataTexture,oe=[];for(let q=0;q<6;q++)!_e&&!j?oe[q]=x(d.image[q],!0,r.maxCubemapSize):oe[q]=j?d.image[q].image:d.image[q],oe[q]=lt(d,oe[q]);const Ae=oe[0],ge=a.convert(d.format,d.colorSpace),re=a.convert(d.type),Le=C(d.internalFormat,ge,re,d.colorSpace),w=d.isVideoTexture!==!0,ee=k.__version===void 0||W===!0,ne=K.dataReady;let ce=O(d,Ae);He(e.TEXTURE_CUBE_MAP,d);let Z;if(_e){w&&ee&&t.texStorage2D(e.TEXTURE_CUBE_MAP,ce,Le,Ae.width,Ae.height);for(let q=0;q<6;q++){Z=oe[q].mipmaps;for(let ue=0;ue<Z.length;ue++){const Pe=Z[ue];d.format!==Nt?ge!==null?w?ne&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,ue,0,0,Pe.width,Pe.height,ge,Pe.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,ue,Le,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):w?ne&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,ue,0,0,Pe.width,Pe.height,ge,re,Pe.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,ue,Le,Pe.width,Pe.height,0,ge,re,Pe.data)}}}else{if(Z=d.mipmaps,w&&ee){Z.length>0&&ce++;const q=nt(oe[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,ce,Le,q.width,q.height)}for(let q=0;q<6;q++)if(j){w?ne&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,oe[q].width,oe[q].height,ge,re,oe[q].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,Le,oe[q].width,oe[q].height,0,ge,re,oe[q].data);for(let ue=0;ue<Z.length;ue++){const Ye=Z[ue].image[q].image;w?ne&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,ue+1,0,0,Ye.width,Ye.height,ge,re,Ye.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,ue+1,Le,Ye.width,Ye.height,0,ge,re,Ye.data)}}else{w?ne&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,ge,re,oe[q]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,Le,ge,re,oe[q]);for(let ue=0;ue<Z.length;ue++){const Pe=Z[ue];w?ne&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,ue+1,0,0,ge,re,Pe.image[q]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,ue+1,Le,ge,re,Pe.image[q])}}}f(d)&&o(e.TEXTURE_CUBE_MAP),k.__version=K.version,d.onUpdate&&d.onUpdate(d)}M.__version=d.version}function fe(M,d,I,W,K,k){const ve=a.convert(I.format,I.colorSpace),te=a.convert(I.type),me=C(I.internalFormat,ve,te,I.colorSpace),_e=i.get(d),j=i.get(I);if(j.__renderTarget=d,!_e.__hasExternalTextures){const oe=Math.max(1,d.width>>k),Ae=Math.max(1,d.height>>k);K===e.TEXTURE_3D||K===e.TEXTURE_2D_ARRAY?t.texImage3D(K,k,me,oe,Ae,d.depth,0,ve,te,null):t.texImage2D(K,k,me,oe,Ae,0,ve,te,null)}t.bindFramebuffer(e.FRAMEBUFFER,M),he(d)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,W,K,j.__webglTexture,0,Ze(d)):(K===e.TEXTURE_2D||K>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,W,K,j.__webglTexture,k),t.bindFramebuffer(e.FRAMEBUFFER,null)}function we(M,d,I){if(e.bindRenderbuffer(e.RENDERBUFFER,M),d.depthBuffer){const W=d.depthTexture,K=W&&W.isDepthTexture?W.type:null,k=A(d.stencilBuffer,K),ve=d.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,te=Ze(d);he(d)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,te,k,d.width,d.height):I?e.renderbufferStorageMultisample(e.RENDERBUFFER,te,k,d.width,d.height):e.renderbufferStorage(e.RENDERBUFFER,k,d.width,d.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ve,e.RENDERBUFFER,M)}else{const W=d.textures;for(let K=0;K<W.length;K++){const k=W[K],ve=a.convert(k.format,k.colorSpace),te=a.convert(k.type),me=C(k.internalFormat,ve,te,k.colorSpace),_e=Ze(d);I&&he(d)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,_e,me,d.width,d.height):he(d)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e,me,d.width,d.height):e.renderbufferStorage(e.RENDERBUFFER,me,d.width,d.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Se(M,d){if(d&&d.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(e.FRAMEBUFFER,M),!(d.depthTexture&&d.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const W=i.get(d.depthTexture);W.__renderTarget=d,(!W.__webglTexture||d.depthTexture.image.width!==d.width||d.depthTexture.image.height!==d.height)&&(d.depthTexture.image.width=d.width,d.depthTexture.image.height=d.height,d.depthTexture.needsUpdate=!0),X(d.depthTexture,0);const K=W.__webglTexture,k=Ze(d);if(d.depthTexture.format===Di)he(d)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,K,0,k):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,K,0);else if(d.depthTexture.format===Wn)he(d)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,K,0,k):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Oe(M){const d=i.get(M),I=M.isWebGLCubeRenderTarget===!0;if(d.__boundDepthTexture!==M.depthTexture){const W=M.depthTexture;if(d.__depthDisposeCallback&&d.__depthDisposeCallback(),W){const K=()=>{delete d.__boundDepthTexture,delete d.__depthDisposeCallback,W.removeEventListener("dispose",K)};W.addEventListener("dispose",K),d.__depthDisposeCallback=K}d.__boundDepthTexture=W}if(M.depthTexture&&!d.__autoAllocateDepthBuffer){if(I)throw new Error("target.depthTexture not supported in Cube render targets");const W=M.texture.mipmaps;W&&W.length>0?Se(d.__webglFramebuffer[0],M):Se(d.__webglFramebuffer,M)}else if(I){d.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(e.FRAMEBUFFER,d.__webglFramebuffer[W]),d.__webglDepthbuffer[W]===void 0)d.__webglDepthbuffer[W]=e.createRenderbuffer(),we(d.__webglDepthbuffer[W],M,!1);else{const K=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,k=d.__webglDepthbuffer[W];e.bindRenderbuffer(e.RENDERBUFFER,k),e.framebufferRenderbuffer(e.FRAMEBUFFER,K,e.RENDERBUFFER,k)}}else{const W=M.texture.mipmaps;if(W&&W.length>0?t.bindFramebuffer(e.FRAMEBUFFER,d.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,d.__webglFramebuffer),d.__webglDepthbuffer===void 0)d.__webglDepthbuffer=e.createRenderbuffer(),we(d.__webglDepthbuffer,M,!1);else{const K=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,k=d.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,k),e.framebufferRenderbuffer(e.FRAMEBUFFER,K,e.RENDERBUFFER,k)}}t.bindFramebuffer(e.FRAMEBUFFER,null)}function ft(M,d,I){const W=i.get(M);d!==void 0&&fe(W.__webglFramebuffer,M,M.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),I!==void 0&&Oe(M)}function b(M){const d=M.texture,I=i.get(M),W=i.get(d);M.addEventListener("dispose",N);const K=M.textures,k=M.isWebGLCubeRenderTarget===!0,ve=K.length>1;if(ve||(W.__webglTexture===void 0&&(W.__webglTexture=e.createTexture()),W.__version=d.version,s.memory.textures++),k){I.__webglFramebuffer=[];for(let te=0;te<6;te++)if(d.mipmaps&&d.mipmaps.length>0){I.__webglFramebuffer[te]=[];for(let me=0;me<d.mipmaps.length;me++)I.__webglFramebuffer[te][me]=e.createFramebuffer()}else I.__webglFramebuffer[te]=e.createFramebuffer()}else{if(d.mipmaps&&d.mipmaps.length>0){I.__webglFramebuffer=[];for(let te=0;te<d.mipmaps.length;te++)I.__webglFramebuffer[te]=e.createFramebuffer()}else I.__webglFramebuffer=e.createFramebuffer();if(ve)for(let te=0,me=K.length;te<me;te++){const _e=i.get(K[te]);_e.__webglTexture===void 0&&(_e.__webglTexture=e.createTexture(),s.memory.textures++)}if(M.samples>0&&he(M)===!1){I.__webglMultisampledFramebuffer=e.createFramebuffer(),I.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let te=0;te<K.length;te++){const me=K[te];I.__webglColorRenderbuffer[te]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,I.__webglColorRenderbuffer[te]);const _e=a.convert(me.format,me.colorSpace),j=a.convert(me.type),oe=C(me.internalFormat,_e,j,me.colorSpace,M.isXRRenderTarget===!0),Ae=Ze(M);e.renderbufferStorageMultisample(e.RENDERBUFFER,Ae,oe,M.width,M.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+te,e.RENDERBUFFER,I.__webglColorRenderbuffer[te])}e.bindRenderbuffer(e.RENDERBUFFER,null),M.depthBuffer&&(I.__webglDepthRenderbuffer=e.createRenderbuffer(),we(I.__webglDepthRenderbuffer,M,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(k){t.bindTexture(e.TEXTURE_CUBE_MAP,W.__webglTexture),He(e.TEXTURE_CUBE_MAP,d);for(let te=0;te<6;te++)if(d.mipmaps&&d.mipmaps.length>0)for(let me=0;me<d.mipmaps.length;me++)fe(I.__webglFramebuffer[te][me],M,d,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+te,me);else fe(I.__webglFramebuffer[te],M,d,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);f(d)&&o(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){for(let te=0,me=K.length;te<me;te++){const _e=K[te],j=i.get(_e);let oe=e.TEXTURE_2D;(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(oe=M.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(oe,j.__webglTexture),He(oe,_e),fe(I.__webglFramebuffer,M,_e,e.COLOR_ATTACHMENT0+te,oe,0),f(_e)&&o(oe)}t.unbindTexture()}else{let te=e.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(te=M.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(te,W.__webglTexture),He(te,d),d.mipmaps&&d.mipmaps.length>0)for(let me=0;me<d.mipmaps.length;me++)fe(I.__webglFramebuffer[me],M,d,e.COLOR_ATTACHMENT0,te,me);else fe(I.__webglFramebuffer,M,d,e.COLOR_ATTACHMENT0,te,0);f(d)&&o(te),t.unbindTexture()}M.depthBuffer&&Oe(M)}function $e(M){const d=M.textures;for(let I=0,W=d.length;I<W;I++){const K=d[I];if(f(K)){const k=T(M),ve=i.get(K).__webglTexture;t.bindTexture(k,ve),o(k),t.unbindTexture()}}}const ye=[],Re=[];function pe(M){if(M.samples>0){if(he(M)===!1){const d=M.textures,I=M.width,W=M.height;let K=e.COLOR_BUFFER_BIT;const k=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ve=i.get(M),te=d.length>1;if(te)for(let _e=0;_e<d.length;_e++)t.bindFramebuffer(e.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+_e,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,ve.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+_e,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer);const me=M.texture.mipmaps;me&&me.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let _e=0;_e<d.length;_e++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(K|=e.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(K|=e.STENCIL_BUFFER_BIT)),te){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ve.__webglColorRenderbuffer[_e]);const j=i.get(d[_e]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,j,0)}e.blitFramebuffer(0,0,I,W,0,0,I,W,K,e.NEAREST),p===!0&&(ye.length=0,Re.length=0,ye.push(e.COLOR_ATTACHMENT0+_e),M.depthBuffer&&M.resolveDepthBuffer===!1&&(ye.push(k),Re.push(k),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Re)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ye))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),te)for(let _e=0;_e<d.length;_e++){t.bindFramebuffer(e.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+_e,e.RENDERBUFFER,ve.__webglColorRenderbuffer[_e]);const j=i.get(d[_e]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,ve.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+_e,e.TEXTURE_2D,j,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.resolveDepthBuffer===!1&&p){const d=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[d])}}}function Ze(M){return Math.min(r.maxSamples,M.samples)}function he(M){const d=i.get(M);return M.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&d.__useRenderToTexture!==!1}function De(M){const d=s.render.frame;m.get(M)!==d&&(m.set(M,d),M.update())}function lt(M,d){const I=M.colorSpace,W=M.format,K=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||I!==Qn&&I!==$t&&(rt.getTransfer(I)===Ke?(W!==Nt||K!==tn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",I)),d}function nt(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(u.width=M.naturalWidth||M.width,u.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(u.width=M.displayWidth,u.height=M.displayHeight):(u.width=M.width,u.height=M.height),u}this.allocateTextureUnit=D,this.resetTextureUnits=y,this.setTexture2D=X,this.setTexture2DArray=H,this.setTexture3D=Q,this.setTextureCube=z,this.rebindTextures=ft,this.setupRenderTarget=b,this.updateRenderTargetMipmap=$e,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=he}function au(e,n){function t(i,r=$t){let a;const s=rt.getTransfer(r);if(i===tn)return e.UNSIGNED_BYTE;if(i===pa)return e.UNSIGNED_SHORT_4_4_4_4;if(i===ha)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Do)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Io)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===No)return e.BYTE;if(i===Oo)return e.SHORT;if(i===Yn)return e.UNSIGNED_SHORT;if(i===_a)return e.INT;if(i===Cn)return e.UNSIGNED_INT;if(i===Qt)return e.FLOAT;if(i===Zn)return e.HALF_FLOAT;if(i===Fo)return e.ALPHA;if(i===Bo)return e.RGB;if(i===Nt)return e.RGBA;if(i===Di)return e.DEPTH_COMPONENT;if(i===Wn)return e.DEPTH_STENCIL;if(i===Go)return e.RED;if(i===ga)return e.RED_INTEGER;if(i===Ho)return e.RG;if(i===va)return e.RG_INTEGER;if(i===Sa)return e.RGBA_INTEGER;if(i===ci||i===fi||i===di||i===ui)if(s===Ke)if(a=n.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===ci)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===fi)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===di)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ui)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=n.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===ci)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===fi)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===di)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ui)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ji||i===ji||i===er||i===tr)if(a=n.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Ji)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ji)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===er)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===tr)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===nr||i===ir||i===rr)if(a=n.get("WEBGL_compressed_texture_etc"),a!==null){if(i===nr||i===ir)return s===Ke?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===rr)return s===Ke?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ar||i===or||i===sr||i===lr||i===cr||i===fr||i===dr||i===ur||i===pr||i===hr||i===mr||i===_r||i===gr||i===vr)if(a=n.get("WEBGL_compressed_texture_astc"),a!==null){if(i===ar)return s===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===or)return s===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===sr)return s===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===lr)return s===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===cr)return s===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===fr)return s===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===dr)return s===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ur)return s===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===pr)return s===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===hr)return s===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===mr)return s===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===_r)return s===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===gr)return s===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===vr)return s===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Sr||i===Er||i===Mr)if(a=n.get("EXT_texture_compression_bptc"),a!==null){if(i===Sr)return s===Ke?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Er)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Mr)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===xr||i===Tr||i===Ar||i===Rr)if(a=n.get("EXT_texture_compression_rgtc"),a!==null){if(i===xr)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Tr)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ar)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Rr)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===bn?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const ou=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,su=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class lu{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new ma(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new Vt({vertexShader:ou,fragmentShader:su,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new nn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class cu extends Ja{constructor(n,t){super();const i=this;let r=null,a=1,s=null,c="local-floor",p=1,u=null,m=null,_=null,g=null,v=null,E=null;const x=typeof XRWebGLBinding<"u",f=new lu,o={},T=t.getContextAttributes();let C=null,A=null;const O=[],P=[],N=new pt;let V=null;const S=new Jt;S.viewport=new gt;const l=new Jt;l.viewport=new gt;const R=[S,l],y=new ja;let D=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let $=O[Y];return $===void 0&&($=new si,O[Y]=$),$.getTargetRaySpace()},this.getControllerGrip=function(Y){let $=O[Y];return $===void 0&&($=new si,O[Y]=$),$.getGripSpace()},this.getHand=function(Y){let $=O[Y];return $===void 0&&($=new si,O[Y]=$),$.getHandSpace()};function X(Y){const $=P.indexOf(Y.inputSource);if($===-1)return;const fe=O[$];fe!==void 0&&(fe.update(Y.inputSource,Y.frame,u||s),fe.dispatchEvent({type:Y.type,data:Y.inputSource}))}function H(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",Q);for(let Y=0;Y<O.length;Y++){const $=P[Y];$!==null&&(P[Y]=null,O[Y].disconnect($))}D=null,B=null,f.reset();for(const Y in o)delete o[Y];n.setRenderTarget(C),v=null,g=null,_=null,r=null,A=null,We.stop(),i.isPresenting=!1,n.setPixelRatio(V),n.setSize(N.width,N.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){c=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||s},this.setReferenceSpace=function(Y){u=Y},this.getBaseLayer=function(){return g!==null?g:v},this.getBinding=function(){return _===null&&x&&(_=new XRWebGLBinding(r,t)),_},this.getFrame=function(){return E},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(C=n.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",H),r.addEventListener("inputsourceschange",Q),T.xrCompatible!==!0&&await t.makeXRCompatible(),V=n.getPixelRatio(),n.getSize(N),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,we=null,Se=null;T.depth&&(Se=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=T.stencil?Wn:Di,we=T.stencil?bn:Cn);const Oe={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:a};_=this.getBinding(),g=_.createProjectionLayer(Oe),r.updateRenderState({layers:[g]}),n.setPixelRatio(1),n.setSize(g.textureWidth,g.textureHeight,!1),A=new en(g.textureWidth,g.textureHeight,{format:Nt,type:tn,depthTexture:new fa(g.textureWidth,g.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:T.stencil,colorSpace:n.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}else{const fe={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:a};v=new XRWebGLLayer(r,t,fe),r.updateRenderState({baseLayer:v}),n.setPixelRatio(1),n.setSize(v.framebufferWidth,v.framebufferHeight,!1),A=new en(v.framebufferWidth,v.framebufferHeight,{format:Nt,type:tn,colorSpace:n.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(p),u=null,s=await r.requestReferenceSpace(c),We.setContext(r),We.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function Q(Y){for(let $=0;$<Y.removed.length;$++){const fe=Y.removed[$],we=P.indexOf(fe);we>=0&&(P[we]=null,O[we].disconnect(fe))}for(let $=0;$<Y.added.length;$++){const fe=Y.added[$];let we=P.indexOf(fe);if(we===-1){for(let Oe=0;Oe<O.length;Oe++)if(Oe>=P.length){P.push(fe),we=Oe;break}else if(P[Oe]===null){P[Oe]=fe,we=Oe;break}if(we===-1)break}const Se=O[we];Se&&Se.connect(fe)}}const z=new Fe,se=new Fe;function xe(Y,$,fe){z.setFromMatrixPosition($.matrixWorld),se.setFromMatrixPosition(fe.matrixWorld);const we=z.distanceTo(se),Se=$.projectionMatrix.elements,Oe=fe.projectionMatrix.elements,ft=Se[14]/(Se[10]-1),b=Se[14]/(Se[10]+1),$e=(Se[9]+1)/Se[5],ye=(Se[9]-1)/Se[5],Re=(Se[8]-1)/Se[0],pe=(Oe[8]+1)/Oe[0],Ze=ft*Re,he=ft*pe,De=we/(-Re+pe),lt=De*-Re;if($.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(lt),Y.translateZ(De),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Se[10]===-1)Y.projectionMatrix.copy($.projectionMatrix),Y.projectionMatrixInverse.copy($.projectionMatrixInverse);else{const nt=ft+De,M=b+De,d=Ze-lt,I=he+(we-lt),W=$e*b/M*nt,K=ye*b/M*nt;Y.projectionMatrix.makePerspective(d,I,W,K,nt,M),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function Ue(Y,$){$===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices($.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let $=Y.near,fe=Y.far;f.texture!==null&&(f.depthNear>0&&($=f.depthNear),f.depthFar>0&&(fe=f.depthFar)),y.near=l.near=S.near=$,y.far=l.far=S.far=fe,(D!==y.near||B!==y.far)&&(r.updateRenderState({depthNear:y.near,depthFar:y.far}),D=y.near,B=y.far),y.layers.mask=Y.layers.mask|6,S.layers.mask=y.layers.mask&3,l.layers.mask=y.layers.mask&5;const we=Y.parent,Se=y.cameras;Ue(y,we);for(let Oe=0;Oe<Se.length;Oe++)Ue(Se[Oe],we);Se.length===2?xe(y,S,l):y.projectionMatrix.copy(S.projectionMatrix),He(Y,y,we)};function He(Y,$,fe){fe===null?Y.matrix.copy($.matrixWorld):(Y.matrix.copy(fe.matrixWorld),Y.matrix.invert(),Y.matrix.multiply($.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy($.projectionMatrix),Y.projectionMatrixInverse.copy($.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=eo*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(g===null&&v===null))return p},this.setFoveation=function(Y){p=Y,g!==null&&(g.fixedFoveation=Y),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=Y)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(y)},this.getCameraTexture=function(Y){return o[Y]};let tt=null;function je(Y,$){if(m=$.getViewerPose(u||s),E=$,m!==null){const fe=m.views;v!==null&&(n.setRenderTargetFramebuffer(A,v.framebuffer),n.setRenderTarget(A));let we=!1;fe.length!==y.cameras.length&&(y.cameras.length=0,we=!0);for(let b=0;b<fe.length;b++){const $e=fe[b];let ye=null;if(v!==null)ye=v.getViewport($e);else{const pe=_.getViewSubImage(g,$e);ye=pe.viewport,b===0&&(n.setRenderTargetTextures(A,pe.colorTexture,pe.depthStencilTexture),n.setRenderTarget(A))}let Re=R[b];Re===void 0&&(Re=new Jt,Re.layers.enable(b),Re.viewport=new gt,R[b]=Re),Re.matrix.fromArray($e.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray($e.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set(ye.x,ye.y,ye.width,ye.height),b===0&&(y.matrix.copy(Re.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),we===!0&&y.cameras.push(Re)}const Se=r.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){_=i.getBinding();const b=_.getDepthInformation(fe[0]);b&&b.isValid&&b.texture&&f.init(b,r.renderState)}if(Se&&Se.includes("camera-access")&&x){n.state.unbindTexture(),_=i.getBinding();for(let b=0;b<fe.length;b++){const $e=fe[b].camera;if($e){let ye=o[$e];ye||(ye=new ma,o[$e]=ye);const Re=_.getCameraImage($e);ye.sourceTexture=Re}}}}for(let fe=0;fe<O.length;fe++){const we=P[fe],Se=O[fe];we!==null&&Se!==void 0&&Se.update(we,$,u||s)}tt&&tt(Y,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),E=null}const We=new ya;We.setAnimationLoop(je),this.setAnimationLoop=function(Y){tt=Y},this.dispose=function(){}}}const qt=new xa,fu=new An;function du(e,n){function t(f,o){f.matrixAutoUpdate===!0&&f.updateMatrix(),o.value.copy(f.matrix)}function i(f,o){o.color.getRGB(f.fogColor.value,Ma(e)),o.isFog?(f.fogNear.value=o.near,f.fogFar.value=o.far):o.isFogExp2&&(f.fogDensity.value=o.density)}function r(f,o,T,C,A){o.isMeshBasicMaterial||o.isMeshLambertMaterial?a(f,o):o.isMeshToonMaterial?(a(f,o),_(f,o)):o.isMeshPhongMaterial?(a(f,o),m(f,o)):o.isMeshStandardMaterial?(a(f,o),g(f,o),o.isMeshPhysicalMaterial&&v(f,o,A)):o.isMeshMatcapMaterial?(a(f,o),E(f,o)):o.isMeshDepthMaterial?a(f,o):o.isMeshDistanceMaterial?(a(f,o),x(f,o)):o.isMeshNormalMaterial?a(f,o):o.isLineBasicMaterial?(s(f,o),o.isLineDashedMaterial&&c(f,o)):o.isPointsMaterial?p(f,o,T,C):o.isSpriteMaterial?u(f,o):o.isShadowMaterial?(f.color.value.copy(o.color),f.opacity.value=o.opacity):o.isShaderMaterial&&(o.uniformsNeedUpdate=!1)}function a(f,o){f.opacity.value=o.opacity,o.color&&f.diffuse.value.copy(o.color),o.emissive&&f.emissive.value.copy(o.emissive).multiplyScalar(o.emissiveIntensity),o.map&&(f.map.value=o.map,t(o.map,f.mapTransform)),o.alphaMap&&(f.alphaMap.value=o.alphaMap,t(o.alphaMap,f.alphaMapTransform)),o.bumpMap&&(f.bumpMap.value=o.bumpMap,t(o.bumpMap,f.bumpMapTransform),f.bumpScale.value=o.bumpScale,o.side===xt&&(f.bumpScale.value*=-1)),o.normalMap&&(f.normalMap.value=o.normalMap,t(o.normalMap,f.normalMapTransform),f.normalScale.value.copy(o.normalScale),o.side===xt&&f.normalScale.value.negate()),o.displacementMap&&(f.displacementMap.value=o.displacementMap,t(o.displacementMap,f.displacementMapTransform),f.displacementScale.value=o.displacementScale,f.displacementBias.value=o.displacementBias),o.emissiveMap&&(f.emissiveMap.value=o.emissiveMap,t(o.emissiveMap,f.emissiveMapTransform)),o.specularMap&&(f.specularMap.value=o.specularMap,t(o.specularMap,f.specularMapTransform)),o.alphaTest>0&&(f.alphaTest.value=o.alphaTest);const T=n.get(o),C=T.envMap,A=T.envMapRotation;C&&(f.envMap.value=C,qt.copy(A),qt.x*=-1,qt.y*=-1,qt.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(qt.y*=-1,qt.z*=-1),f.envMapRotation.value.setFromMatrix4(fu.makeRotationFromEuler(qt)),f.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=o.reflectivity,f.ior.value=o.ior,f.refractionRatio.value=o.refractionRatio),o.lightMap&&(f.lightMap.value=o.lightMap,f.lightMapIntensity.value=o.lightMapIntensity,t(o.lightMap,f.lightMapTransform)),o.aoMap&&(f.aoMap.value=o.aoMap,f.aoMapIntensity.value=o.aoMapIntensity,t(o.aoMap,f.aoMapTransform))}function s(f,o){f.diffuse.value.copy(o.color),f.opacity.value=o.opacity,o.map&&(f.map.value=o.map,t(o.map,f.mapTransform))}function c(f,o){f.dashSize.value=o.dashSize,f.totalSize.value=o.dashSize+o.gapSize,f.scale.value=o.scale}function p(f,o,T,C){f.diffuse.value.copy(o.color),f.opacity.value=o.opacity,f.size.value=o.size*T,f.scale.value=C*.5,o.map&&(f.map.value=o.map,t(o.map,f.uvTransform)),o.alphaMap&&(f.alphaMap.value=o.alphaMap,t(o.alphaMap,f.alphaMapTransform)),o.alphaTest>0&&(f.alphaTest.value=o.alphaTest)}function u(f,o){f.diffuse.value.copy(o.color),f.opacity.value=o.opacity,f.rotation.value=o.rotation,o.map&&(f.map.value=o.map,t(o.map,f.mapTransform)),o.alphaMap&&(f.alphaMap.value=o.alphaMap,t(o.alphaMap,f.alphaMapTransform)),o.alphaTest>0&&(f.alphaTest.value=o.alphaTest)}function m(f,o){f.specular.value.copy(o.specular),f.shininess.value=Math.max(o.shininess,1e-4)}function _(f,o){o.gradientMap&&(f.gradientMap.value=o.gradientMap)}function g(f,o){f.metalness.value=o.metalness,o.metalnessMap&&(f.metalnessMap.value=o.metalnessMap,t(o.metalnessMap,f.metalnessMapTransform)),f.roughness.value=o.roughness,o.roughnessMap&&(f.roughnessMap.value=o.roughnessMap,t(o.roughnessMap,f.roughnessMapTransform)),o.envMap&&(f.envMapIntensity.value=o.envMapIntensity)}function v(f,o,T){f.ior.value=o.ior,o.sheen>0&&(f.sheenColor.value.copy(o.sheenColor).multiplyScalar(o.sheen),f.sheenRoughness.value=o.sheenRoughness,o.sheenColorMap&&(f.sheenColorMap.value=o.sheenColorMap,t(o.sheenColorMap,f.sheenColorMapTransform)),o.sheenRoughnessMap&&(f.sheenRoughnessMap.value=o.sheenRoughnessMap,t(o.sheenRoughnessMap,f.sheenRoughnessMapTransform))),o.clearcoat>0&&(f.clearcoat.value=o.clearcoat,f.clearcoatRoughness.value=o.clearcoatRoughness,o.clearcoatMap&&(f.clearcoatMap.value=o.clearcoatMap,t(o.clearcoatMap,f.clearcoatMapTransform)),o.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=o.clearcoatRoughnessMap,t(o.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),o.clearcoatNormalMap&&(f.clearcoatNormalMap.value=o.clearcoatNormalMap,t(o.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(o.clearcoatNormalScale),o.side===xt&&f.clearcoatNormalScale.value.negate())),o.dispersion>0&&(f.dispersion.value=o.dispersion),o.iridescence>0&&(f.iridescence.value=o.iridescence,f.iridescenceIOR.value=o.iridescenceIOR,f.iridescenceThicknessMinimum.value=o.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=o.iridescenceThicknessRange[1],o.iridescenceMap&&(f.iridescenceMap.value=o.iridescenceMap,t(o.iridescenceMap,f.iridescenceMapTransform)),o.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=o.iridescenceThicknessMap,t(o.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),o.transmission>0&&(f.transmission.value=o.transmission,f.transmissionSamplerMap.value=T.texture,f.transmissionSamplerSize.value.set(T.width,T.height),o.transmissionMap&&(f.transmissionMap.value=o.transmissionMap,t(o.transmissionMap,f.transmissionMapTransform)),f.thickness.value=o.thickness,o.thicknessMap&&(f.thicknessMap.value=o.thicknessMap,t(o.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=o.attenuationDistance,f.attenuationColor.value.copy(o.attenuationColor)),o.anisotropy>0&&(f.anisotropyVector.value.set(o.anisotropy*Math.cos(o.anisotropyRotation),o.anisotropy*Math.sin(o.anisotropyRotation)),o.anisotropyMap&&(f.anisotropyMap.value=o.anisotropyMap,t(o.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=o.specularIntensity,f.specularColor.value.copy(o.specularColor),o.specularColorMap&&(f.specularColorMap.value=o.specularColorMap,t(o.specularColorMap,f.specularColorMapTransform)),o.specularIntensityMap&&(f.specularIntensityMap.value=o.specularIntensityMap,t(o.specularIntensityMap,f.specularIntensityMapTransform))}function E(f,o){o.matcap&&(f.matcap.value=o.matcap)}function x(f,o){const T=n.get(o).light;f.referencePosition.value.setFromMatrixPosition(T.matrixWorld),f.nearDistance.value=T.shadow.camera.near,f.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function uu(e,n,t,i){let r={},a={},s=[];const c=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function p(T,C){const A=C.program;i.uniformBlockBinding(T,A)}function u(T,C){let A=r[T.id];A===void 0&&(E(T),A=m(T),r[T.id]=A,T.addEventListener("dispose",f));const O=C.program;i.updateUBOMapping(T,O);const P=n.render.frame;a[T.id]!==P&&(g(T),a[T.id]=P)}function m(T){const C=_();T.__bindingPointIndex=C;const A=e.createBuffer(),O=T.__size,P=T.usage;return e.bindBuffer(e.UNIFORM_BUFFER,A),e.bufferData(e.UNIFORM_BUFFER,O,P),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,C,A),A}function _(){for(let T=0;T<c;T++)if(s.indexOf(T)===-1)return s.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(T){const C=r[T.id],A=T.uniforms,O=T.__cache;e.bindBuffer(e.UNIFORM_BUFFER,C);for(let P=0,N=A.length;P<N;P++){const V=Array.isArray(A[P])?A[P]:[A[P]];for(let S=0,l=V.length;S<l;S++){const R=V[S];if(v(R,P,S,O)===!0){const y=R.__offset,D=Array.isArray(R.value)?R.value:[R.value];let B=0;for(let X=0;X<D.length;X++){const H=D[X],Q=x(H);typeof H=="number"||typeof H=="boolean"?(R.__data[0]=H,e.bufferSubData(e.UNIFORM_BUFFER,y+B,R.__data)):H.isMatrix3?(R.__data[0]=H.elements[0],R.__data[1]=H.elements[1],R.__data[2]=H.elements[2],R.__data[3]=0,R.__data[4]=H.elements[3],R.__data[5]=H.elements[4],R.__data[6]=H.elements[5],R.__data[7]=0,R.__data[8]=H.elements[6],R.__data[9]=H.elements[7],R.__data[10]=H.elements[8],R.__data[11]=0):(H.toArray(R.__data,B),B+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,y,R.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function v(T,C,A,O){const P=T.value,N=C+"_"+A;if(O[N]===void 0)return typeof P=="number"||typeof P=="boolean"?O[N]=P:O[N]=P.clone(),!0;{const V=O[N];if(typeof P=="number"||typeof P=="boolean"){if(V!==P)return O[N]=P,!0}else if(V.equals(P)===!1)return V.copy(P),!0}return!1}function E(T){const C=T.uniforms;let A=0;const O=16;for(let N=0,V=C.length;N<V;N++){const S=Array.isArray(C[N])?C[N]:[C[N]];for(let l=0,R=S.length;l<R;l++){const y=S[l],D=Array.isArray(y.value)?y.value:[y.value];for(let B=0,X=D.length;B<X;B++){const H=D[B],Q=x(H),z=A%O,se=z%Q.boundary,xe=z+se;A+=se,xe!==0&&O-xe<Q.storage&&(A+=O-xe),y.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),y.__offset=A,A+=Q.storage}}}const P=A%O;return P>0&&(A+=O-P),T.__size=A,T.__cache={},this}function x(T){const C={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(C.boundary=4,C.storage=4):T.isVector2?(C.boundary=8,C.storage=8):T.isVector3||T.isColor?(C.boundary=16,C.storage=12):T.isVector4?(C.boundary=16,C.storage=16):T.isMatrix3?(C.boundary=48,C.storage=48):T.isMatrix4?(C.boundary=64,C.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),C}function f(T){const C=T.target;C.removeEventListener("dispose",f);const A=s.indexOf(C.__bindingPointIndex);s.splice(A,1),e.deleteBuffer(r[C.id]),delete r[C.id],delete a[C.id]}function o(){for(const T in r)e.deleteBuffer(r[T]);s=[],r={},a={}}return{bind:p,update:u,dispose:o}}class pu{constructor(n={}){const{canvas:t=$a(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:c=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:u=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:g=!1}=n;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=s;const E=new Uint32Array(4),x=new Int32Array(4);let f=null,o=null;const T=[],C=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let O=!1;this._outputColorSpace=Ui;let P=0,N=0,V=null,S=-1,l=null;const R=new gt,y=new gt;let D=null;const B=new ke(0);let X=0,H=t.width,Q=t.height,z=1,se=null,xe=null;const Ue=new gt(0,0,H,Q),He=new gt(0,0,H,Q);let tt=!1;const je=new ca;let We=!1,Y=!1;const $=new An,fe=new Fe,we=new gt,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Oe=!1;function ft(){return V===null?z:1}let b=i;function $e(h,L){return t.getContext(h,L)}try{const h={alpha:!0,depth:r,stencil:a,antialias:c,premultipliedAlpha:p,preserveDrawingBuffer:u,powerPreference:m,failIfMajorPerformanceCaveat:_};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Za}`),t.addEventListener("webglcontextlost",ne,!1),t.addEventListener("webglcontextrestored",ce,!1),t.addEventListener("webglcontextcreationerror",Z,!1),b===null){const L="webgl2";if(b=$e(L,h),b===null)throw $e(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(h){throw console.error("THREE.WebGLRenderer: "+h.message),h}let ye,Re,pe,Ze,he,De,lt,nt,M,d,I,W,K,k,ve,te,me,_e,j,oe,Ae,ge,re,Le;function w(){ye=new Tf(b),ye.init(),ge=new au(b,ye),Re=new _f(b,ye,n,ge),pe=new iu(b,ye),Re.reversedDepthBuffer&&g&&pe.buffers.depth.setReversed(!0),Ze=new bf(b),he=new Wd,De=new ru(b,ye,pe,he,Re,ge,Ze),lt=new vf(A),nt=new xf(A),M=new Ls(b),re=new hf(b,M),d=new Af(b,M,Ze,re),I=new wf(b,d,M,Ze),j=new Cf(b,Re,De),te=new gf(he),W=new zd(A,lt,nt,ye,Re,re,te),K=new du(A,he),k=new Yd,ve=new Jd(ye),_e=new pf(A,lt,nt,pe,I,v,p),me=new tu(A,I,Re),Le=new uu(b,Ze,Re,pe),oe=new mf(b,ye,Ze),Ae=new Rf(b,ye,Ze),Ze.programs=W.programs,A.capabilities=Re,A.extensions=ye,A.properties=he,A.renderLists=k,A.shadowMap=me,A.state=pe,A.info=Ze}w();const ee=new cu(A,b);this.xr=ee,this.getContext=function(){return b},this.getContextAttributes=function(){return b.getContextAttributes()},this.forceContextLoss=function(){const h=ye.get("WEBGL_lose_context");h&&h.loseContext()},this.forceContextRestore=function(){const h=ye.get("WEBGL_lose_context");h&&h.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(h){h!==void 0&&(z=h,this.setSize(H,Q,!1))},this.getSize=function(h){return h.set(H,Q)},this.setSize=function(h,L,F=!0){if(ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=h,Q=L,t.width=Math.floor(h*z),t.height=Math.floor(L*z),F===!0&&(t.style.width=h+"px",t.style.height=L+"px"),this.setViewport(0,0,h,L)},this.getDrawingBufferSize=function(h){return h.set(H*z,Q*z).floor()},this.setDrawingBufferSize=function(h,L,F){H=h,Q=L,z=F,t.width=Math.floor(h*F),t.height=Math.floor(L*F),this.setViewport(0,0,h,L)},this.getCurrentViewport=function(h){return h.copy(R)},this.getViewport=function(h){return h.copy(Ue)},this.setViewport=function(h,L,F,G){h.isVector4?Ue.set(h.x,h.y,h.z,h.w):Ue.set(h,L,F,G),pe.viewport(R.copy(Ue).multiplyScalar(z).round())},this.getScissor=function(h){return h.copy(He)},this.setScissor=function(h,L,F,G){h.isVector4?He.set(h.x,h.y,h.z,h.w):He.set(h,L,F,G),pe.scissor(y.copy(He).multiplyScalar(z).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(h){pe.setScissorTest(tt=h)},this.setOpaqueSort=function(h){se=h},this.setTransparentSort=function(h){xe=h},this.getClearColor=function(h){return h.copy(_e.getClearColor())},this.setClearColor=function(){_e.setClearColor(...arguments)},this.getClearAlpha=function(){return _e.getClearAlpha()},this.setClearAlpha=function(){_e.setClearAlpha(...arguments)},this.clear=function(h=!0,L=!0,F=!0){let G=0;if(h){let U=!1;if(V!==null){const J=V.texture.format;U=J===Sa||J===va||J===ga}if(U){const J=V.texture.type,ae=J===tn||J===Cn||J===Yn||J===bn||J===pa||J===ha,de=_e.getClearColor(),le=_e.getClearAlpha(),Te=de.r,be=de.g,Ee=de.b;ae?(E[0]=Te,E[1]=be,E[2]=Ee,E[3]=le,b.clearBufferuiv(b.COLOR,0,E)):(x[0]=Te,x[1]=be,x[2]=Ee,x[3]=le,b.clearBufferiv(b.COLOR,0,x))}else G|=b.COLOR_BUFFER_BIT}L&&(G|=b.DEPTH_BUFFER_BIT),F&&(G|=b.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),b.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",ce,!1),t.removeEventListener("webglcontextcreationerror",Z,!1),_e.dispose(),k.dispose(),ve.dispose(),he.dispose(),lt.dispose(),nt.dispose(),I.dispose(),re.dispose(),Le.dispose(),W.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",yt),ee.removeEventListener("sessionend",Xi),Wt.stop()};function ne(h){h.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function ce(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;const h=Ze.autoReset,L=me.enabled,F=me.autoUpdate,G=me.needsUpdate,U=me.type;w(),Ze.autoReset=h,me.enabled=L,me.autoUpdate=F,me.needsUpdate=G,me.type=U}function Z(h){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",h.statusMessage)}function q(h){const L=h.target;L.removeEventListener("dispose",q),ue(L)}function ue(h){Pe(h),he.remove(h)}function Pe(h){const L=he.get(h).programs;L!==void 0&&(L.forEach(function(F){W.releaseProgram(F)}),h.isShaderMaterial&&W.releaseShaderCache(h))}this.renderBufferDirect=function(h,L,F,G,U,J){L===null&&(L=Se);const ae=U.isMesh&&U.matrixWorld.determinant()<0,de=za(h,L,F,G,U);pe.setMaterial(G,ae);let le=F.index,Te=1;if(G.wireframe===!0){if(le=d.getWireframeAttribute(F),le===void 0)return;Te=2}const be=F.drawRange,Ee=F.attributes.position;let Ne=be.start*Te,ze=(be.start+be.count)*Te;J!==null&&(Ne=Math.max(Ne,J.start*Te),ze=Math.min(ze,(J.start+J.count)*Te)),le!==null?(Ne=Math.max(Ne,0),ze=Math.min(ze,le.count)):Ee!=null&&(Ne=Math.max(Ne,0),ze=Math.min(ze,Ee.count));const et=ze-Ne;if(et<0||et===1/0)return;re.setup(U,G,de,F,le);let qe,Xe=oe;if(le!==null&&(qe=M.get(le),Xe=Ae,Xe.setIndex(qe)),U.isMesh)G.wireframe===!0?(pe.setLineWidth(G.wireframeLinewidth*ft()),Xe.setMode(b.LINES)):Xe.setMode(b.TRIANGLES);else if(U.isLine){let Me=G.linewidth;Me===void 0&&(Me=1),pe.setLineWidth(Me*ft()),U.isLineSegments?Xe.setMode(b.LINES):U.isLineLoop?Xe.setMode(b.LINE_LOOP):Xe.setMode(b.LINE_STRIP)}else U.isPoints?Xe.setMode(b.POINTS):U.isSprite&&Xe.setMode(b.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Ei("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Xe.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(ye.get("WEBGL_multi_draw"))Xe.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const Me=U._multiDrawStarts,Qe=U._multiDrawCounts,Be=U._multiDrawCount,St=le?M.get(le).bytesPerElement:1,rn=he.get(G).currentProgram.getUniforms();for(let Et=0;Et<Be;Et++)rn.setValue(b,"_gl_DrawID",Et),Xe.render(Me[Et]/St,Qe[Et])}else if(U.isInstancedMesh)Xe.renderInstances(Ne,et,U.count);else if(F.isInstancedBufferGeometry){const Me=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,Qe=Math.min(F.instanceCount,Me);Xe.renderInstances(Ne,et,Qe)}else Xe.render(Ne,et)};function Ye(h,L,F){h.transparent===!0&&h.side===Ct&&h.forceSinglePass===!1?(h.side=xt,h.needsUpdate=!0,Un(h,L,F),h.side=Rn,h.needsUpdate=!0,Un(h,L,F),h.side=Ct):Un(h,L,F)}this.compile=function(h,L,F=null){F===null&&(F=h),o=ve.get(F),o.init(L),C.push(o),F.traverseVisible(function(U){U.isLight&&U.layers.test(L.layers)&&(o.pushLight(U),U.castShadow&&o.pushShadow(U))}),h!==F&&h.traverseVisible(function(U){U.isLight&&U.layers.test(L.layers)&&(o.pushLight(U),U.castShadow&&o.pushShadow(U))}),o.setupLights();const G=new Set;return h.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const J=U.material;if(J)if(Array.isArray(J))for(let ae=0;ae<J.length;ae++){const de=J[ae];Ye(de,F,U),G.add(de)}else Ye(J,F,U),G.add(J)}),o=C.pop(),G},this.compileAsync=function(h,L,F=null){const G=this.compile(h,L,F);return new Promise(U=>{function J(){if(G.forEach(function(ae){he.get(ae).currentProgram.isReady()&&G.delete(ae)}),G.size===0){U(h);return}setTimeout(J,10)}ye.get("KHR_parallel_shader_compile")!==null?J():setTimeout(J,10)})};let Ve=null;function Dt(h){Ve&&Ve(h)}function yt(){Wt.stop()}function Xi(){Wt.start()}const Wt=new ya;Wt.setAnimationLoop(Dt),typeof self<"u"&&Wt.setContext(self),this.setAnimationLoop=function(h){Ve=h,ee.setAnimationLoop(h),h===null?Wt.stop():Wt.start()},ee.addEventListener("sessionstart",yt),ee.addEventListener("sessionend",Xi),this.render=function(h,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(h.matrixWorldAutoUpdate===!0&&h.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(L),L=ee.getCamera()),h.isScene===!0&&h.onBeforeRender(A,h,L,V),o=ve.get(h,C.length),o.init(L),C.push(o),$.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),je.setFromProjectionMatrix($,Qi,L.reversedDepth),Y=this.localClippingEnabled,We=te.init(this.clippingPlanes,Y),f=k.get(h,T.length),f.init(),T.push(f),ee.enabled===!0&&ee.isPresenting===!0){const J=A.xr.getDepthSensingMesh();J!==null&&ai(J,L,-1/0,A.sortObjects)}ai(h,L,0,A.sortObjects),f.finish(),A.sortObjects===!0&&f.sort(se,xe),Oe=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,Oe&&_e.addToRenderList(f,h),this.info.render.frame++,We===!0&&te.beginShadows();const F=o.state.shadowsArray;me.render(F,h,L),We===!0&&te.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=f.opaque,U=f.transmissive;if(o.setupLights(),L.isArrayCamera){const J=L.cameras;if(U.length>0)for(let ae=0,de=J.length;ae<de;ae++){const le=J[ae];qi(G,U,h,le)}Oe&&_e.render(h);for(let ae=0,de=J.length;ae<de;ae++){const le=J[ae];Yi(f,h,le,le.viewport)}}else U.length>0&&qi(G,U,h,L),Oe&&_e.render(h),Yi(f,h,L);V!==null&&N===0&&(De.updateMultisampleRenderTarget(V),De.updateRenderTargetMipmap(V)),h.isScene===!0&&h.onAfterRender(A,h,L),re.resetDefaultState(),S=-1,l=null,C.pop(),C.length>0?(o=C[C.length-1],We===!0&&te.setGlobalState(A.clippingPlanes,o.state.camera)):o=null,T.pop(),T.length>0?f=T[T.length-1]:f=null};function ai(h,L,F,G){if(h.visible===!1)return;if(h.layers.test(L.layers)){if(h.isGroup)F=h.renderOrder;else if(h.isLOD)h.autoUpdate===!0&&h.update(L);else if(h.isLight)o.pushLight(h),h.castShadow&&o.pushShadow(h);else if(h.isSprite){if(!h.frustumCulled||je.intersectsSprite(h)){G&&we.setFromMatrixPosition(h.matrixWorld).applyMatrix4($);const ae=I.update(h),de=h.material;de.visible&&f.push(h,ae,de,F,we.z,null)}}else if((h.isMesh||h.isLine||h.isPoints)&&(!h.frustumCulled||je.intersectsObject(h))){const ae=I.update(h),de=h.material;if(G&&(h.boundingSphere!==void 0?(h.boundingSphere===null&&h.computeBoundingSphere(),we.copy(h.boundingSphere.center)):(ae.boundingSphere===null&&ae.computeBoundingSphere(),we.copy(ae.boundingSphere.center)),we.applyMatrix4(h.matrixWorld).applyMatrix4($)),Array.isArray(de)){const le=ae.groups;for(let Te=0,be=le.length;Te<be;Te++){const Ee=le[Te],Ne=de[Ee.materialIndex];Ne&&Ne.visible&&f.push(h,ae,Ne,F,we.z,Ee)}}else de.visible&&f.push(h,ae,de,F,we.z,null)}}const J=h.children;for(let ae=0,de=J.length;ae<de;ae++)ai(J[ae],L,F,G)}function Yi(h,L,F,G){const U=h.opaque,J=h.transmissive,ae=h.transparent;o.setupLightsView(F),We===!0&&te.setGlobalState(A.clippingPlanes,F),G&&pe.viewport(R.copy(G)),U.length>0&&Ln(U,L,F),J.length>0&&Ln(J,L,F),ae.length>0&&Ln(ae,L,F),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function qi(h,L,F,G){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;o.state.transmissionRenderTarget[G.id]===void 0&&(o.state.transmissionRenderTarget[G.id]=new en(1,1,{generateMipmaps:!0,type:ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float")?Zn:tn,minFilter:Sn,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace}));const J=o.state.transmissionRenderTarget[G.id],ae=G.viewport||R;J.setSize(ae.z*A.transmissionResolutionScale,ae.w*A.transmissionResolutionScale);const de=A.getRenderTarget(),le=A.getActiveCubeFace(),Te=A.getActiveMipmapLevel();A.setRenderTarget(J),A.getClearColor(B),X=A.getClearAlpha(),X<1&&A.setClearColor(16777215,.5),A.clear(),Oe&&_e.render(F);const be=A.toneMapping;A.toneMapping=Bt;const Ee=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),o.setupLightsView(G),We===!0&&te.setGlobalState(A.clippingPlanes,G),Ln(h,F,G),De.updateMultisampleRenderTarget(J),De.updateRenderTargetMipmap(J),ye.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let ze=0,et=L.length;ze<et;ze++){const qe=L[ze],Xe=qe.object,Me=qe.geometry,Qe=qe.material,Be=qe.group;if(Qe.side===Ct&&Xe.layers.test(G.layers)){const St=Qe.side;Qe.side=xt,Qe.needsUpdate=!0,Ki(Xe,F,G,Me,Qe,Be),Qe.side=St,Qe.needsUpdate=!0,Ne=!0}}Ne===!0&&(De.updateMultisampleRenderTarget(J),De.updateRenderTargetMipmap(J))}A.setRenderTarget(de,le,Te),A.setClearColor(B,X),Ee!==void 0&&(G.viewport=Ee),A.toneMapping=be}function Ln(h,L,F){const G=L.isScene===!0?L.overrideMaterial:null;for(let U=0,J=h.length;U<J;U++){const ae=h[U],de=ae.object,le=ae.geometry,Te=ae.group;let be=ae.material;be.allowOverride===!0&&G!==null&&(be=G),de.layers.test(F.layers)&&Ki(de,L,F,le,be,Te)}}function Ki(h,L,F,G,U,J){h.onBeforeRender(A,L,F,G,U,J),h.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,h.matrixWorld),h.normalMatrix.getNormalMatrix(h.modelViewMatrix),U.onBeforeRender(A,L,F,G,h,J),U.transparent===!0&&U.side===Ct&&U.forceSinglePass===!1?(U.side=xt,U.needsUpdate=!0,A.renderBufferDirect(F,L,G,U,h,J),U.side=Rn,U.needsUpdate=!0,A.renderBufferDirect(F,L,G,U,h,J),U.side=Ct):A.renderBufferDirect(F,L,G,U,h,J),h.onAfterRender(A,L,F,G,U,J)}function Un(h,L,F){L.isScene!==!0&&(L=Se);const G=he.get(h),U=o.state.lights,J=o.state.shadowsArray,ae=U.state.version,de=W.getParameters(h,U.state,J,L,F),le=W.getProgramCacheKey(de);let Te=G.programs;G.environment=h.isMeshStandardMaterial?L.environment:null,G.fog=L.fog,G.envMap=(h.isMeshStandardMaterial?nt:lt).get(h.envMap||G.environment),G.envMapRotation=G.environment!==null&&h.envMap===null?L.environmentRotation:h.envMapRotation,Te===void 0&&(h.addEventListener("dispose",q),Te=new Map,G.programs=Te);let be=Te.get(le);if(be!==void 0){if(G.currentProgram===be&&G.lightsStateVersion===ae)return Zi(h,de),be}else de.uniforms=W.getUniforms(h),h.onBeforeCompile(de,A),be=W.acquireProgram(de,le),Te.set(le,be),G.uniforms=de.uniforms;const Ee=G.uniforms;return(!h.isShaderMaterial&&!h.isRawShaderMaterial||h.clipping===!0)&&(Ee.clippingPlanes=te.uniform),Zi(h,de),G.needsLights=Xa(h),G.lightsStateVersion=ae,G.needsLights&&(Ee.ambientLightColor.value=U.state.ambient,Ee.lightProbe.value=U.state.probe,Ee.directionalLights.value=U.state.directional,Ee.directionalLightShadows.value=U.state.directionalShadow,Ee.spotLights.value=U.state.spot,Ee.spotLightShadows.value=U.state.spotShadow,Ee.rectAreaLights.value=U.state.rectArea,Ee.ltc_1.value=U.state.rectAreaLTC1,Ee.ltc_2.value=U.state.rectAreaLTC2,Ee.pointLights.value=U.state.point,Ee.pointLightShadows.value=U.state.pointShadow,Ee.hemisphereLights.value=U.state.hemi,Ee.directionalShadowMap.value=U.state.directionalShadowMap,Ee.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Ee.spotShadowMap.value=U.state.spotShadowMap,Ee.spotLightMatrix.value=U.state.spotLightMatrix,Ee.spotLightMap.value=U.state.spotLightMap,Ee.pointShadowMap.value=U.state.pointShadowMap,Ee.pointShadowMatrix.value=U.state.pointShadowMatrix),G.currentProgram=be,G.uniformsList=null,be}function $i(h){if(h.uniformsList===null){const L=h.currentProgram.getUniforms();h.uniformsList=kn.seqWithValue(L.seq,h.uniforms)}return h.uniformsList}function Zi(h,L){const F=he.get(h);F.outputColorSpace=L.outputColorSpace,F.batching=L.batching,F.batchingColor=L.batchingColor,F.instancing=L.instancing,F.instancingColor=L.instancingColor,F.instancingMorph=L.instancingMorph,F.skinning=L.skinning,F.morphTargets=L.morphTargets,F.morphNormals=L.morphNormals,F.morphColors=L.morphColors,F.morphTargetsCount=L.morphTargetsCount,F.numClippingPlanes=L.numClippingPlanes,F.numIntersection=L.numClipIntersection,F.vertexAlphas=L.vertexAlphas,F.vertexTangents=L.vertexTangents,F.toneMapping=L.toneMapping}function za(h,L,F,G,U){L.isScene!==!0&&(L=Se),De.resetTextureUnits();const J=L.fog,ae=G.isMeshStandardMaterial?L.environment:null,de=V===null?A.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Qn,le=(G.isMeshStandardMaterial?nt:lt).get(G.envMap||ae),Te=G.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,be=!!F.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ee=!!F.morphAttributes.position,Ne=!!F.morphAttributes.normal,ze=!!F.morphAttributes.color;let et=Bt;G.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(et=A.toneMapping);const qe=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Xe=qe!==void 0?qe.length:0,Me=he.get(G),Qe=o.state.lights;if(We===!0&&(Y===!0||h!==l)){const ut=h===l&&G.id===S;te.setState(G,h,ut)}let Be=!1;G.version===Me.__version?(Me.needsLights&&Me.lightsStateVersion!==Qe.state.version||Me.outputColorSpace!==de||U.isBatchedMesh&&Me.batching===!1||!U.isBatchedMesh&&Me.batching===!0||U.isBatchedMesh&&Me.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Me.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Me.instancing===!1||!U.isInstancedMesh&&Me.instancing===!0||U.isSkinnedMesh&&Me.skinning===!1||!U.isSkinnedMesh&&Me.skinning===!0||U.isInstancedMesh&&Me.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Me.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Me.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Me.instancingMorph===!1&&U.morphTexture!==null||Me.envMap!==le||G.fog===!0&&Me.fog!==J||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==te.numPlanes||Me.numIntersection!==te.numIntersection)||Me.vertexAlphas!==Te||Me.vertexTangents!==be||Me.morphTargets!==Ee||Me.morphNormals!==Ne||Me.morphColors!==ze||Me.toneMapping!==et||Me.morphTargetsCount!==Xe)&&(Be=!0):(Be=!0,Me.__version=G.version);let St=Me.currentProgram;Be===!0&&(St=Un(G,L,U));let rn=!1,Et=!1,mn=!1;const Je=St.getUniforms(),Tt=Me.uniforms;if(pe.useProgram(St.program)&&(rn=!0,Et=!0,mn=!0),G.id!==S&&(S=G.id,Et=!0),rn||l!==h){pe.buffers.depth.getReversed()&&h.reversedDepth!==!0&&(h._reversedDepth=!0,h.updateProjectionMatrix()),Je.setValue(b,"projectionMatrix",h.projectionMatrix),Je.setValue(b,"viewMatrix",h.matrixWorldInverse);const mt=Je.map.cameraPosition;mt!==void 0&&mt.setValue(b,fe.setFromMatrixPosition(h.matrixWorld)),Re.logarithmicDepthBuffer&&Je.setValue(b,"logDepthBufFC",2/(Math.log(h.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Je.setValue(b,"isOrthographic",h.isOrthographicCamera===!0),l!==h&&(l=h,Et=!0,mn=!0)}if(U.isSkinnedMesh){Je.setOptional(b,U,"bindMatrix"),Je.setOptional(b,U,"bindMatrixInverse");const ut=U.skeleton;ut&&(ut.boneTexture===null&&ut.computeBoneTexture(),Je.setValue(b,"boneTexture",ut.boneTexture,De))}U.isBatchedMesh&&(Je.setOptional(b,U,"batchingTexture"),Je.setValue(b,"batchingTexture",U._matricesTexture,De),Je.setOptional(b,U,"batchingIdTexture"),Je.setValue(b,"batchingIdTexture",U._indirectTexture,De),Je.setOptional(b,U,"batchingColorTexture"),U._colorsTexture!==null&&Je.setValue(b,"batchingColorTexture",U._colorsTexture,De));const At=F.morphAttributes;if((At.position!==void 0||At.normal!==void 0||At.color!==void 0)&&j.update(U,F,St),(Et||Me.receiveShadow!==U.receiveShadow)&&(Me.receiveShadow=U.receiveShadow,Je.setValue(b,"receiveShadow",U.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Tt.envMap.value=le,Tt.flipEnvMap.value=le.isCubeTexture&&le.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&L.environment!==null&&(Tt.envMapIntensity.value=L.environmentIntensity),Et&&(Je.setValue(b,"toneMappingExposure",A.toneMappingExposure),Me.needsLights&&Wa(Tt,mn),J&&G.fog===!0&&K.refreshFogUniforms(Tt,J),K.refreshMaterialUniforms(Tt,G,z,Q,o.state.transmissionRenderTarget[h.id]),kn.upload(b,$i(Me),Tt,De)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(kn.upload(b,$i(Me),Tt,De),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Je.setValue(b,"center",U.center),Je.setValue(b,"modelViewMatrix",U.modelViewMatrix),Je.setValue(b,"normalMatrix",U.normalMatrix),Je.setValue(b,"modelMatrix",U.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const ut=G.uniformsGroups;for(let mt=0,oi=ut.length;mt<oi;mt++){const Xt=ut[mt];Le.update(Xt,St),Le.bind(Xt,St)}}return St}function Wa(h,L){h.ambientLightColor.needsUpdate=L,h.lightProbe.needsUpdate=L,h.directionalLights.needsUpdate=L,h.directionalLightShadows.needsUpdate=L,h.pointLights.needsUpdate=L,h.pointLightShadows.needsUpdate=L,h.spotLights.needsUpdate=L,h.spotLightShadows.needsUpdate=L,h.rectAreaLights.needsUpdate=L,h.hemisphereLights.needsUpdate=L}function Xa(h){return h.isMeshLambertMaterial||h.isMeshToonMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isShadowMaterial||h.isShaderMaterial&&h.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(h,L,F){const G=he.get(h);G.__autoAllocateDepthBuffer=h.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),he.get(h.texture).__webglTexture=L,he.get(h.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:F,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(h,L){const F=he.get(h);F.__webglFramebuffer=L,F.__useDefaultFramebuffer=L===void 0};const Ya=b.createFramebuffer();this.setRenderTarget=function(h,L=0,F=0){V=h,P=L,N=F;let G=!0,U=null,J=!1,ae=!1;if(h){const le=he.get(h);if(le.__useDefaultFramebuffer!==void 0)pe.bindFramebuffer(b.FRAMEBUFFER,null),G=!1;else if(le.__webglFramebuffer===void 0)De.setupRenderTarget(h);else if(le.__hasExternalTextures)De.rebindTextures(h,he.get(h.texture).__webglTexture,he.get(h.depthTexture).__webglTexture);else if(h.depthBuffer){const Ee=h.depthTexture;if(le.__boundDepthTexture!==Ee){if(Ee!==null&&he.has(Ee)&&(h.width!==Ee.image.width||h.height!==Ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");De.setupDepthRenderbuffer(h)}}const Te=h.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(ae=!0);const be=he.get(h).__webglFramebuffer;h.isWebGLCubeRenderTarget?(Array.isArray(be[L])?U=be[L][F]:U=be[L],J=!0):h.samples>0&&De.useMultisampledRTT(h)===!1?U=he.get(h).__webglMultisampledFramebuffer:Array.isArray(be)?U=be[F]:U=be,R.copy(h.viewport),y.copy(h.scissor),D=h.scissorTest}else R.copy(Ue).multiplyScalar(z).floor(),y.copy(He).multiplyScalar(z).floor(),D=tt;if(F!==0&&(U=Ya),pe.bindFramebuffer(b.FRAMEBUFFER,U)&&G&&pe.drawBuffers(h,U),pe.viewport(R),pe.scissor(y),pe.setScissorTest(D),J){const le=he.get(h.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_CUBE_MAP_POSITIVE_X+L,le.__webglTexture,F)}else if(ae){const le=L;for(let Te=0;Te<h.textures.length;Te++){const be=he.get(h.textures[Te]);b.framebufferTextureLayer(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0+Te,be.__webglTexture,F,le)}}else if(h!==null&&F!==0){const le=he.get(h.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,le.__webglTexture,F)}S=-1},this.readRenderTargetPixels=function(h,L,F,G,U,J,ae,de=0){if(!(h&&h.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let le=he.get(h).__webglFramebuffer;if(h.isWebGLCubeRenderTarget&&ae!==void 0&&(le=le[ae]),le){pe.bindFramebuffer(b.FRAMEBUFFER,le);try{const Te=h.textures[de],be=Te.format,Ee=Te.type;if(!Re.textureFormatReadable(be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Re.textureTypeReadable(Ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=h.width-G&&F>=0&&F<=h.height-U&&(h.textures.length>1&&b.readBuffer(b.COLOR_ATTACHMENT0+de),b.readPixels(L,F,G,U,ge.convert(be),ge.convert(Ee),J))}finally{const Te=V!==null?he.get(V).__webglFramebuffer:null;pe.bindFramebuffer(b.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(h,L,F,G,U,J,ae,de=0){if(!(h&&h.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let le=he.get(h).__webglFramebuffer;if(h.isWebGLCubeRenderTarget&&ae!==void 0&&(le=le[ae]),le)if(L>=0&&L<=h.width-G&&F>=0&&F<=h.height-U){pe.bindFramebuffer(b.FRAMEBUFFER,le);const Te=h.textures[de],be=Te.format,Ee=Te.type;if(!Re.textureFormatReadable(be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Re.textureTypeReadable(Ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ne=b.createBuffer();b.bindBuffer(b.PIXEL_PACK_BUFFER,Ne),b.bufferData(b.PIXEL_PACK_BUFFER,J.byteLength,b.STREAM_READ),h.textures.length>1&&b.readBuffer(b.COLOR_ATTACHMENT0+de),b.readPixels(L,F,G,U,ge.convert(be),ge.convert(Ee),0);const ze=V!==null?he.get(V).__webglFramebuffer:null;pe.bindFramebuffer(b.FRAMEBUFFER,ze);const et=b.fenceSync(b.SYNC_GPU_COMMANDS_COMPLETE,0);return b.flush(),await Qa(b,et,4),b.bindBuffer(b.PIXEL_PACK_BUFFER,Ne),b.getBufferSubData(b.PIXEL_PACK_BUFFER,0,J),b.deleteBuffer(Ne),b.deleteSync(et),J}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(h,L=null,F=0){const G=Math.pow(2,-F),U=Math.floor(h.image.width*G),J=Math.floor(h.image.height*G),ae=L!==null?L.x:0,de=L!==null?L.y:0;De.setTexture2D(h,0),b.copyTexSubImage2D(b.TEXTURE_2D,F,0,0,ae,de,U,J),pe.unbindTexture()};const qa=b.createFramebuffer(),Ka=b.createFramebuffer();this.copyTextureToTexture=function(h,L,F=null,G=null,U=0,J=null){J===null&&(U!==0?(Ei("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),J=U,U=0):J=0);let ae,de,le,Te,be,Ee,Ne,ze,et;const qe=h.isCompressedTexture?h.mipmaps[J]:h.image;if(F!==null)ae=F.max.x-F.min.x,de=F.max.y-F.min.y,le=F.isBox3?F.max.z-F.min.z:1,Te=F.min.x,be=F.min.y,Ee=F.isBox3?F.min.z:0;else{const At=Math.pow(2,-U);ae=Math.floor(qe.width*At),de=Math.floor(qe.height*At),h.isDataArrayTexture?le=qe.depth:h.isData3DTexture?le=Math.floor(qe.depth*At):le=1,Te=0,be=0,Ee=0}G!==null?(Ne=G.x,ze=G.y,et=G.z):(Ne=0,ze=0,et=0);const Xe=ge.convert(L.format),Me=ge.convert(L.type);let Qe;L.isData3DTexture?(De.setTexture3D(L,0),Qe=b.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(De.setTexture2DArray(L,0),Qe=b.TEXTURE_2D_ARRAY):(De.setTexture2D(L,0),Qe=b.TEXTURE_2D),b.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,L.flipY),b.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),b.pixelStorei(b.UNPACK_ALIGNMENT,L.unpackAlignment);const Be=b.getParameter(b.UNPACK_ROW_LENGTH),St=b.getParameter(b.UNPACK_IMAGE_HEIGHT),rn=b.getParameter(b.UNPACK_SKIP_PIXELS),Et=b.getParameter(b.UNPACK_SKIP_ROWS),mn=b.getParameter(b.UNPACK_SKIP_IMAGES);b.pixelStorei(b.UNPACK_ROW_LENGTH,qe.width),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,qe.height),b.pixelStorei(b.UNPACK_SKIP_PIXELS,Te),b.pixelStorei(b.UNPACK_SKIP_ROWS,be),b.pixelStorei(b.UNPACK_SKIP_IMAGES,Ee);const Je=h.isDataArrayTexture||h.isData3DTexture,Tt=L.isDataArrayTexture||L.isData3DTexture;if(h.isDepthTexture){const At=he.get(h),ut=he.get(L),mt=he.get(At.__renderTarget),oi=he.get(ut.__renderTarget);pe.bindFramebuffer(b.READ_FRAMEBUFFER,mt.__webglFramebuffer),pe.bindFramebuffer(b.DRAW_FRAMEBUFFER,oi.__webglFramebuffer);for(let Xt=0;Xt<le;Xt++)Je&&(b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,he.get(h).__webglTexture,U,Ee+Xt),b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,he.get(L).__webglTexture,J,et+Xt)),b.blitFramebuffer(Te,be,ae,de,Ne,ze,ae,de,b.DEPTH_BUFFER_BIT,b.NEAREST);pe.bindFramebuffer(b.READ_FRAMEBUFFER,null),pe.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else if(U!==0||h.isRenderTargetTexture||he.has(h)){const At=he.get(h),ut=he.get(L);pe.bindFramebuffer(b.READ_FRAMEBUFFER,qa),pe.bindFramebuffer(b.DRAW_FRAMEBUFFER,Ka);for(let mt=0;mt<le;mt++)Je?b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,At.__webglTexture,U,Ee+mt):b.framebufferTexture2D(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,At.__webglTexture,U),Tt?b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,ut.__webglTexture,J,et+mt):b.framebufferTexture2D(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,ut.__webglTexture,J),U!==0?b.blitFramebuffer(Te,be,ae,de,Ne,ze,ae,de,b.COLOR_BUFFER_BIT,b.NEAREST):Tt?b.copyTexSubImage3D(Qe,J,Ne,ze,et+mt,Te,be,ae,de):b.copyTexSubImage2D(Qe,J,Ne,ze,Te,be,ae,de);pe.bindFramebuffer(b.READ_FRAMEBUFFER,null),pe.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else Tt?h.isDataTexture||h.isData3DTexture?b.texSubImage3D(Qe,J,Ne,ze,et,ae,de,le,Xe,Me,qe.data):L.isCompressedArrayTexture?b.compressedTexSubImage3D(Qe,J,Ne,ze,et,ae,de,le,Xe,qe.data):b.texSubImage3D(Qe,J,Ne,ze,et,ae,de,le,Xe,Me,qe):h.isDataTexture?b.texSubImage2D(b.TEXTURE_2D,J,Ne,ze,ae,de,Xe,Me,qe.data):h.isCompressedTexture?b.compressedTexSubImage2D(b.TEXTURE_2D,J,Ne,ze,qe.width,qe.height,Xe,qe.data):b.texSubImage2D(b.TEXTURE_2D,J,Ne,ze,ae,de,Xe,Me,qe);b.pixelStorei(b.UNPACK_ROW_LENGTH,Be),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,St),b.pixelStorei(b.UNPACK_SKIP_PIXELS,rn),b.pixelStorei(b.UNPACK_SKIP_ROWS,Et),b.pixelStorei(b.UNPACK_SKIP_IMAGES,mn),J===0&&L.generateMipmaps&&b.generateMipmap(Qe),pe.unbindTexture()},this.initRenderTarget=function(h){he.get(h).__webglFramebuffer===void 0&&De.setupRenderTarget(h)},this.initTexture=function(h){h.isCubeTexture?De.setTextureCube(h,0):h.isData3DTexture?De.setTexture3D(h,0):h.isDataArrayTexture||h.isCompressedArrayTexture?De.setTexture2DArray(h,0):De.setTexture2D(h,0),pe.unbindTexture()},this.resetState=function(){P=0,N=0,V=null,pe.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(n),t.unpackColorSpace=rt._getUnpackColorSpace()}}function ht(e){return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function wt(e,n,t){const i=document.createElement("canvas");i.width=e,i.height=n;const r=i.getContext("2d");if(!r)throw Error("Не удалось создать текстуры");t(r);const a=new _s(i);return a.colorSpace=Ui,a.anisotropy=1,a}function ti(e,n){const t=ht(427),i=e.getImageData(0,0,e.canvas.width,e.canvas.height),r=i.data;for(let a=0;a<r.length;a+=4){const s=(t()-.5)*n;r[a]+=s,r[a+1]+=s,r[a+2]+=s}e.putImageData(i,0,0)}function Hi(){return wt(256,256,e=>{const n=e.createRadialGradient(128,128,0,128,128,128);for(const[t,i]of[[0,1],[.06,.81],[.18,.41],[.36,.2],[.6,.083],[1,0]])n.addColorStop(t,`rgba(255,255,255,${i})`);e.fillStyle=n,e.fillRect(0,0,256,256)})}function ra(e){const n=e?2048:1024,t=1024;return wt(n,t,i=>{const r=ht(e?86:183);if(i.fillStyle=e?"#281f26":"#1c2433",i.fillRect(0,0,n,t),e)for(let p=0;p<t/7;p++)for(let u=-1;u<n/19;u++)i.fillStyle=["#594950","#57464a","#443c45","#544650","#665456"][Math.floor(r()*5)],i.fillRect(u*19+p%2*9,7*p,18,6);const a=e?11:12,s=e?3:9;for(let p=0;p<a;p++)for(let u=0;u<s;u++){const m=n/a,_=t/s,g=(p+.13)*m,v=(u+.2)*_,E=m*.74,x=_*.59;e||(i.fillStyle=r()<.5?"#29354a":"#253249",i.fillRect(p*m,u*_,m-2,_-2));const f=e?r()>.28:r()>.84;if(f){const T=i.createRadialGradient(g+E*.5,v+x*.5,0,g+E*.5,v+x*.5,_*.83);T.addColorStop(0,e?"#ff8b38aa":"#ffa45644"),T.addColorStop(1,"#ff994400"),i.fillStyle=T,i.fillRect(p*m-m*.4,u*_-_*.3,m*1.8,_*1.6)}i.fillStyle="#0a111f",i.fillRect(g-6,v-6,E+12,x+14);const o=i.createLinearGradient(g,v,g+E*.4,v+x);o.addColorStop(0,f?r()<.4?"#b26136":"#e57732":"#182035"),o.addColorStop(.59,f?r()<.5?"#ffd781":"#ffb34e":"#34374a"),o.addColorStop(1,f?"#95512e":"#101b2c"),i.fillStyle=o,i.fillRect(g,v,E,x),i.fillStyle=f?"#fff5b9":"#5f6581",i.fillRect(g+E*.12,v+x*.23,E*.72,x*.024),i.fillStyle="#321a237d",i.fillRect(g+r()*E*.76,v,E*.24,x);for(let T=0;T<12;T++){i.fillStyle=r()<.6?"#150d17ab":"#4c292894";const C=r()*r()*.24*x;i.fillRect(g+r()*E*.87,v+x-C,E*.11,C)}if(r()<.3){i.fillStyle="#2a1c256e";for(let T=0;T<12;T++)i.fillRect(g,v+T*x*.045,E,x*.025)}i.fillStyle=f?"#503334":"#101a2b";for(const T of[.26,.59,.79])i.fillRect(g+T*E,v,.048*E,x);i.fillRect(g,v+x*.32,E,x*.036),i.fillStyle=f?"#cd8855":"#515d74",i.fillRect(g-8,v+x+4,E+16,4),i.fillStyle="#08091488",i.fillRect(g-10,v+x+8,E+20,7);for(let T=0;T<8;T++)i.fillRect(g+E*r(),v+x+8,1+r()*3,r()*_*.13)}for(let p=0;p<1800;p++)i.fillStyle=r()>.5?"#1413280c":"#f9d1bc09",i.fillRect(r()*n,r()*t,2+r()*13,20+r()*110);const c=i.createLinearGradient(0,0,0,t);c.addColorStop(0,"#00082042"),c.addColorStop(.7,"#040b1b16"),c.addColorStop(1,"#020416aa"),i.fillStyle=c,i.fillRect(0,0,n,t),ti(i,e?21:10)})}function hu(){return wt(1024,1024,e=>{const n=ht(88);function t(i,r,a,s,c,p){const u=i+a*Math.sin(s),m=r-a*Math.cos(s);if(e.lineCap="round",e.strokeStyle=p>4?"#10131c":"#121b2a",e.lineWidth=c,e.beginPath(),e.moveTo(i,r),e.lineTo(u,m),e.stroke(),e.lineWidth=c*.09,e.strokeStyle="#768299",e.beginPath(),e.moveTo(i-c*.43,r),e.lineTo(u-c*.43,m),e.stroke(),p>0){for(const _ of[-1,1])t(u,m,a*(.54+n()*.29),s+_*n()*.75-s*.12,c*.68,p-1);p>4&&t(u,m,a*.52,s*.3,c*.44,p-2)}else n()<.3&&(e.fillStyle=n()<.8?"#4f3524":"#c27735",e.fillRect(u,m,4,7))}t(510,1030,235,.05,47,10)})}function mu(){const e=wt(64,64,n=>{n.lineWidth=3,n.strokeStyle="#b8c2d0",n.beginPath(),n.moveTo(0,0),n.lineTo(64,64),n.moveTo(0,64),n.lineTo(64,0),n.stroke()});return e.wrapS=e.wrapT=Jn,e.repeat.set(28,12),e}function _u(){const e=wt(1024,1024,n=>{const t=ht(72),i=n.createImageData(1024,1024);for(const[r,a]of[[4,106],[8,48],[16,39],[32,34],[128,23],[256,18]]){let s=function(p,u){return c[p%r+u%r*r]};const c=Float32Array.from({length:r*r},()=>t()*a);for(let p=0;p<1024;p++)for(let u=0;u<1024;u++){const m=u*r/1024,_=p*r/1024,g=m|0,v=_|0,E=m-g,x=_-v;i.data[4*(p*1024+u)]+=(s(g,v)*(1-E)+s(g+1,v)*E)*(1-x)+(s(g,v+1)*(1-E)+s(g+1,v+1)*E)*x}}for(let r=0;r<i.data.length;r+=4)i.data[r+1]=t()*255,i.data[r+2]=t()*255,i.data[r+3]=255;n.putImageData(i,0,0);for(let r=0;r<2e3;r++){const a=t()*1024,s=t()*1024;n.strokeStyle="#88442299",n.lineWidth=.85,n.beginPath(),n.arc(a,s,t()*8,0,Math.PI*2),n.stroke()}});return e.wrapS=e.wrapT=Jn,e.colorSpace=$t,e}function gu(e){const n=ht(3214),t=e.createBuffer(1,e.sampleRate*2,e.sampleRate),i=t.getChannelData(0);for(let p=0;p<i.length;p++)i[p]=n()*2-1;const r=e.createDynamicsCompressor();r.connect(e.destination);function a(p,u,m,_,g=0,v=!1){const E=e.currentTime+g,x=e.createGain(),f=e.createStereoPanner();if(f.pan.value=Math.min(1,Math.max(-1,_)),x.gain.setValueAtTime(1e-4,E),x.gain.linearRampToValueAtTime(u,E+.006),x.gain.exponentialRampToValueAtTime(1e-4,E+m),x.connect(f).connect(r),v){const o=e.createOscillator();o.frequency.setValueAtTime(p,E),o.frequency.exponentialRampToValueAtTime(p*.22,E+m*.6),o.connect(x),o.start(E),o.stop(E+m)}else{const o=e.createBufferSource(),T=e.createBiquadFilter();o.buffer=t,T.type="bandpass",T.frequency.setValueAtTime(p,E),T.frequency.exponentialRampToValueAtTime(p*.3,E+m),o.connect(T).connect(x),o.start(E,n()),o.stop(E+m)}}const s=e.createBufferSource(),c=e.createGain();return s.buffer=t,s.loop=!0,c.gain.value=.028,s.connect(c).connect(r),s.start(),(p,u)=>{switch(p){case"swing":case"miss":a(930,.49,.33,u);break;case"parry":case"clang":a(1620,.52,.79,u,0,!0),a(2360,.48,.58,u,.009,!0),a(2870,.76,.24,u);break;case"block":a(152,.68,.23,u,0,!0),a(430,.68,.18,u);break;case"pick":case"drop":a(524,.43,.22,u),a(380,.4,.19,u,.054,!0);break;case"throw":case"flurry":case"dodge":a(580,.79,.52,u),a(1170,.38,.45,u,.06);break;case"crack":for(let m=0;m<13;m++)a(210+n()*2160,.9,.13+n()*.42,u+n()-.5,n()**2*.37);a(135,.9,.48,u,0,!0);break;case"wind":a(330,.7,.54,u),a(670,.4,.32,u,.09);break;case"step":a(184,.4,.26,u),a(3500,.13,.19,u,.034);break;case"hit":case"heavy":case"hurt":{const m=p==="heavy";if(a(m?132:188,.9,m?.5:.27,u,0,!0),a(2200,.81,.19,u),a(442,.93,.34,u,.026),m)for(let _=0;_<7;_++)a(1400+n()*3100,.38,.16,n()*2-1,.04+n()*.24);break}case"lose":a(119,.71,1.7,0,0,!0);break;case"win":a(890,.27,1.2,0);break}}}const Kn=1/120;function aa(e,n,t=0,i=1){return{x:e,z:n,phase:"approach",timer:0,hp:3+Math.min(3,Math.floor(i/4)),walk:0,dx:0,dz:0,role:t,speed:(t===1?1.19:1)*(1.52+Math.min(1.75,(i-1)*.18)),warning:Math.max(.39,.78-(i-1)*.037-(t===1?.06:0)),hand:0,last:-2,force:0,angle:0,flinch:0}}const oa=1.36,vu=["bat","lid","axe"],Su=2.35,gn=[[0,-9.6],[5.8,-5.7],[-5.8,-5.7],[9.6,-2.1],[-9.5,1.3],[6,10.5],[-5.6,10.5],[0,10.5],[-6.3,-10.7],[6.3,-10.7]];class Na{player={x:0,z:4,yaw:0,pitch:-.12,hp:100,walk:0};enemies=[aa(0,.35)];events=[];state="play";time=0;freeze=0;damage=0;attack=null;queued=0;score=0;wave=1;cleared=0;nextWave=0;nextAttack=0;reserves=0;broken=!1;smashTime=0;drops=[];corpses=[];deaths=0;right=null;shield=!1;guard=!1;parryUntil=0;guardReady=0;slip=0;side=0;footworkReady=0;counter=0;feedback="";until=0;bursts=[];emit(n,t=this.player){this.events.push({cue:n,x:t.x,z:t.z})}notify(n,t=.7){this.feedback=n,this.until=this.time+t}burst(n,t,i,r=this.player.yaw){this.bursts.push({x:n.x,z:n.z,y:t,kind:i,angle:r,age:0})}block(n){if(!n){this.guard=!1;return}this.state!=="play"||this.guard||this.slip>0||this.attack?.weapon||(this.attack=null,this.queued=0,this.guard=!0,this.parryUntil=this.time>=this.guardReady?this.time+.19:0,this.guardReady=this.time+.36)}dodge(n){this.state!=="play"||this.time<this.footworkReady||this.attack?.weapon||(this.guard=!1,this.attack=null,this.queued=0,this.side=n,this.slip=.32,this.footworkReady=this.time+.79,this.emit("dodge"))}punch(n){if(this.state!=="play"||this.slip>.18)return;if(this.attack){this.attack.end-this.attack.age<=.135&&!this.queued&&(this.queued=n);return}const t=n===1?this.right:this.shield?"lid":null,[i,r]=t==="axe"?[.405,1.14]:t==="bat"?[.295,.94]:t==="lid"?[.13,.53]:n===1?[.16,.5]:[.09,.31];this.guard=!1,this.attack={hand:n,age:0,contact:i,end:r,weapon:t,hit:!1},this.emit(t==="bat"?"flurry":"swing")}nearest(){let n;for(const t of this.drops)t.item==="lid"&&this.shield||t.item===this.right||t.flying||t.y>.35||at(t,this.player)>Su||!Lt(this.player,t,this.broken)||(!n||at(this.player,t)<at(this.player,n))&&(n=t);return n}drop(n,t,i,r,a=!1){if(this.drops.push({item:n,x:t.x,z:t.z,y:1.04,vx:Math.sin(i)*r,vz:-Math.cos(i)*r,vy:a?1.75:2.85,flying:a,spin:i}),this.drops.length>30){const s=this.drops.findIndex(c=>!c.flying&&c.y===0);this.drops.splice(Math.max(0,s),1)}}pickup(){if(this.state!=="play"||this.attack)return;const n=this.nearest();if(!n){this.notify("Подойди ближе");return}this.drops.splice(this.drops.indexOf(n),1),n.item==="lid"?this.shield=!0:(this.right&&this.drop(this.right,this.player,this.player.yaw-.84,1.7),this.right=n.item),this.emit("pick"),this.notify(n.item==="lid"?"ЛКМ  ·  толчок     F  ·  сбросить":n.item==="bat"?"ПКМ  ·  по дуге     Q  ·  бросить":"ПКМ  ·  рубить     Q  ·  бросить",1.45)}discard(n=!1){this.state!=="play"||this.attack||(n&&this.shield?(this.shield=!1,this.drop("lid",this.player,this.player.yaw-1.3,1.84),this.emit("drop")):!n&&this.right?(this.drop(this.right,this.player,this.player.yaw,14,!0),this.right=null,this.emit("throw")):this.notify("Рука пуста"))}hurt(n,t,i,r,a,s=0){n.hp-=t;const c=n.hp<=0;this.score+=10*t+(c?100:0),this.freeze=Math.max(this.freeze,i?.096:.045),this.emit(i?"heavy":"hit",n),this.burst(n,a?1.599:1.21,i&&a?"teeth":"blood",r),n.flinch=.2,c?(n.phase="down",n.timer=.82,n.force=i?15.6:4.7,n.angle=r,this.drop(vu[this.deaths++%3],n,r+Math.PI*.44,1.15)):(n.phase="stun",n.timer=i?.47:.28,n.force=s,n.angle=r)}targets(n){const t=this.player,i=n==="bat",r=n==="axe",a=n==="lid",s=!n&&this.counter>this.time,c=i?3.04:r?2.45:s?2.3:1.85,p=i?oa:r?1.12:0;return this.enemies.filter(u=>{const m=at(u,t);return u.hp>0&&m<=c&&m>=p&&Nn(t,t.yaw,u)>(i?.35:a?.45:.76)&&Math.abs(t.pitch)<.66&&Lt(t,u,this.broken)}).sort((u,m)=>Nn(t,t.yaw,m)-Nn(t,t.yaw,u)||at(t,u)-at(t,m))}connect(n){const{hand:t,weapon:i}=n,r=i==="bat",a=i==="axe",s=i==="lid",c=!i&&this.counter>this.time;for(const p of this.targets(i)){const u=t===1&&!i&&p.hand===-1&&this.time-p.last<=.78,m=t===1&&!r;if(n.aim={x:p.x,y:m?1.59:1.19,z:p.z},n.hit=!0,!i&&!c&&t===p.hand&&this.time-p.last<.72){this.emit("block",p),this.notify("Меняй руки"),this.burst(p,1.3,"spark"),p.last=this.time;break}const _=s?0:a?5:r?2:c?5:u?3:t===1?2:1,g=c||u||a||t===1&&_>=p.hp;if(this.hurt(p,_,g,this.player.yaw,m,s?7:r?5.8:0),p.hand=i?0:t,p.last=this.time,c?(this.counter=0,this.notify("КОНТРУДАР   +75"),this.score+=75):u&&(this.notify("ДВОЙКА   +40"),this.score+=40),!r&&!s)break}n.hit||(this.emit("miss"),r&&this.enemies.some(p=>p.hp>0&&at(p,this.player)<oa)&&this.notify("Слишком близко   •   Q  бросить",1))}updateLoot(n){for(const t of this.drops){if(t.y<=0)continue;const i=Math.atan2(t.vx,-t.vz);if(Ft(t,t.vx*n,t.vz*n,this.broken,.07)&&(t.flying=!1,t.vx=0,t.vz=0),t.y+=t.vy*n,t.vy-=14*n,t.spin+=n*11,t.y<=0&&(t.y=0,t.flying=!1,this.emit("drop",t)),!t.flying)continue;const r=this.enemies.find(a=>a.hp>0&&at(a,t)<.61&&Lt(a,t,this.broken));r&&(this.hurt(r,t.item==="axe"?4:2,!0,i,!1,5),t.flying=!1,t.vx=0,t.vz=0,t.vy=1.15)}}incoming(n,t,i,r){const a=this.player;n.phase="contact",n.timer=.115;const s=Nn(a,a.yaw,n)>(this.shield?.03:.34);if(t>2.12||!Lt(a,n,this.broken)){this.emit("miss",n);return}if(this.slip>.025&&this.slip<.306&&s){this.counter=this.time+.59,this.emit("miss",n),this.notify("УКЛОН   •   Ответь сейчас");return}if(i*n.dx+r*n.dz<.8){this.emit("miss",n);return}let c=Math.min(40,25+Math.floor((this.wave-1)*1.6));if(this.guard&&s){if(this.emit(this.shield?"clang":"block",n),this.burst(n,1.44,"spark"),this.parryUntil>this.time){this.counter=this.time+.66,this.parryUntil=0,n.timer=.18,this.emit("parry",n),this.freeze=.064,this.notify("ПАРИРОВАНИЕ   •   Ответь сейчас");return}c=this.shield?0:5,this.notify(this.shield?"ЩИТ":"БЛОК   −5")}else this.attack=null,this.queued=0,this.emit("hurt",n),this.damage=.38;a.hp=Math.max(0,a.hp-c),a.hp||(this.state="lost",this.emit("lose"))}push(n,t){const i=Math.sin(n.angle)*n.force*t,r=-Math.cos(n.angle)*n.force*t;!this.broken&&n.force>5&&ws(n,i,r)&&(this.broken=!0,this.smashTime=this.time,this.score+=80,this.burst(bt,.57,"wood",n.angle),this.emit("crack",bt),this.notify("ПРОЛОМ   +80")),Ft(n,i,r,this.broken)&&(n.force=0),n.force=Math.max(0,n.force-18*t)}advance(n,t){n.force>0&&this.push(n,t),n.flinch=Math.max(0,n.flinch-t),n.timer-=t;const i=this.player;let r=at(i,n);const a=(i.x-n.x)/(r||1),s=r===0?1:(i.z-n.z)/r;switch(n.hp>0&&r<1.04&&(Ft(i,a*(1.04-r),s*(1.04-r),this.broken),r=at(i,n),r<1.04&&Ft(n,-a*(1.04-r),-s*(1.04-r),this.broken)),n.phase){case"approach":{if(r<=1.7&&Lt(n,i,this.broken)){this.time>=this.nextAttack&&(this.nextAttack=this.time+Math.max(.29,.64-this.wave*.029),this.emit("wind",n),Object.assign(n,{phase:"wind",timer:n.warning,dx:a,dz:s}));break}let c=i;if(n.role===1&&r>3.65&&Math.abs(i.x)<7){const m={x:i.x+Math.sign(n.x-i.x||1)*2.65,z:i.z};Lt(i,m,this.broken,.33)&&(c=m)}const p=ys(n,c,this.broken),u=n.speed*t/Math.max(.01,at(n,p));Ft(n,(p.x-n.x)*u,(p.z-n.z)*u,this.broken),n.walk+=t*n.speed*6;break}case"wind":n.timer<=0&&this.incoming(n,r,a,s);break;case"contact":n.timer<=0&&(n.phase="follow",n.timer=.61);break;case"follow":case"stun":n.timer<=0&&(n.phase="approach");break}}reinforce(){for(;this.enemies.length<9&&this.reserves;){const n=this.wave-this.reserves,t=n+(this.broken?0:1);let i=-1,r=gn[t%gn.length];for(let a=0;a<gn.length;a++){const s=gn[(t+a)%gn.length],[c,p]=s,u=Math.min(at(this.player,{x:c,z:p}),...this.enemies.map(m=>at(m,{x:c,z:p})));if(u>i&&(i=u,r=s),u>=3.6)break}this.enemies.push(aa(r[0],r[1],n%2,this.wave)),this.reserves--}}spawn(){this.wave++,this.reserves=this.wave,this.reinforce(),this.notify(this.wave===2?"«Они со мной»":`ВОЛНА  ${this.wave}`,1.35)}waves(n){for(let t=this.enemies.length-1;t>=0;t--){const i=this.enemies[t];i.phase==="down"&&i.timer<=0&&(this.corpses.push({x:i.x,z:i.z,angle:i.angle,role:i.role}),this.enemies.splice(t,1))}this.reserves&&this.reinforce(),!this.enemies.length&&(this.nextWave?(this.nextWave-=n,this.nextWave<=0&&(this.nextWave=0,this.spawn())):(this.cleared=this.wave,this.nextWave=2.25,this.score+=this.wave*100,this.player.hp=Math.min(100,this.player.hp+15),this.emit("win")))}tick(n,t=0,i=0){if(this.state!=="play")return;for(const u of this.bursts)u.age+=n;for(;this.bursts.length&&this.bursts[0].age>1.3;)this.bursts.shift();if(this.freeze>0){this.freeze-=n;return}const r=this.player;this.time+=n,this.damage=Math.max(0,this.damage-n);const a=Math.sin(r.yaw),s=Math.cos(r.yaw),c=(this.guard?2.25:4.6)*n/Math.max(1,Math.hypot(t,i));if(this.slip>0){this.slip=Math.max(0,this.slip-n);const u=n*3.1*this.side*Math.sin(this.slip/.32*Math.PI);Ft(r,s*u,a*u,this.broken)}else if(t||i){Ft(r,(s*t+a*i)*c,(a*t-s*i)*c,this.broken);const u=Math.floor(r.walk/Math.PI);r.walk+=n*11,Math.floor(r.walk/Math.PI)!==u&&this.emit("step")}const p=this.attack;if(p){const u=p.age;if(p.age+=n,p.age<p.contact&&!p.weapon){const m=this.targets(null)[0];p.aim=m?{x:m.x,y:p.hand===1?1.59:1.19,z:m.z}:void 0}p.age>=p.contact&&u<p.contact&&this.connect(p),p.age>=p.end&&(this.attack=null,this.queued&&this.punch(this.queued),this.queued=0)}this.updateLoot(n);for(const u of this.enemies){if(u.hp>0)for(const m of this.enemies){if(u===m||m.hp<=0)continue;const _=at(u,m);if(_<.89){const g=(.89-_)*.48/(_||1);Ft(u,(u.x-m.x||(_===0?.1:0))*g,(u.z-m.z)*g,this.broken)}}if(this.advance(u,n),!r.hp)return}this.waves(n)}}const Eu=new URL("stance-BBoY93hJ.webp",import.meta.url).href,Mu=new URL("windup-Bz7IJB24.webp",import.meta.url).href,xu=new URL("contact-low-DPFcgo8n.webp",import.meta.url).href,Tu=new URL("swing-Cwej2iXe.webp",import.meta.url).href,vn=new Fe;function Rt(e,n,t,i,r,a){const s=2*Math.PI*r/4,c=Math.max(a-2*r,0),p=Math.PI/4;vn.copy(n),vn[i]=0,vn.normalize();const u=.5*s/(s+c),m=1-vn.angleTo(e)/p;return Math.sign(vn[t])===1?m*u:c/(s+c)+u+u*(1-m)}class Mt extends pn{constructor(n=1,t=1,i=1,r=2,a=.1){const s=r*2+1;if(a=Math.min(n/2,t/2,i/2,a),super(1,1,1,s,s,s),this.type="RoundedBoxGeometry",this.parameters={width:n,height:t,depth:i,segments:r,radius:a},s===1)return;const c=this.toNonIndexed();this.index=null,this.attributes.position=c.attributes.position,this.attributes.normal=c.attributes.normal,this.attributes.uv=c.attributes.uv;const p=new Fe,u=new Fe,m=new Fe(n,t,i).divideScalar(2).subScalar(a),_=this.attributes.position.array,g=this.attributes.normal.array,v=this.attributes.uv.array,E=_.length/6,x=new Fe,f=.5/s;for(let o=0,T=0;o<_.length;o+=3,T+=2)switch(p.fromArray(_,o),u.copy(p),u.x-=Math.sign(u.x)*f,u.y-=Math.sign(u.y)*f,u.z-=Math.sign(u.z)*f,u.normalize(),_[o+0]=m.x*Math.sign(p.x)+u.x*a,_[o+1]=m.y*Math.sign(p.y)+u.y*a,_[o+2]=m.z*Math.sign(p.z)+u.z*a,g[o+0]=u.x,g[o+1]=u.y,g[o+2]=u.z,Math.floor(o/E)){case 0:x.set(1,0,0),v[T+0]=Rt(x,u,"z","y",a,i),v[T+1]=1-Rt(x,u,"y","z",a,t);break;case 1:x.set(-1,0,0),v[T+0]=1-Rt(x,u,"z","y",a,i),v[T+1]=1-Rt(x,u,"y","z",a,t);break;case 2:x.set(0,1,0),v[T+0]=1-Rt(x,u,"x","z",a,n),v[T+1]=Rt(x,u,"z","x",a,i);break;case 3:x.set(0,-1,0),v[T+0]=1-Rt(x,u,"x","z",a,n),v[T+1]=1-Rt(x,u,"z","x",a,i);break;case 4:x.set(0,0,1),v[T+0]=1-Rt(x,u,"x","y",a,n),v[T+1]=1-Rt(x,u,"y","x",a,t);break;case 5:x.set(0,0,-1),v[T+0]=Rt(x,u,"x","y",a,n),v[T+1]=1-Rt(x,u,"y","x",a,t);break}}static fromJSON(n){return new Mt(n.width,n.height,n.depth,n.segments,n.radius)}}function Au(e,n=!1){const t=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),r=new Set(Object.keys(e[0].morphAttributes)),a={},s={},c=e[0].morphTargetsRelative,p=new Pn;let u=0;for(let m=0;m<e.length;++m){const _=e[m];let g=0;if(t!==(_.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const v in _.attributes){if(!i.has(v))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+'. All geometries must have compatible attributes; make sure "'+v+'" attribute exists among all geometries, or in none of them.'),null;a[v]===void 0&&(a[v]=[]),a[v].push(_.attributes[v]),g++}if(g!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". Make sure all geometries have the same number of attributes."),null;if(c!==_.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const v in _.morphAttributes){if(!r.has(v))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+".  .morphAttributes must be consistent throughout all geometries."),null;s[v]===void 0&&(s[v]=[]),s[v].push(_.morphAttributes[v])}if(n){let v;if(t)v=_.index.count;else if(_.attributes.position!==void 0)v=_.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". The geometry must have either an index or a position attribute"),null;p.addGroup(u,v,m),u+=v}}if(t){let m=0;const _=[];for(let g=0;g<e.length;++g){const v=e[g].index;for(let E=0;E<v.count;++E)_.push(v.getX(E)+m);m+=e[g].attributes.position.count}p.setIndex(_)}for(const m in a){const _=sa(a[m]);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+m+" attribute."),null;p.setAttribute(m,_)}for(const m in s){const _=s[m][0].length;if(_===0)break;p.morphAttributes=p.morphAttributes||{},p.morphAttributes[m]=[];for(let g=0;g<_;++g){const v=[];for(let x=0;x<s[m].length;++x)v.push(s[m][x][g]);const E=sa(v);if(!E)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+m+" morphAttribute."),null;p.morphAttributes[m].push(E)}}return p}function sa(e){let n,t,i,r=-1,a=0;for(let u=0;u<e.length;++u){const m=e[u];if(n===void 0&&(n=m.array.constructor),n!==m.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=m.itemSize),t!==m.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=m.normalized),i!==m.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=m.gpuType),r!==m.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=m.count*t}const s=new n(a),c=new fn(s,t,i);let p=0;for(let u=0;u<e.length;++u){const m=e[u];if(m.isInterleavedBufferAttribute){const _=p/t;for(let g=0,v=m.count;g<v;g++)for(let E=0;E<t;E++){const x=m.getComponent(g,E);c.setComponent(g+_,E,x)}}else s.set(m.array,p);p+=m.count*t}return r!==void 0&&(c.gpuType=r),c}function $n(e){const n=new Map;for(const t of e.children){if(!(t instanceof ct)||Array.isArray(t.material))continue;t.updateMatrix(),n.has(t.material)||n.set(t.material,[]);const i=t.geometry.index?t.geometry.toNonIndexed():t.geometry.clone();n.get(t.material)?.push(i.applyMatrix4(t.matrix))}e.clear();for(const[t,i]of n)e.add(new ct(Au(i),t));return e}function Oa(){const e=wt(256,768,n=>{const t=ht(315);n.fillStyle="#bc7b45",n.fillRect(0,0,256,768);for(let i=0;i<840;i++){const r=t()*256,a=t()*1160-400;n.strokeStyle=t()<.5?"#5c240747":"#ffd58447",n.lineWidth=t()*2.2,n.beginPath(),n.moveTo(r,a),n.bezierCurveTo(r+t()*12,a+110,r-t()*12,a+180,r+1,a+420),n.stroke()}for(let i=0;i<42;i++)n.fillStyle="#280c0972",n.fillRect(256*t(),t()*768,t()*3,2+t()*22);ti(n,43)});return new vt({map:e,bumpMap:e,bumpScale:.21,specular:9664357,shininess:27})}function Ru(){const e=wt(512,512,n=>{const t=ht(211);n.fillStyle="#7d888f",n.fillRect(0,0,512,512);for(let i=0;i<180;i++){const r=t()*512,a=t()*512;n.strokeStyle=t()>.5?"#fcfcff6e":"#210b0b4d",n.beginPath(),n.moveTo(r,a),n.lineTo(r+t()*20-10,a+t()*48),n.stroke()}for(let i=0;i<56;i++){n.fillStyle="#641e0d70";const r=t()*512,a=t()*512;for(let s=0;s<20;s++)n.fillRect(r+t()*17,a+t()*23,4,3)}ti(n,51)});return new vt({map:e,bumpMap:e,bumpScale:.32,specular:13227498,shininess:44})}function Fa(){const e=Oa(),n=Ru(),t=new vt({color:2758674,shininess:11}),i=new vt({color:12567752,specular:16777215}),r={bat:new Ht,axe:new Ht,lid:new Ht};function a(p,u,m,_=0,g=0,v=0){const E=new ct(u,m);return E.position.set(_,g,v),r[p].add(E),E}const s=[[0,-.17],[.029,-.17],[.032,-.157],[.021,-.131],[.019,.13],[.026,.31],[.05,.64],[.055,.81],[.052,.84],[.04,.854],[0,.855]];a("bat",new gs(s.map(([p,u])=>new pt(p,u)),28),e);for(const[p,u]of[[.694,.009],[.724,.015],[.775,.006]])a("bat",new Vn(.055,.055,u,24),t,0,p);a("axe",new Mt(.044,.965,.056,3,.019),e,0,.313);const c=new vs;c.moveTo(.085,.61),c.lineTo(.085,.75),c.lineTo(-.07,.75),c.quadraticCurveTo(-.15,.75,-.26,.81),c.quadraticCurveTo(-.311,.65,-.25,.515),c.lineTo(-.125,.61),c.lineTo(.085,.61),a("axe",new Ss(c,{depth:.044,bevelThickness:.014,bevelSize:.01,bevelSegments:2}),n,0,0,-.022),a("axe",new Mt(.027,.271,.039,2,.009),i,-.277,.667);for(const p of["bat","axe"])for(let u=0;u<11;u++){const m=p==="bat"?.022:.033;a(p,new Vn(m+.002,m,.022,14),t,0,-.104+.019*u).rotation.z=.095}a("lid",new Vn(.341,.355,.043,42),n,0,0,-.092).rotation.x=Math.PI/2;for(const p of[.346,.301,.178,.14])a("lid",new Es(p,.013,6,42),n,0,0,-.063);a("lid",new Mt(.029,.263,.032,2,.014),t);for(const p of[-1,1])a("lid",new Mt(.042,.03,.096),n,0,.114*p,-.028),a("lid",new Ii(.016,8,6),i,0,.114*p,.016);for(const p of Object.values(r))$n(p);return r}function bu(e){const n=Oa(),t=n.clone();t.color.set(4443844);const i=new vt({color:3159875}),r=new Ht,a=new Ht;e.add(r);const s=new pn,c=(E,x,f,o,T,C,A,O)=>{const P=new ct(s,O);P.position.set(x,f,o),P.scale.set(T,C,A),E.add(P)};for(const E of Ca)for(let x=0;x<3;x++){const f=bt.z+.36-.36*x,o=.43+.314*x;c(a,E.x,o,f,2.52,.092,.331,t),c(a,E.x,o-.112,f,2.48,.133,.28,i);for(const T of[-1,1])c(a,E.x+T*.85,o*.5,f,.077,o,.12,i)}for(const E of[-1,1]){for(const x of[-.22,.22])c(r,E*1.32,.24,bt.z+x,.09,.48,.117,i);c(r,E*1.32,.62,bt.z-.28,.082,.92,.058,i)}for(let E=0;E<3;E++)c(r,0,.49,bt.z-.163+E*.184,3.38,.074,.168,n);for(const E of[.785,1.015])c(r,0,E,bt.z-.284,3.38,.184,.076,t);const p=new vt({color:6723987}),u=new vt({color:11908785,specular:16499879}),m=ht(377);for(const E of[-1,1])for(let x=0;x<3;x++){const f=bt.z+.36-.36*x,o=.43+.314*x;for(const T of[-1,1])c(a,E*3+T*.82,o+.048,f,.073,.02,.071,u),c(a,E*3+T*.85,o-.07,f+.176,.069,.285,.054,i);for(let T=0;T<41;T++)c(a,E*3+m()*2.49-1.25,o+m()*.08-.04,f+.168,.01+m()*.09,.009,.006,p)}$n(r),e.add($n(a));const _=new kt(s,n,24),g=new yn;e.add(_);let v=!1;return E=>{if(r.visible=!E.broken,_.visible=E.broken,!E.broken){v=!1;return}if(v)return;const x=ht(994),f=E.time-E.smashTime;for(let o=0;o<_.count;o++){const T=.53+.34*x(),C=1+x()*4,A=(C+Math.sqrt(C*C+20*T))/10,O=Math.min(f,A);g.position.set((x()-.5)*(3+O*2),Math.max(.049,T+O*C-5*O*O),bt.z+O*(x()-.65)*4),g.scale.set(.29+x()*.68,.043,.095),g.rotation.set(O*(x()-.5)*8,O*(x()-.5)*6,Math.sin(Math.PI*O/A)*1.78),f>=A&&(g.rotation.x=0),g.updateMatrix(),_.setMatrixAt(o,g.matrix),_.setColorAt(o,new ke(o%3===0?6737151:16777215))}_.instanceMatrix.needsUpdate=!0,_.instanceColor&&(_.instanceColor.needsUpdate=!0),_.computeBoundingSphere(),v=f>1.3}}function Cu(e){const n=Fa(),t={axe:[],bat:[],lid:[]},i=Hi();return r=>{const a={axe:0,bat:0,lid:0};for(const s of r.drops){const c=a[s.item]++,p=t[s.item];if(!p[c]){const g=new Ht,v=new Ni(new Oi({map:i,transparent:!0,color:16751138,blending:dn,opacity:.7,depthWrite:!1}));v.scale.set(1.13,.91,1);const E=n[s.item].clone();E.position.y=s.item==="lid"?0:-.32;const x=new Ht;x.add(E),g.add(x,v),p.push(g),e.add(g)}const u=p[c];u.visible=!0,u.position.set(s.x,.098+s.y,s.z);const[m,_]=u.children;_.visible=s.y===0,_.position.y=.137+.033*Math.sin(r.time*4),s.y===0?m.rotation.set(Math.PI/2,s.spin,0,"YXZ"):m.rotation.set(s.spin*.6,s.spin*.39,s.spin)}for(const s of["bat","axe","lid"])for(let c=a[s];c<t[s].length;c++)t[s][c].visible=!1}}function wu(){const e=new Mt(1,1,1,2,.28),n=e.getAttribute("position");for(let t=0;t<n.count;t++){const i=n.getX(t),r=n.getY(t),a=n.getZ(t),s=1+Math.min(0,r)*1.12;n.setXYZ(t,i*s,r+.07*Math.cos(8*i)*Math.min(0,r),a*s)}return e.computeVertexNormals(),new kt(e,new vt({specular:16774866,emissive:6369288,shininess:12}),96)}function Pu(e){const n=wu(),t=new kt(new Ms(1,1),new vt({specular:16762823,shininess:61}),920),i=new kt(new pn,new vt({specular:16762456,shininess:38}),288),r=new Ni(new Oi({map:Hi(),color:16763520,blending:dn,transparent:!0,depthWrite:!1}));e.add(t,i,n,r);const a=new yn,s=new ke;return c=>{n.count=0,t.count=0,i.count=0,r.visible=!1;for(const p of c.bursts){const u=p.kind==="teeth",m=p.kind==="wood",_=p.kind==="spark",g=p.age,v=u?126:m?79:34,E=ht(913),x=Math.cos(p.angle),f=Math.sin(p.angle);g<.11&&(r.visible=!0,r.scale.setScalar(u?1.39:.72),r.material.opacity=.79-g*6,r.position.set(p.x-f*.18,p.y,p.z+x*.18));for(let o=0;o<v;o++){const T=u&&o%15===0,C=(E()-.61)*(u?16:7),A=E()*3+.51,O=(E()-.34)*6,P=.005+E()**3*.021,N=g+.018,V=p.x+(C*x-A*f)*N,S=p.z+(C*f+A*x)*N,l=p.y+O*N-N*N*6;if(l<.03||N>.81)continue;const R=T?n:m||_?i:t;R.count>=R.instanceMatrix.count||(a.position.set(V,l,S),T||m||_?(a.rotation.set(o+g*13,g*8,o+g*9),T?a.scale.set(.039,.056,.033).multiplyScalar(Pt(1.65-g*3,.08,1)):a.scale.set(.006,.04+P*3,.007),s.set(m?13800274:16764467)):(a.rotation.set(.24,p.angle,Math.atan2(O,C),"YXZ"),a.scale.set(P*(1+2.7*Pt(1-3*g,0,1)),P,P),s.set(o%4===0?15862280:10289927)),a.updateMatrix(),R.setMatrixAt(R.count,a.matrix),R.setColorAt(R.count++,s))}}for(const p of[i,t,n])p.visible=p.count>0,p.visible&&(p.instanceMatrix.needsUpdate=!0,p.instanceColor&&(p.instanceColor.needsUpdate=!0),p.computeBoundingSphere())}}function Ba(e){return e.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <color_fragment>",`
      vec3 ink=sampledDiffuseColor.rgb;
      float red=ink.r/(.023+ink.r+ink.g+ink.b);
      float cloth=smoothstep(.75,.875,red)*(1.-smoothstep(.64,.74,vMapUv.y));
      #ifdef USE_COLOR
        cloth*=vColor.b;
      #endif
      vec3 indigo=vec3(ink.b+.036*ink.r,ink.g+.134*ink.r,.8*ink.r);
      diffuseColor.rgb=mix(diffuseColor.rgb,indigo*diffuse,cloth);`)},e}function yu(e,n,t){const i=wt(256,256,m=>{const _=ht(181);m.fillStyle="#700a0e";for(let g=0;g<190;g++){const v=_()*6.28,E=_()*115;m.beginPath(),m.arc(128+Math.cos(v)*E,128+Math.sin(v)*E,1+_()**3*(113-E)*.49,0,6.29),m.fill()}}),r=new nn(2.46,2.7).translate(0,.84,0),a=new Gt({map:i,alphaTest:.3,transparent:!0,opacity:.67,depthWrite:!1}),s=Ba(new Gt({map:t,alphaTest:.43,color:10781320,side:Ct})),c=[],p=new yn;let u=0;return m=>{if(m.corpses.length<u){u=0;for(const{bodies:_,pools:g}of c)_.count=g.count=0}for(;u<m.corpses.length;){const _=m.corpses[u],g=Math.floor(u/100),v=u%100;if(!c[g]){const f=new kt(n,s,100),o=new kt(r,a,100);c.push({bodies:f,pools:o}),e.add(f,o)}const{bodies:E,pools:x}=c[g];p.position.set(_.x,.021+.002*(v%9),_.z),p.rotation.set(-Math.PI*.5,-_.angle,0,"YXZ"),p.updateMatrix(),E.setColorAt(v,new ke(0,0,_.role)),E.instanceColor&&(E.instanceColor.needsUpdate=!0);for(const f of[E,x])f.setMatrixAt(v,p.matrix),f.count=v+1,f.instanceMatrix.needsUpdate=!0,f.computeBoundingSphere();u++}}}function Lu(e){const n=new Aa(12179455,2.71);n.position.set(-5,9,3),e.add(new Ra(16770777,7557448,1.3),n);const t=bu(e),i=Cu(e),r=Pu(e);return a=>{t(a),i(a),r(a)}}function la(e){const n=ht(e?400:919),t=wt(512,512,i=>{i.fillStyle=e?"#c6b7a3":"#b5684a",i.fillRect(0,0,512,512);for(let r=0;r<420;r++)i.fillStyle=r%3?"#3a110b0a":"#ffe6c409",i.beginPath(),i.arc(n()*512,n()*512,n()*48,0,Math.PI*2),i.fill();if(e){for(let r=0;r<512;r+=3)i.fillStyle="#33242533",i.fillRect(0,r,512,1),i.fillStyle="#fffffc46",i.fillRect(r,0,1,512);for(let r=0;r<512;r+=32)i.fillStyle="#4b2d2447",i.fillRect(0,r,512,4),i.fillStyle="#ffffff41",i.fillRect(0,r+4,512,2);for(let r=0;r<9;r++){const a=n()*512,s=n()*512;for(let c=0;c<75;c++)i.fillStyle=r%3?"#340e0a37":"#66151055",i.beginPath(),i.arc(a+n()*41,s+n()*63,n()**3*6,0,6.29),i.fill()}}else for(let r=0;r<3400;r++){const a=n()*512,s=n()*512;i.strokeStyle="#270e084d",i.lineWidth=.85,i.beginPath(),i.moveTo(a,s),i.quadraticCurveTo(a-3,s+4,a+4,s+n()*14),i.stroke()}ti(i,e?77:41);for(let r=0;r<440;r++){const a=n()*512,s=n()*512;i.fillStyle="#2e132356",i.fillRect(a,s,2,3),i.fillStyle="#fff7e6ac",i.fillRect(a,s,1.4,1.2)}});return t.wrapS=t.wrapT=Jn,new vt({map:t,bumpMap:t,bumpScale:e?.38:.23,specular:e?4999494:10319731,shininess:e?18:32})}function Si(e,n=0){const t=[],i=[],r=[];for(const[c,[p,u,m,_=0]]of e.entries())for(let g=0;g<=40;g++){const v=g/40*Math.PI*2,E=Math.sin(v),x=-Math.cos(v),f=1+.016*Math.sin(v*7+p*13)+.013*Math.cos(4*v+p*8);if(t.push(E*u*f,_+x*m*f,p+E*n+.001*Math.sin(v*5)),i.push(g/40,p*3.4+.12),g<40&&c>0){const o=c*41+g;r.push(o-40-1,o-40,o,o-40,o+1,o)}}const s=new Pn;return s.setAttribute("position",new qn(t,3)),s.setAttribute("uv",new qn(i,2)),s.setIndex(r),s.computeVertexNormals(),s}function Uu(e,n){const t=new Ht;function i(_,g,v=0,E=0,x=0){const f=new ct(_,g);return f.position.set(v,E,x),t.add(f),f}i(Si([[.024,.034,.032],[.052,.039,.033],[.09,.041,.035],[.15,.048,.042],[.21,.06,.052],[.32,.066,.059],[.55,.059,.054]]),n),i(Si([[-.05,.001,.001],[-.046,.043,.039],[-.026,.061,.05],[0,.06,.051],[.028,.051,.041],[.048,.04,.034],[.105,.043,.037]]),e);for(let _=0;_<9;_++){const g=_*.014-.019,v=Pt(1-(g-.005)*19,0,1),E=.044+v*.018,x=.039+v*.014;i(Si([[g-.011,E-.005,x-.005],[g-.009,E,x],[g-.007,E+.001,x+.001],[g+.009,E,x],[g+.01,E-.005,x-.005]],Math.sin(_*17)*.009),e)}const r=n,a=new vt({color:6958624}),s=new vt({color:13997177,shininess:23});for(let _=0;_<4;_++){const g=(_-1.5)*.026,v=-.05+(_-1)**2*.0033;i(new Mt(.028,.075,.042,3,.013),r,g,-.002,v),i(new Mt(.026,.029,.058,3,.011),r,g,-.034,v+.014);for(const E of[-.018,-.015,.009])i(new Mt(.023,.0012,.003),a,g,E,v-.0202)}i(new Mt(.037,.047,.071,4,.02),r,-.049,-.009,-.006).rotation.x=-.44;const c=i(new Mt(.037,.037,.068,4,.016),r,-.049,-.029,-.045);c.rotation.y=-.63,i(new Mt(.016,.004,.021,3,.002),s,-.042,-.046,-.057).rotation.y=-.63;const p=new kt(new Ii(1,5,4),new vt({color:11699308,specular:16777215,shininess:12}),196),u=new yn,m=ht(313);for(let _=0;_<p.count;_++){const g=1.8+m()*3.1,v=m()*.197+.096,E=.041+Math.min(.025,(v-.09)*.15);u.position.set(Math.sin(g)*E,-Math.cos(g)*(E-.006),v),u.scale.setScalar(4e-4+m()**3*.0016),u.updateMatrix(),p.setMatrixAt(_,u.matrix)}return $n(t),t.add(p),t}function Du(){const e=new ba,n=new Jt(60,16/9,.02,3),t=la(!0),i=la(!1),r=Uu(t,i),a=[r,r.clone()],s=Fa(),c=new Fe;e.add(...Object.values(s)),e.add(...a,new Ra(16773598,7754340,1.03));function p(m,_,g,v,E){const x=new Aa(v,E);return x.position.set(m,_,g),e.add(x),x}p(-2,3,-3,10013439,5.2),p(3,3,1,16764083,1.55);const u=p(4,1,-2,16724770,1.7);return(m,_,g,v)=>{u.intensity=1.6+.7*Math.sin(v*8),n.aspect=_.aspect;const E=Number(g.guard),x=Math.sin(g.slip/.32*Math.PI);s.lid.visible=g.shield,s.bat.visible=g.right==="bat",s.axe.visible=g.right==="axe",n.updateProjectionMatrix();for(const[f,o]of a.entries()){const T=f*2-1,C=g.attack;let A=0;if(C?.hand===T){const S=Math.min(C.age/C.contact,1),l=Pt((C.age-C.contact-.047)/(C.end-C.contact-.047),0,1);A=S*S*(3-2*S)*(1-l*l*(3-2*l))}const O=Math.sin(g.player.walk+T*.8)*.008+Math.sin(v*2.9+T)*.004;o.scale.set(T,1,1);const P=f===1?g.right:g.shield?"lid":null,N=.239+O-.137*E,V=-.159+O+(g.shield?.065:.132)*E-g.damage*.09+.044*x;if(o.position.set(T*N,V,-.436+.088*E),P)if(P==="lid")o.position.set(-.263+.105*E+.117*A,-.211+.069*E+.08*A,-.425-.138*A),o.rotation.set(.77,.18,.22),s.lid.scale.setScalar(.588),s.lid.position.copy(o.position),s.lid.rotation.set(-.29,.7-.37*E,.25,"YXZ");else{const S=C?.hand===T?C.age/C.contact:0,l=S<1?Math.sin(S*Math.PI)*.084:0,R=P==="bat"?A:0;o.position.x+=l-.27*R-.09*A,o.position.y+=l+.076*A,o.position.z-=.09*A,o.rotation.set(.66,.38+.68*R,-.4,"YXZ");const y=s[P];y.scale.setScalar(.68),y.position.copy(o.position),P==="axe"?y.rotation.set(-.57-.94*A+l*6,-.26+.54*A,-.33+.56*A,"YXZ"):y.rotation.set(-.84-A*.43+l*8,.15+R*.98,.15+.26*A,"YXZ")}else{let S=.053*T,l=T>0?.068:.01;C?.aim&&C.hand===T&&(c.set(C.aim.x,C.aim.y,C.aim.z).project(_),S=Pt(c.x*_.aspect*.314+T*.065,-.369,.369),l=Pt(c.y*.315,-.176,.181)),o.position.lerp(c.set(S,l,-.562),A),o.rotation.set(.61+A*.196+E*.32,T*(.56+.04*A)-S*A*.78,T*(.28-.19*A-.37*E),"YXZ")}}m.autoClear=!1,m.clearDepth(),m.render(e,n),m.autoClear=!0}}function Iu(e){e.background=new ke(1056055),e.fog=new xs(3491428,.023);const n=ht(2912),t=new Map;function i(l,R,y,D,B,X,H,Q,z=0){const se=new yn;se.position.set(R,y,D),se.rotation.y=z,se.scale.set(B,X,H),se.updateMatrix(),t.has(l)||t.set(l,[]),t.get(l)?.push({matrix:se.matrix,color:new ke(Q)})}const r=new pn,a=new Vn(.5,.5,1,10);function s(l,R,y,D,B,X,H,Q=0){i(r,l,R,y,D,B,X,H,Q)}function c(l,R,y,D,B,X){i(a,l,R,y,D,B,D,X)}function p(l,R,y,D,B,X,H=0,Q=16777215,z=!1){const se=new ct(new nn(D,B),new Gt({map:X,side:Ct,color:Q,alphaTest:.16,transparent:z}));return se.position.set(l,R,y),se.rotation.y=H,e.add(se),se}const u=Hi();function m(l,R,y,D,B,X=1){const H=new Ni(new Oi({map:u,color:B,opacity:X,transparent:!0,blending:dn,depthWrite:!1,fog:!1}));return H.position.set(l,R,y),H.scale.setScalar(D),e.add(H),H}const _=wt(1536,512,l=>{const R=ht(312),y=l.createLinearGradient(0,0,0,512);y.addColorStop(0,"#03081b"),y.addColorStop(.8,"#162a47"),y.addColorStop(1,"#3b4965"),l.fillStyle=y,l.fillRect(0,0,1536,512);for(let D=0;D<1900;D++){const B=R()*1536,X=R()*450,H=R()*150+11;l.save(),l.translate(B,X),l.scale(1,.34);const Q=l.createRadialGradient(0,0,0,0,0,H);Q.addColorStop(0,D%3?"#718ab91c":"#04091933"),Q.addColorStop(1,"#26344f00"),l.fillStyle=Q,l.fillRect(-H,-H,H*2,H*2),l.restore()}}),g=new ct(new Ii(56,44,24,0,6.284,0,1.66),new Gt({map:_,side:xt,fog:!1,depthWrite:!1}));g.renderOrder=-5,e.add(g);const v=ra(!1),E=ra(!0);for(const[l,R,y,D]of[[-18,-36,20,0],[6,-43,24,.25],[-31,-8,26,1.57],[-34,15,20,1.6],[4,32,22,3.14],[31,8,26,-1.57]]){p(l,y*.5,R,22,y,v,D),s(l-Math.sin(D)*4,y*.5,R-Math.cos(D)*4,22,y,7.89,1318190,D);for(let B=0;B<8;B++){const X=(B-4)*2.6,H=l+Math.cos(D)*X,Q=R-Math.sin(D)*X;s(H,y+.28,Q,.8,.62,.7,1120296),c(H,y+.85,Q,.06,2.4,659480),s(H,y+1.6,Q,1.2,.06,.06,791586,D)}}s(19,5.25,-3,10,10.5,31,3288116),p(13.97,5.65,-3,31,9.7,E,-Math.PI/2).material.color.multiplyScalar(1.65);for(const l of[-16,-10.9,-8.2,-2.62,3.2,8.85])m(13.58,5.63,l,5.57,16745507,.44),m(13.58,8.75,l,5.71,16757573,.29);p(19,5.65,12.53,10,9.7,E);for(const l of[.7,3.88,7.1,10.56])s(13.82,l,-3,.43,.16,31.2,2301483),s(13.79,l+.09,-3,.48,.034,31.2,9864314);for(const l of[-17,-12.1,.6,11.9])c(13.54,5.2,l,.17,10.44,2237490);for(let l=0;l<6;l++)s(11.9+l*.16,.07+l*.14,-8.6,2.6-l*.27,.14,5.3,l%2?6901832:6180170);s(13.6,2,-8.6,.62,3.18,5,5784121);for(const l of[-9.34,-7.86])s(13.24,2.12,l,.13,2.68,1.43,2959142),s(13.15,2.45,l,.07,1.44,1.24,16429656),c(13.07,1.94,l,.05,.5,12692619);s(12.45,3.64,-8.6,3.88,.34,6.21,3747123);const x=wt(768,80,l=>{l.fillStyle="#281e21",l.fillRect(0,0,768,80),l.font="900 62px Arial",l.fillStyle="#ffde9e",l.textAlign="center",l.fillText("Ш К О Л А   №  1 7",384,62)});p(10.47,3.76,-8.6,6.18,.69,x,-Math.PI/2);for(const l of[-11.04,-6.16])c(10.92,1.75,l,.23,3.52,5654087),s(11.34,3.38,l,.28,.14,.56,16770730),m(11.15,3.31,l,4.1,16751942);const f=hu();for(let l=0;l<25;l++){const R=2*Math.PI*l/25,y=Math.sin(R)*(15+n()*8),D=Math.cos(R)*(16+n()*6);if(y>9&&D<14)continue;const B=7+n()*8;p(y,B/2,D,B,B,f,R+Math.PI)}const o=mu();for(const l of[-1,1]){for(let D=-2;D<=2;D++){D!==0&&p(D*4.3,1.09,l*11.8,4.3,2.16,o,0,5858425,!0),(l<0||D!==-1)&&p(l*10.8,1.09,D*4.72,4.72,2.16,o,Math.PI/2,6645367,!0);for(const B of[.16,2.2])D!==0&&s(D*4.3,B,l*11.8,4.3,.063,.07,3093824),(l<0||D!==-1)&&s(l*10.8,B,D*4.72,.07,.07,4.72,3093824)}for(let D=-2.5;D<3;D++)c(4.3*D,1.18,l*11.8,.103,2.36,1515309),c(l*10.8,1.18,D*4.72,.103,2.36,1515309);const R=-8.55*l,y=-4.5*l;p(R-l*.62,1.15,y,5.25,2.3,o,Math.PI/2,12304060,!0);for(const D of[y-2.6,y+2.6]){c(R,1.2,D,.114,2.4,12303812);for(let B=0;B<20;B++)c(R,.1+n()*2.2,D,.117,n()*.12,6965309);s(R-l*.34,.066,D,.84,.13,.14,10722193)}s(R,2.4,y,.12,.12,5.3,14867921);for(let D=0;D<4;D++){const B=-4.8*l+1.46*(D-1.5),X=1.6+D*.35;c(8.9*l,X/2,B,.097,X,6897718),D<3&&s(8.9*l,X-.08,B+.72,.07,.072,1.48,11756342)}}for(const[l,R]of[[-10.8,-13.1],[8.8,11],[-10,9.8]]){for(const y of[-.21,.21])c(l+y,4.25,R,.086,8.5,4872301);for(let y=0;y<20;y++)s(l,y*.43,R,.52,.034,.05,5333368);s(l,8.55,R,2.1,1.37,.28,1383719);for(const y of[-.64,0,.64])for(const D of[0,.62])s(l+y,8.24+D,R,.52,.5,.38,16777215);m(l,8.55,R-Math.sign(R)*.29,11,9550847,2.1),m(l,8.55,R-Math.sign(R)*.28,4.65,15333375,1)}s(-5.4,.51,-14.62,2.28,.72,4.5,7964058),s(-5.4,1.04,-14.83,2.05,.82,2.23,1253173),s(-5.4,1.44,-14.85,2.09,.095,2.26,8885422),s(-5.4,.58,-12.33,1.15,.42,.094,1119521),s(-5.4,.34,-12.3,2.4,.12,.13,3224637);for(let l=0;l<7;l++)s(-5.4,.455+l*.046,-12.27,1.16,.012,.021,12041671);s(-5.4,.312,-12.208,.59,.14,.026,16248272),s(-5.4,.84,-12.305,2.18,.026,.057,15002100),s(-5.4,.91,-12.89,2.25,.04,1.21,12632252);for(const l of[-1,1])s(-5.4+l*1.14,.55,-14.62,.046,.255,4.27,1133986),s(-5.4+l*1.16,1.08,-13.72,.37,.129,.15,1514018),s(-5.4+l*.96,1.195,-13.7,.054,.555,.057,12370890),s(-5.4+l*.55,1.11,-13.774,.58,.23,.05,2108484),s(-5.4+l*.96,.591,-12.245,.11,.08,.063,16741154);const T=[];for(const l of[-1,1]){const R=-5.4+l*.78;s(R,.66,-12.29,.43,.23,.145,16773055),m(R,.66,-12.17,2.17,16757588,1.32),s(R,.24,-13.27,.4,.48,.57,921626),c(-5.4+l*1.01,1.15,-13.72,.088,.56,8753307),s(-5.4+l*.41,1.62,-14.55,.74,.19,.3,l<0?3772415:16722234),T.push(m(-5.4+l*.49,1.73,-14.34,5,l<0?1146111:16718117,2))}for(let l=0;l<850;l++){const R=n()*21-10.5,y=n()*23-11.5;Math.abs(R)<4&&n()<.73||s(R,.009,y,.043+n()*.107,.009,.052,[9196077,9655348,4729124,11761971][l%4],n()*6)}for(const[l,R]of t){const y=new kt(l,new Gt,R.length);R.forEach(({matrix:D,color:B},X)=>{y.setMatrixAt(X,D),y.setColorAt(X,B)}),e.add(y)}const C=new Float32Array(6*1700);for(let l=0;l<C.length;l+=6)C[l]=n()*25-12.5,C[l+1]=n()*13,C[l+2]=n()*25-12.5,C[l+3]=C[l]+.027,C[l+4]=C[l+1]-.175,C[l+5]=C[l+2];const A=new Pn;A.setAttribute("position",new fn(C,3));const O=new Ts(A,new As({color:12111359,transparent:!0,opacity:.22,blending:dn,depthWrite:!1}));e.add(O);const P=new en(640,360),N=new Jt,V=new ct(new nn(90,90),new Vt({uniforms:{pool:{value:P.texture},grit:{value:_u()},t:{value:0}},vertexShader:`
    varying vec3 pos;
    varying vec4 proj;
    void main(){
      pos=(modelMatrix*vec4(position,1.)).xyz;
      gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
      proj=gl_Position;
    }`,fragmentShader:`
    uniform sampler2D pool,grit;
    uniform float t;
    varying vec3 pos;
    varying vec4 proj;
    void main(){
      vec2 uv=proj.xy/proj.w*vec2(.5,-.5)+.5;
      vec2 p=pos.xz;
      vec3 n=texture2D(grit,p*.13).rgb;
      vec3 b=texture2D(grit,p*.42).rgb;
      vec3 ripple=texture2D(grit,p*.26+vec2(.0,t*.028)).rgb;
      float wet=smoothstep(.35,.68,n.x*.75+b.x*.25);
      float track=length(vec2(p.x-6.,max(0.,abs(p.y)-5.)));
      float lane=1.-smoothstep(2.8,2.85,abs(track-6.));
      float ink=(1.-smoothstep(.015,.05,abs(fract(track/1.1)-.5)))*lane;
      float field=max(step(abs(length(p)-3.),.04),step(abs(p.y),.035));
      vec3 base=mix(vec3(.015,.029,.037),vec3(.078,.021,.029),lane);
      base+=vec3(.19,.185,.16)*max(ink,field)*smoothstep(.16,.7,b.y);
      base*=(.15+b.y+n.z)*(.3+n.x)*(.75-.39*wet);
      vec2 offset=(n.yz-.5)*.8+(b.yz-.5)*.26+(ripple.yz-.5)*.25;
      offset*=vec2(.033,.13)*(1.25-wet*.93);
      vec3 spec=texture2D(pool,clamp(uv+offset,.001,.999)).rgb;
      float fres=1.-normalize(cameraPosition-pos).y;
      vec3 color=base+spec*(.23+wet*.64+fres*.33)*(.37+1.5*n.y);
      color+=pow(max(0.,b.z*.63+n.z*.37),14.)*vec3(.25,.31,.48);
      vec2 glare=p-vec2(-5.4,-12.);
      float stripe=exp(-abs(glare.x)*1.24)*exp(-abs(glare.y)*.105);
      color+=stripe*(n.y*n.y*b.y+.15)*mix(vec3(.021,.18,1.),vec3(1.,.04,.01),.5+.49*sin(t*8.));
      vec2 amber=p-vec2(11.,-8.6);
      color+=vec3(.7,.29,.05)*exp(-length(amber)*.36)*b.y;
      color=mix(color,vec3(.035,.06,.12),smoothstep(10.,32.,length(cameraPosition-pos)));
      gl_FragColor=vec4(color,1.);
      #include <colorspace_fragment>
    }`}));V.rotation.x=-Math.PI*.5,e.add(V);let S=0;return(l,R,y)=>{const D=(y-S+13)%13;S=y;for(let B=0;B<C.length;B+=6)C[B+1]=(C[B+1]+13-D*9%13)%13,C[B+4]=C[B+1]-.175;A.attributes.position.needsUpdate=!0,T[0].material.opacity=2.9+1.65*Math.sin(y*8),T[1].material.opacity=2.9-1.65*Math.sin(y*8),V.material.uniforms.t.value=y,N.copy(R),N.position.y*=-1,N.rotation.x*=-1,N.rotation.z*=-1,V.visible=!1,O.visible=!1,l.setRenderTarget(P),l.render(e,N),l.setRenderTarget(null),V.visible=!0,O.visible=!0}}async function Nu(){const e=new Rs,n=1.99/1180;async function t(v,E,x){const f=await e.loadAsync(v);f.colorSpace=Ui;const o=1254*n,T=new nn(o,o);return T.translate((627-E-308)*n,(x-627)*n,0),{map:f,geo:T}}const[i,r,a,s]=await Promise.all([t(Eu,266,1232),t(Mu,224,1239),t(xu,308,1202),t(Tu,326,1195)]),c=wt(128,128,v=>{const E=v.createRadialGradient(64,64,6,64,64,64);E.addColorStop(0,"#000008ef"),E.addColorStop(1,"#00000000"),v.fillStyle=E,v.fillRect(0,0,128,128)}),p=i.geo.clone(),u=[0,0,935,0,935,700,1254,700,1254,1254,0,1254,0,700],m=[],_=[];for(let v=0;v<u.length;v+=2)m.push((u[v]-574)*n,(1232-u[v+1])*n,0),_.push(u[v]/1254,1-u[v+1]/1254);p.setAttribute("position",new qn(m,3)),p.setAttribute("uv",new qn(_,2)),p.setIndex([0,6,2,0,2,1,6,5,4,6,4,3,6,3,2]);function g(v){const E=new Gt({map:i.map,transparent:!0,alphaTest:.3,side:Ct,forceSinglePass:!0}),x=Ba(E.clone()),f=new ct(i.geo,E),o=new ct(new nn(2.42,1.3),new Gt({map:c,transparent:!0,depthWrite:!1}));return o.rotation.x=-Math.PI*.5,o.renderOrder=-2,v.add(f,o),(T,C,A)=>{if(f.visible=o.visible=!!T,!T)return;const O=T.phase==="wind"?r:T.phase==="contact"?a:T.phase==="follow"?s:i,P=T.phase==="approach"?Math.sin(T.walk):0,N=Pt(T.flinch/.2,0,1),V=T.phase==="down"?Pt((.82-T.timer)*1.53,0,1):0;f.geometry=T.phase==="down"?p:O.geo,f.material=T.role===1?x:E,f.material.map=O.map,f.material.color.setRGB(1+.36*N-.48*V,1-.58*N-.67*V,1-.62*N-.64*V),f.position.set(T.x,.018+.048*P*P+Math.sin(V*Math.PI)*.79,T.z),f.rotation.set(-V*1.565,T.phase==="down"?-T.angle:Math.atan2(C.x-T.x,C.z-T.z),.109*N+.035*P+.184*Math.sin(V*Math.PI),"YXZ"),f.scale.y=1+.007*Math.sin(A*5),o.position.set(T.x,.014,T.z)}}return{actor:g,knocked:p,map:i.map}}async function Ou(e){const n=new pu({canvas:e,antialias:!1,alpha:!1}),t=new ba,i=new Jt(64,16/9,.06,88);function r(){i.aspect=innerWidth/innerHeight,i.updateProjectionMatrix(),n.setSize(innerWidth,innerHeight,!1)}r(),window.addEventListener("resize",r);const{actor:a,knocked:s,map:c}=await Nu(),p=[a(t)],u=Lu(t),m=yu(t,s,c),_=Iu(t),g=Du();return(v,E)=>{const x=v.player,f=v.damage*.12+Math.max(0,v.freeze)*.23,o=Math.sin(v.slip/.32*Math.PI);for(i.position.set(x.x,1.49+Math.sin(x.walk*2)*.018-.283*o,x.z),i.rotation.set(x.pitch+f,-x.yaw,-f*.4-v.side*.135*o,"YXZ");p.length<v.enemies.length;)p.push(a(t));for(const[T,C]of p.entries())C(v.enemies[T],x,E);u(v),m(v),_(n,i,E),n.render(t,i),g(n,i,v,E)}}function dt(e){const n=document.querySelector(e);if(!n)throw Error(e);return n}const Vi=dt("canvas"),ni=dt("#menu"),zt=dt("button"),ii=dt("#hud"),Ga=dt("h1"),ki=dt("h2"),Fu=dt("#health strong"),Bu=dt("#health"),Gu=dt("#score"),Hu=dt("aside"),Vu=dt("#hurt"),xn=bs(),ku=dt("#record"),zu=dt("#wave strong"),Wu=dt("#between"),Xu=dt("#gear"),Gn=dt("#warning");let ri=!1;function zi(){const{waves:e,score:n}=xn.value;ku.textContent=xn.exists?`${ri?"НОВЫЙ ":""}РЕКОРД   •   ВОЛН ${e}   /   ОЧКОВ ${n}${xn.saved?"":"   •   ДО ПЕРЕЗАГРУЗКИ"}`:"БЕСКОНЕЧНЫЕ ВОЛНЫ    /    P — ПАУЗА"}zi();let zn=0,Ce=new Na;Ce.player.yaw=-.42;Ce.player.z=2.77;Ce.player.pitch=-.19;let it="start",cn,Li;const Ot=new Set;let Tn=!1;function Wi(){it==="play"&&(it="pause",ni.hidden=!1,ii.hidden=!0,Ot.clear(),Ce.block(!1),zi(),Ga.textContent="ПАУЗА",ki.textContent="Бой приостановлен",zt.textContent="ПРОДОЛЖИТЬ",document.pointerLockElement&&document.exitPointerLock(),cn?.suspend())}function Ha(){if(!(it==="play"||zt.disabled)){it!=="pause"&&(Ce=new Na,zn=0,ri=!1),it="play",ni.hidden=!0,ii.hidden=!1,Ot.clear();try{cn||(cn=new AudioContext,Li=gu(cn)),cn.resume()}catch{Li=void 0}Va()}}function Va(){document.pointerLockElement||Vi.requestPointerLock?.()?.catch(()=>{Tn=!1})}zt.onclick=Ha;document.addEventListener("pointerlockchange",()=>{const e=Tn;Tn=!!document.pointerLockElement,e&&!Tn&&Wi()});window.addEventListener("blur",Wi);window.addEventListener("keydown",e=>{if(!e.repeat){if(e.code==="Escape"||e.code==="KeyP"){Wi();return}if(it!=="play"){(e.code==="Enter"||it==="end"&&e.code==="KeyR")&&(e.preventDefault(),Ha());return}Ot.add(e.code),(e.code==="ShiftLeft"||e.code==="ShiftRight")&&Ce.block(!0),e.code==="Space"&&(e.preventDefault(),Ce.dodge(Ot.has("KeyA")?-1:1)),e.code==="KeyE"&&Ce.pickup(),(e.code==="KeyQ"||e.code==="KeyF")&&Ce.discard(e.code==="KeyF")}});window.addEventListener("keyup",e=>{Ot.delete(e.code),e.code.startsWith("Shift")&&!Ot.has("ShiftLeft")&&!Ot.has("ShiftRight")&&Ce.block(!1)});window.addEventListener("contextmenu",e=>e.preventDefault());window.addEventListener("mousedown",e=>{it==="play"&&(e.button===0||e.button===2)&&(Tn||Va(),Ce.punch(e.button===0?-1:1))});window.addEventListener("mousemove",e=>{it==="play"&&(Ce.player.yaw+=e.movementX*.00235,Ce.player.pitch=Pt(Ce.player.pitch-e.movementY*.00195,-1.13,.77))});function Yu(){it="end",ii.hidden=!0,ni.hidden=!1,Ga.textContent="НОКАУТ",ki.textContent=`Пройдено волн   ${Ce.cleared}     /     Очки   ${Ce.score}`,xn.update(Ce.cleared,Ce.score)&&(ri=!0),zi(),zt.textContent="ЕЩЁ РАЗ  [R]",document.pointerLockElement&&document.exitPointerLock()}const on=e=>Number(Ot.has(e));function qu(){const e=Ce.player;e.yaw+=(on("ArrowRight")-on("ArrowLeft"))*2.35*Kn,Ce.tick(Kn,on("KeyD")-on("KeyA"),on("KeyW")-on("KeyS"));for(const n of Ce.events){const t=(n.x-e.x)*Math.cos(e.yaw)+(n.z-e.z)*Math.sin(e.yaw);n.cue==="win"&&xn.update(Ce.cleared,Ce.score)&&(ri=!0),Li?.(n.cue,t*.46)}Ce.events.length=0,Ce.state!=="play"&&Yu()}function Ku(){Fu.textContent=String(Ce.player.hp),Bu.style.setProperty("--hp",`${Ce.player.hp}%`),Vu.style.opacity=String(Ce.damage*1.52),Gu.textContent=String(Ce.score).padStart(6,"0"),zu.textContent=String(Ce.wave).padStart(2,"0"),Wu.textContent=Ce.nextWave?`ВОЛНА ${Ce.wave} ПРОЙДЕНА`:"",Xu.textContent=[Ce.right==="bat"?"БИТА   /   Q":Ce.right==="axe"?"ТОПОР   /   Q":"",Ce.shield?"ЩИТ   /   F":""].filter(Boolean).join(`
`);const e=Ce.enemies.filter(r=>r.phase==="wind").sort((r,a)=>r.timer-a.timer)[0];if(e){const r=Ce.player,a=Math.atan2(e.x-r.x,r.z-e.z)-r.yaw;Gn.textContent=" ",Gn.style.transform=`translate(-50%,-50%) rotate(${a}rad) translateY(-${7+e.timer*8}vh)`,Gn.style.background=e.timer<=.19?"#ff3321":"#ffc163"}else Gn.textContent="";const n=Ce.nearest(),t={bat:"биту",lid:"щит",axe:"топор"};let i="";Ce.wave===1&&!Ce.nextWave&&(i=e?"На красном   •   SHIFT или ПРОБЕЛ":"Двойка   •   ЛКМ  →  ПКМ"),Ce.guard&&(i=Ce.shield?"ЩИТ":"БЛОК"),n&&!e&&(i=`E   •   Взять ${t[n.item]}`),Ce.until>Ce.time&&(i=Ce.feedback),Hu.textContent=i}async function $u(){const e=await Ou(Vi);let n=performance.now(),t=0,i=!1;function r(a){const s=Pt((a-n)/1e3,0,.2);if(n=a,it==="play"){for(zn+=s;zn>=Kn&&it==="play";)qu(),zn-=Kn;Ku()}it==="start"&&(t+=s),(it==="play"||it==="start"||it==="end"&&i)&&e(Ce,it==="start"?t:Ce.time),i=it==="play",requestAnimationFrame(r)}it!=="error"&&(r(n),zt.disabled=!1,zt.textContent="НАЧАТЬ БОЙ")}function ka(){it="error",Ot.clear(),cn?.suspend(),document.pointerLockElement&&document.exitPointerLock(),ki.textContent="Нужны WebGL 2 и загруженные кадры бойца",zt.disabled=!0,zt.textContent="АРЕНА НЕДОСТУПНА",ni.hidden=!1,ii.hidden=!0}Vi.addEventListener("webglcontextlost",ka);$u().catch(e=>{console.error(e),ka()});
