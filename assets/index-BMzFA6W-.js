import{c as Gs,N as cn,S as en,C as Oe,R as Hs,V as Tt,w as or,M as Yt,F as Aa,W as jr,a as An,b as rt,L as sn,H as wi,U as bn,D as Nt,B as wt,d as Bn,e as re,f as Ct,p as ks,E as Vs,g as st,P as ln,A as zs,h as Bi,i as Qt,j as Ti,k as wr,l as ni,m as ii,n as Cr,o as Ws,q as an,r as Ri,s as Xs,t as Ks,u as Wn,O as qs,v as Ys,x as js,y as $s,z as Zs,G as Qs,I as Js,J as ec,K as tc,Q as nc,T as ic,X as rc,Y as oc,Z as ac,_ as sc,$ as yr,a0 as ba,a1 as un,a2 as vi,a3 as qt,a4 as Yn,a5 as wa,a6 as xn,a7 as cc,a8 as lc,a9 as fc,aa as uc,ab as Ca,ac as dc,ad as pc,ae as hc,af as mc,ag as Ve,ah as _c,ai as gc,aj as vc,ak as Ht,al as kn,am as fn,an as ut,ao as ya,ap as Tn,aq as Zt,ar as Ai,as as La,at as Pa,au as Ua,av as tn,aw as Sc,ax as Ec,ay as Mc,az as xc,aA as Da,aB as Mn,aC as Tc,aD as Rc,aE as Ac,aF as Ia,aG as bc,aH as Na,aI as Oa,aJ as Gi,aK as Hi,aL as ki,aM as Vi,aN as Qe,aO as $r,aP as Zr,aQ as Qr,aR as Jr,aS as eo,aT as to,aU as no,aV as io,aW as ro,aX as oo,aY as ao,aZ as so,a_ as co,a$ as lo,b0 as fo,b1 as uo,b2 as po,b3 as ho,b4 as mo,b5 as _o,b6 as go,b7 as vo,b8 as So,b9 as Eo,ba as Mo,bb as xo,bc as To,bd as Ro,be as ar,bf as sr,bg as cr,bh as lr,bi as fr,bj as ur,bk as dr,bl as wc,bm as Ao,bn as Cc,bo as Si,bp as yc,bq as bo,br as wo,bs as wn,bt as pr,bu as hr,bv as Lc,bw as Fa,bx as Ba,by as Ci,bz as Pc,bA as Uc,bB as Ga,bC as dn,bD as Co,bE as Ha,bF as yo,bG as ka,bH as ri,bI as Gn,bJ as Va,bK as bt,bL as Dc,bM as za,bN as Ic,bO as Lo,bP as Mt,bQ as Nc,bR as Oc,bS as Fc,bT as Bc,bU as Gc,bV as Hc,bW as kc,bX as Vc,bY as zc,bZ as Wc,b_ as Xc,b$ as mr,c0 as Kc,c1 as qc,c2 as Yc,c3 as jc,c4 as $c,c5 as Zc,c6 as Qc,c7 as Jc,c8 as _r,c9 as Wa,ca as ht,cb as Xa,cc as nn,cd as kt,ce as el,cf as Zn,cg as tl,ch as on,ci as gr,cj as vr,ck as Nn,cl as Ot,cm as Po,cn as yi,co as Lr,cp as Ka,cq as Pr,cr as Ur,cs as qa,ct as nl,cu as Qn,cv as Ya,cw as jt,cx as il,cy as rl,cz as Hn,cA as ol,cB as Dr,cC as al,cD as sl,cE as cl,cF as zi,cG as ll,cH as ja,cI as fl,cJ as $a,cK as Za,cL as ul,cM as dl,cN as pl,cO as Qa,cP as hl,cQ as Sr,cR as ml,cS as Ja,cT as _l,cU as Uo,cV as Do,cW as Io,cX as gl,cY as vl,cZ as Sl,c_ as es,c$ as El,d0 as Ml}from"./three-DBqJcXVp.js";(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(r){if(r.ep)return;r.ep=!0;const o=t(r);fetch(r.href,o)}})();function ts(){let e=null,n=!1,t=null,i=null;function r(o,a){t(o,a),i=e.requestAnimationFrame(r)}return{start:function(){n!==!0&&t!==null&&(i=e.requestAnimationFrame(r),n=!0)},stop:function(){e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(o){t=o},setContext:function(o){e=o}}}function xl(e){const n=new WeakMap;function t(s,c){const l=s.array,d=s.usage,u=l.byteLength,p=e.createBuffer();e.bindBuffer(c,p),e.bufferData(c,l,d),s.onUploadCallback();let _;if(l instanceof Float32Array)_=e.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)_=e.HALF_FLOAT;else if(l instanceof Uint16Array)s.isFloat16BufferAttribute?_=e.HALF_FLOAT:_=e.UNSIGNED_SHORT;else if(l instanceof Int16Array)_=e.SHORT;else if(l instanceof Uint32Array)_=e.UNSIGNED_INT;else if(l instanceof Int32Array)_=e.INT;else if(l instanceof Int8Array)_=e.BYTE;else if(l instanceof Uint8Array)_=e.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)_=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:_,bytesPerElement:l.BYTES_PER_ELEMENT,version:s.version,size:u}}function i(s,c,l){const d=c.array,u=c.updateRanges;if(e.bindBuffer(l,s),u.length===0)e.bufferSubData(l,0,d);else{u.sort((_,g)=>_.start-g.start);let p=0;for(let _=1;_<u.length;_++){const g=u[p],m=u[_];m.start<=g.start+g.count+1?g.count=Math.max(g.count,m.start+m.count-g.start):(++p,u[p]=m)}u.length=p+1;for(let _=0,g=u.length;_<g;_++){const m=u[_];e.bufferSubData(l,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(s){return s.isInterleavedBufferAttribute&&(s=s.data),n.get(s)}function o(s){s.isInterleavedBufferAttribute&&(s=s.data);const c=n.get(s);c&&(e.deleteBuffer(c.buffer),n.delete(s))}function a(s,c){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){const d=n.get(s);(!d||d.version<s.version)&&n.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}const l=n.get(s);if(l===void 0)n.set(s,t(s,c));else if(l.version<s.version){if(l.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,s,c),l.version=s.version}}return{get:r,remove:o,update:a}}var Tl=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rl=`#ifdef USE_ALPHAHASH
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
#endif`,Al=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bl=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wl=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cl=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yl=`#ifdef USE_AOMAP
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
#endif`,Ll=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pl=`#ifdef USE_BATCHING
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
#endif`,Ul=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dl=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Il=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nl=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ol=`#ifdef USE_IRIDESCENCE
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
#endif`,Fl=`#ifdef USE_BUMPMAP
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
#endif`,Bl=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kl=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vl=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zl=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wl=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Xl=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Kl=`#define PI 3.141592653589793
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
} // validated`,ql=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Yl=`vec3 transformedNormal = objectNormal;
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
#endif`,jl=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$l=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zl=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ql=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jl="gl_FragColor = linearToOutputTexel( gl_FragColor );",ef=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tf=`#ifdef USE_ENVMAP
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
#endif`,nf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,rf=`#ifdef USE_ENVMAP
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
#endif`,of=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,af=`#ifdef USE_ENVMAP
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
#endif`,sf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ff=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,uf=`#ifdef USE_GRADIENTMAP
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
}`,df=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mf=`uniform bool receiveShadow;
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
#endif`,_f=`#ifdef USE_ENVMAP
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
#endif`,gf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mf=`PhysicalMaterial material;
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
#endif`,xf=`struct PhysicalMaterial {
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
}`,Tf=`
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
#endif`,Rf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Af=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Uf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Df=`#if defined( USE_POINTS_UV )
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
#endif`,If=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Of=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ff=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gf=`#ifdef USE_MORPHTARGETS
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
#endif`,Hf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Kf=`#ifdef USE_NORMALMAP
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
#endif`,qf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$f=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,eu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,iu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ru=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ou=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,au=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,su=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cu=`float getShadowMask() {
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
}`,lu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fu=`#ifdef USE_SKINNING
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
#endif`,uu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,du=`#ifdef USE_SKINNING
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
#endif`,pu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_u=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gu=`#ifdef USE_TRANSMISSION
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
#endif`,vu=`#ifdef USE_TRANSMISSION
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
#endif`,Su=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Eu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Tu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ru=`uniform sampler2D t2D;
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
}`,Au=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bu=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yu=`#include <common>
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
}`,Lu=`#if DEPTH_PACKING == 3200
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
}`,Pu=`#define DISTANCE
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
}`,Uu=`#define DISTANCE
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
}`,Du=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Iu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nu=`uniform float scale;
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
}`,Ou=`uniform vec3 diffuse;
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
}`,Fu=`#include <common>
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
}`,Bu=`uniform vec3 diffuse;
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
}`,Gu=`#define LAMBERT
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
}`,Hu=`#define LAMBERT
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
}`,ku=`#define MATCAP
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
}`,Vu=`#define MATCAP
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
}`,zu=`#define NORMAL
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
}`,Wu=`#define NORMAL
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
}`,Xu=`#define PHONG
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
}`,Ku=`#define PHONG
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
}`,qu=`#define STANDARD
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
}`,Yu=`#define STANDARD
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
}`,ju=`#define TOON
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
}`,$u=`#define TOON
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
}`,Zu=`uniform float size;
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
}`,Qu=`uniform vec3 diffuse;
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
}`,Ju=`#include <common>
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
}`,ed=`uniform vec3 color;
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
}`,td=`uniform float rotation;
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
}`,nd=`uniform vec3 diffuse;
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
}`,Ne={alphahash_fragment:Tl,alphahash_pars_fragment:Rl,alphamap_fragment:Al,alphamap_pars_fragment:bl,alphatest_fragment:wl,alphatest_pars_fragment:Cl,aomap_fragment:yl,aomap_pars_fragment:Ll,batching_pars_vertex:Pl,batching_vertex:Ul,begin_vertex:Dl,beginnormal_vertex:Il,bsdfs:Nl,iridescence_fragment:Ol,bumpmap_pars_fragment:Fl,clipping_planes_fragment:Bl,clipping_planes_pars_fragment:Gl,clipping_planes_pars_vertex:Hl,clipping_planes_vertex:kl,color_fragment:Vl,color_pars_fragment:zl,color_pars_vertex:Wl,color_vertex:Xl,common:Kl,cube_uv_reflection_fragment:ql,defaultnormal_vertex:Yl,displacementmap_pars_vertex:jl,displacementmap_vertex:$l,emissivemap_fragment:Zl,emissivemap_pars_fragment:Ql,colorspace_fragment:Jl,colorspace_pars_fragment:ef,envmap_fragment:tf,envmap_common_pars_fragment:nf,envmap_pars_fragment:rf,envmap_pars_vertex:of,envmap_physical_pars_fragment:_f,envmap_vertex:af,fog_vertex:sf,fog_pars_vertex:cf,fog_fragment:lf,fog_pars_fragment:ff,gradientmap_pars_fragment:uf,lightmap_pars_fragment:df,lights_lambert_fragment:pf,lights_lambert_pars_fragment:hf,lights_pars_begin:mf,lights_toon_fragment:gf,lights_toon_pars_fragment:vf,lights_phong_fragment:Sf,lights_phong_pars_fragment:Ef,lights_physical_fragment:Mf,lights_physical_pars_fragment:xf,lights_fragment_begin:Tf,lights_fragment_maps:Rf,lights_fragment_end:Af,logdepthbuf_fragment:bf,logdepthbuf_pars_fragment:wf,logdepthbuf_pars_vertex:Cf,logdepthbuf_vertex:yf,map_fragment:Lf,map_pars_fragment:Pf,map_particle_fragment:Uf,map_particle_pars_fragment:Df,metalnessmap_fragment:If,metalnessmap_pars_fragment:Nf,morphinstance_vertex:Of,morphcolor_vertex:Ff,morphnormal_vertex:Bf,morphtarget_pars_vertex:Gf,morphtarget_vertex:Hf,normal_fragment_begin:kf,normal_fragment_maps:Vf,normal_pars_fragment:zf,normal_pars_vertex:Wf,normal_vertex:Xf,normalmap_pars_fragment:Kf,clearcoat_normal_fragment_begin:qf,clearcoat_normal_fragment_maps:Yf,clearcoat_pars_fragment:jf,iridescence_pars_fragment:$f,opaque_fragment:Zf,packing:Qf,premultiplied_alpha_fragment:Jf,project_vertex:eu,dithering_fragment:tu,dithering_pars_fragment:nu,roughnessmap_fragment:iu,roughnessmap_pars_fragment:ru,shadowmap_pars_fragment:ou,shadowmap_pars_vertex:au,shadowmap_vertex:su,shadowmask_pars_fragment:cu,skinbase_vertex:lu,skinning_pars_vertex:fu,skinning_vertex:uu,skinnormal_vertex:du,specularmap_fragment:pu,specularmap_pars_fragment:hu,tonemapping_fragment:mu,tonemapping_pars_fragment:_u,transmission_fragment:gu,transmission_pars_fragment:vu,uv_pars_fragment:Su,uv_pars_vertex:Eu,uv_vertex:Mu,worldpos_vertex:xu,background_vert:Tu,background_frag:Ru,backgroundCube_vert:Au,backgroundCube_frag:bu,cube_vert:wu,cube_frag:Cu,depth_vert:yu,depth_frag:Lu,distanceRGBA_vert:Pu,distanceRGBA_frag:Uu,equirect_vert:Du,equirect_frag:Iu,linedashed_vert:Nu,linedashed_frag:Ou,meshbasic_vert:Fu,meshbasic_frag:Bu,meshlambert_vert:Gu,meshlambert_frag:Hu,meshmatcap_vert:ku,meshmatcap_frag:Vu,meshnormal_vert:zu,meshnormal_frag:Wu,meshphong_vert:Xu,meshphong_frag:Ku,meshphysical_vert:qu,meshphysical_frag:Yu,meshtoon_vert:ju,meshtoon_frag:$u,points_vert:Zu,points_frag:Qu,shadow_vert:Ju,shadow_frag:ed,sprite_vert:td,sprite_frag:nd},oe={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},Xt={basic:{uniforms:Mt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:Ne.meshbasic_vert,fragmentShader:Ne.meshbasic_frag},lambert:{uniforms:Mt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Oe(0)}}]),vertexShader:Ne.meshlambert_vert,fragmentShader:Ne.meshlambert_frag},phong:{uniforms:Mt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30}}]),vertexShader:Ne.meshphong_vert,fragmentShader:Ne.meshphong_frag},standard:{uniforms:Mt([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag},toon:{uniforms:Mt([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new Oe(0)}}]),vertexShader:Ne.meshtoon_vert,fragmentShader:Ne.meshtoon_frag},matcap:{uniforms:Mt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:Ne.meshmatcap_vert,fragmentShader:Ne.meshmatcap_frag},points:{uniforms:Mt([oe.points,oe.fog]),vertexShader:Ne.points_vert,fragmentShader:Ne.points_frag},dashed:{uniforms:Mt([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ne.linedashed_vert,fragmentShader:Ne.linedashed_frag},depth:{uniforms:Mt([oe.common,oe.displacementmap]),vertexShader:Ne.depth_vert,fragmentShader:Ne.depth_frag},normal:{uniforms:Mt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:Ne.meshnormal_vert,fragmentShader:Ne.meshnormal_frag},sprite:{uniforms:Mt([oe.sprite,oe.fog]),vertexShader:Ne.sprite_vert,fragmentShader:Ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ne.background_vert,fragmentShader:Ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Ne.backgroundCube_vert,fragmentShader:Ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ne.cube_vert,fragmentShader:Ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ne.equirect_vert,fragmentShader:Ne.equirect_frag},distanceRGBA:{uniforms:Mt([oe.common,oe.displacementmap,{referencePosition:{value:new re},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ne.distanceRGBA_vert,fragmentShader:Ne.distanceRGBA_frag},shadow:{uniforms:Mt([oe.lights,oe.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:Ne.shadow_vert,fragmentShader:Ne.shadow_frag}};Xt.physical={uniforms:Mt([Xt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag};const li={r:0,b:0,g:0},_n=new Ha,id=new Yt;function rd(e,n,t,i,r,o,a){const s=new Oe(0);let c=o===!0?0:1,l,d,u=null,p=0,_=null;function g(S){let x=S.isScene===!0?S.background:null;return x&&x.isTexture&&(x=(S.backgroundBlurriness>0?t:n).get(x)),x}function m(S){let x=!1;const w=g(S);w===null?f(s,c):w&&w.isColor&&(f(w,1),x=!0);const A=e.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(e.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(S,x){const w=g(x);w&&(w.isCubeTexture||w.mapping===Ci)?(d===void 0&&(d=new ut(new dn(1,1,1),new Ht({name:"BackgroundCubeMaterial",uniforms:Co(Xt.backgroundCube.uniforms),vertexShader:Xt.backgroundCube.vertexShader,fragmentShader:Xt.backgroundCube.fragmentShader,side:wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(A,C,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(d)),_n.copy(x.backgroundRotation),_n.x*=-1,_n.y*=-1,_n.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(_n.y*=-1,_n.z*=-1),d.material.uniforms.envMap.value=w,d.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(id.makeRotationFromEuler(_n)),d.material.toneMapped=rt.getTransfer(w.colorSpace)!==Qe,(u!==w||p!==w.version||_!==e.toneMapping)&&(d.material.needsUpdate=!0,u=w,p=w.version,_=e.toneMapping),d.layers.enableAll(),S.unshift(d,d.geometry,d.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new ut(new tn(2,2),new Ht({name:"BackgroundMaterial",uniforms:Co(Xt.background.uniforms),vertexShader:Xt.background.vertexShader,fragmentShader:Xt.background.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=rt.getTransfer(w.colorSpace)!==Qe,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||p!==w.version||_!==e.toneMapping)&&(l.material.needsUpdate=!0,u=w,p=w.version,_=e.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function f(S,x){S.getRGB(li,Ga(e)),i.buffers.color.setClear(li.r,li.g,li.b,x,a)}function M(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(S,x=1){s.set(S),c=x,f(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,f(s,c)},render:m,addToRenderList:h,dispose:M}}function od(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},r=p(null);let o=r,a=!1;function s(R,L,O,G,W){let K=!1;const V=u(G,O,L);o!==V&&(o=V,l(o.object)),K=_(R,G,O,W),K&&g(R,G,O,W),W!==null&&n.update(W,e.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,x(R,L,O,G),W!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(W).buffer))}function c(){return e.createVertexArray()}function l(R){return e.bindVertexArray(R)}function d(R){return e.deleteVertexArray(R)}function u(R,L,O){const G=O.wireframe===!0;let W=i[R.id];W===void 0&&(W={},i[R.id]=W);let K=W[L.id];K===void 0&&(K={},W[L.id]=K);let V=K[G];return V===void 0&&(V=p(c()),K[G]=V),V}function p(R){const L=[],O=[],G=[];for(let W=0;W<t;W++)L[W]=0,O[W]=0,G[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:O,attributeDivisors:G,object:R,attributes:{},index:null}}function _(R,L,O,G){const W=o.attributes,K=L.attributes;let V=0;const J=O.getAttributes();for(const H in J)if(J[H].location>=0){const le=W[H];let Te=K[H];if(Te===void 0&&(H==="instanceMatrix"&&R.instanceMatrix&&(Te=R.instanceMatrix),H==="instanceColor"&&R.instanceColor&&(Te=R.instanceColor)),le===void 0||le.attribute!==Te||Te&&le.data!==Te.data)return!0;V++}return o.attributesNum!==V||o.index!==G}function g(R,L,O,G){const W={},K=L.attributes;let V=0;const J=O.getAttributes();for(const H in J)if(J[H].location>=0){let le=K[H];le===void 0&&(H==="instanceMatrix"&&R.instanceMatrix&&(le=R.instanceMatrix),H==="instanceColor"&&R.instanceColor&&(le=R.instanceColor));const Te={};Te.attribute=le,le&&le.data&&(Te.data=le.data),W[H]=Te,V++}o.attributes=W,o.attributesNum=V,o.index=G}function m(){const R=o.newAttributes;for(let L=0,O=R.length;L<O;L++)R[L]=0}function h(R){f(R,0)}function f(R,L){const O=o.newAttributes,G=o.enabledAttributes,W=o.attributeDivisors;O[R]=1,G[R]===0&&(e.enableVertexAttribArray(R),G[R]=1),W[R]!==L&&(e.vertexAttribDivisor(R,L),W[R]=L)}function M(){const R=o.newAttributes,L=o.enabledAttributes;for(let O=0,G=L.length;O<G;O++)L[O]!==R[O]&&(e.disableVertexAttribArray(O),L[O]=0)}function S(R,L,O,G,W,K,V){V===!0?e.vertexAttribIPointer(R,L,O,W,K):e.vertexAttribPointer(R,L,O,G,W,K)}function x(R,L,O,G){m();const W=G.attributes,K=O.getAttributes(),V=L.defaultAttributeValues;for(const J in K){const H=K[J];if(H.location>=0){let $=W[J];if($===void 0&&(J==="instanceMatrix"&&R.instanceMatrix&&($=R.instanceMatrix),J==="instanceColor"&&R.instanceColor&&($=R.instanceColor)),$!==void 0){const le=$.normalized,Te=$.itemSize,Fe=n.get($);if(Fe===void 0)continue;const ze=Fe.buffer,Ye=Fe.type,Ke=Fe.bytesPerElement,X=Ye===e.INT||Ye===e.UNSIGNED_INT||$.gpuType===Da;if($.isInterleavedBufferAttribute){const j=$.data,de=j.stride,Le=$.offset;if(j.isInstancedInterleavedBuffer){for(let Me=0;Me<H.locationSize;Me++)f(H.location+Me,j.meshPerAttribute);R.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Me=0;Me<H.locationSize;Me++)h(H.location+Me);e.bindBuffer(e.ARRAY_BUFFER,ze);for(let Me=0;Me<H.locationSize;Me++)S(H.location+Me,Te/H.locationSize,Ye,le,de*Ke,(Le+Te/H.locationSize*Me)*Ke,X)}else{if($.isInstancedBufferAttribute){for(let j=0;j<H.locationSize;j++)f(H.location+j,$.meshPerAttribute);R.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let j=0;j<H.locationSize;j++)h(H.location+j);e.bindBuffer(e.ARRAY_BUFFER,ze);for(let j=0;j<H.locationSize;j++)S(H.location+j,Te/H.locationSize,Ye,le,Te*Ke,Te/H.locationSize*j*Ke,X)}}else if(V!==void 0){const le=V[J];if(le!==void 0)switch(le.length){case 2:e.vertexAttrib2fv(H.location,le);break;case 3:e.vertexAttrib3fv(H.location,le);break;case 4:e.vertexAttrib4fv(H.location,le);break;default:e.vertexAttrib1fv(H.location,le)}}}}M()}function w(){U();for(const R in i){const L=i[R];for(const O in L){const G=L[O];for(const W in G)d(G[W].object),delete G[W];delete L[O]}delete i[R]}}function A(R){if(i[R.id]===void 0)return;const L=i[R.id];for(const O in L){const G=L[O];for(const W in G)d(G[W].object),delete G[W];delete L[O]}delete i[R.id]}function C(R){for(const L in i){const O=i[L];if(O[R.id]===void 0)continue;const G=O[R.id];for(const W in G)d(G[W].object),delete G[W];delete O[R.id]}}function U(){T(),a=!0,o!==r&&(o=r,l(o.object))}function T(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:s,reset:U,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:m,enableAttribute:h,disableUnusedAttributes:M}}function ad(e,n,t){let i;function r(l){i=l}function o(l,d){e.drawArrays(i,l,d),t.update(d,i,1)}function a(l,d,u){u!==0&&(e.drawArraysInstanced(i,l,d,u),t.update(d,i,u))}function s(l,d,u){if(u===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,d,0,u);let _=0;for(let g=0;g<u;g++)_+=d[g];t.update(_,i,1)}function c(l,d,u,p){if(u===0)return;const _=n.get("WEBGL_multi_draw");if(_===null)for(let g=0;g<l.length;g++)a(l[g],d[g],p[g]);else{_.multiDrawArraysInstancedWEBGL(i,l,0,d,0,p,0,u);let g=0;for(let m=0;m<u;m++)g+=d[m]*p[m];t.update(g,i,1)}}this.setMode=r,this.render=o,this.renderInstances=a,this.renderMultiDraw=s,this.renderMultiDrawInstances=c}function sd(e,n,t,i){let r;function o(){if(r!==void 0)return r;if(n.has("EXT_texture_filter_anisotropic")===!0){const C=n.get("EXT_texture_filter_anisotropic");r=e.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(C){return!(C!==Qt&&i.convert(C)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(C){const U=C===wi&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(C!==bn&&i.convert(C)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Mn&&!U)}function c(C){if(C==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const u=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),_=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_TEXTURE_SIZE),h=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),M=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),S=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,A=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:_,maxVertexTextures:g,maxTextureSize:m,maxCubemapSize:h,maxAttributes:f,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:x,vertexTextures:w,maxSamples:A}}function cd(e){const n=this;let t=null,i=0,r=!1,o=!1;const a=new mc,s=new Ve,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){const _=u.length!==0||p||i!==0||r;return r=p,i=u.length,_},this.beginShadows=function(){o=!0,d(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,p){t=d(u,p,0)},this.setState=function(u,p,_){const g=u.clippingPlanes,m=u.clipIntersection,h=u.clipShadows,f=e.get(u);if(!r||g===null||g.length===0||o&&!h)o?d(null):l();else{const M=o?0:i,S=M*4;let x=f.clippingState||null;c.value=x,x=d(g,p,S,_);for(let w=0;w!==S;++w)x[w]=t[w];f.clippingState=x,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function d(u,p,_,g){const m=u!==null?u.length:0;let h=null;if(m!==0){if(h=c.value,g!==!0||h===null){const f=_+m*4,M=p.matrixWorldInverse;s.getNormalMatrix(M),(h===null||h.length<f)&&(h=new Float32Array(f));for(let S=0,x=_;S!==m;++S,x+=4)a.copy(u[S]).applyMatrix4(M,s),a.normal.toArray(h,x),h[x+3]=a.constant}c.value=h,c.needsUpdate=!0}return n.numPlanes=m,n.numIntersection=0,h}}function ld(e){let n=new WeakMap;function t(a,s){return s===pr?a.mapping=ri:s===hr&&(a.mapping=Gn),a}function i(a){if(a&&a.isTexture){const s=a.mapping;if(s===pr||s===hr)if(n.has(a)){const c=n.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Lc(c.height);return l.fromEquirectangularTexture(e,a),n.set(a,l),a.addEventListener("dispose",r),t(l.texture,a.mapping)}else return null}}return a}function r(a){const s=a.target;s.removeEventListener("dispose",r);const c=n.get(s);c!==void 0&&(n.delete(s),c.dispose())}function o(){n=new WeakMap}return{get:i,dispose:o}}const Dn=4,No=[.125,.215,.35,.446,.526,.582],En=20,Wi=new Va,Oo=new Oe;let Xi=null,Ki=0,qi=0,Yi=!1;const Sn=(1+Math.sqrt(5))/2,Pn=1/Sn,Fo=[new re(-Sn,Pn,0),new re(Sn,Pn,0),new re(-Pn,0,Sn),new re(Pn,0,Sn),new re(0,Sn,-Pn),new re(0,Sn,Pn),new re(-1,1,-1),new re(1,1,-1),new re(-1,1,1),new re(1,1,1)],fd=new re;class Bo{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,t=0,i=.1,r=100,o={}){const{size:a=256,position:s=fd}=o;Xi=this._renderer.getRenderTarget(),Ki=this._renderer.getActiveCubeFace(),qi=this._renderer.getActiveMipmapLevel(),Yi=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(n,i,r,c,s),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ko(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ho(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(Xi,Ki,qi),this._renderer.xr.enabled=Yi,n.scissorTest=!1,fi(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===ri||n.mapping===Gn?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),Xi=this._renderer.getRenderTarget(),Ki=this._renderer.getActiveCubeFace(),qi=this._renderer.getActiveMipmapLevel(),Yi=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(n,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:qt,minFilter:qt,generateMipmaps:!1,type:wi,format:Qt,colorSpace:Ct,depthBuffer:!1},r=Go(n,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Go(n,t,i);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ud(o)),this._blurMaterial=dd(o,n,t)}return r}_compileMaterial(n){const t=new ut(this._lodPlanes[0],n);this._renderer.compile(t,Wi)}_sceneToCubeUV(n,t,i,r,o){const c=new ln(90,1,t,i),l=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,_=u.toneMapping;u.getClearColor(Oo),u.toneMapping=cn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));const m=new bt({name:"PMREM.Background",side:wt,depthWrite:!1,depthTest:!1}),h=new ut(new dn,m);let f=!1;const M=n.background;M?M.isColor&&(m.color.copy(M),n.background=null,f=!0):(m.color.copy(Oo),f=!0);for(let S=0;S<6;S++){const x=S%3;x===0?(c.up.set(0,l[S],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x+d[S],o.y,o.z)):x===1?(c.up.set(0,0,l[S]),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y+d[S],o.z)):(c.up.set(0,l[S],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y,o.z+d[S]));const w=this._cubeSize;fi(r,x*w,S>2?w:0,w,w),u.setRenderTarget(r),f&&u.render(h,c),u.render(n,c)}h.geometry.dispose(),h.material.dispose(),u.toneMapping=_,u.autoClear=p,n.background=M}_textureToCubeUV(n,t){const i=this._renderer,r=n.mapping===ri||n.mapping===Gn;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ko()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ho());const o=r?this._cubemapMaterial:this._equirectMaterial,a=new ut(this._lodPlanes[0],o),s=o.uniforms;s.envMap.value=n;const c=this._cubeSize;fi(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,Wi)}_applyPMREM(n){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let o=1;o<r;o++){const a=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),s=Fo[(r-o-1)%Fo.length];this._blur(n,o-1,o,a,s)}t.autoClear=i}_blur(n,t,i,r,o){const a=this._pingPongRenderTarget;this._halfBlur(n,a,t,i,r,"latitudinal",o),this._halfBlur(a,n,i,i,r,"longitudinal",o)}_halfBlur(n,t,i,r,o,a,s){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,u=new ut(this._lodPlanes[r],l),p=l.uniforms,_=this._sizeLods[i]-1,g=isFinite(o)?Math.PI/(2*_):2*Math.PI/(2*En-1),m=o/g,h=isFinite(o)?1+Math.floor(d*m):En;h>En&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${h} samples when the maximum is set to ${En}`);const f=[];let M=0;for(let C=0;C<En;++C){const U=C/m,T=Math.exp(-U*U/2);f.push(T),C===0?M+=T:C<h&&(M+=2*T)}for(let C=0;C<f.length;C++)f[C]=f[C]/M;p.envMap.value=n.texture,p.samples.value=h,p.weights.value=f,p.latitudinal.value=a==="latitudinal",s&&(p.poleAxis.value=s);const{_lodMax:S}=this;p.dTheta.value=g,p.mipInt.value=S-i;const x=this._sizeLods[r],w=3*x*(r>S-Dn?r-S+Dn:0),A=4*(this._cubeSize-x);fi(t,w,A,3*x,2*x),c.setRenderTarget(t),c.render(u,Wi)}}function ud(e){const n=[],t=[],i=[];let r=e;const o=e-Dn+1+No.length;for(let a=0;a<o;a++){const s=Math.pow(2,r);t.push(s);let c=1/s;a>e-Dn?c=No[a-e+Dn-1]:a===0&&(c=0),i.push(c);const l=1/(s-2),d=-l,u=1+l,p=[d,d,u,d,u,u,d,d,u,u,d,u],_=6,g=6,m=3,h=2,f=1,M=new Float32Array(m*g*_),S=new Float32Array(h*g*_),x=new Float32Array(f*g*_);for(let A=0;A<_;A++){const C=A%3*2/3-1,U=A>2?0:-1,T=[C,U,0,C+2/3,U,0,C+2/3,U+1,0,C,U,0,C+2/3,U+1,0,C,U+1,0];M.set(T,m*g*A),S.set(p,h*g*A);const R=[A,A,A,A,A,A];x.set(R,f*g*A)}const w=new kn;w.setAttribute("position",new fn(M,m)),w.setAttribute("uv",new fn(S,h)),w.setAttribute("faceIndex",new fn(x,f)),n.push(w),r>Dn&&r--}return{lodPlanes:n,sizeLods:t,sigmas:i}}function Go(e,n,t){const i=new An(e,n,t);return i.texture.mapping=Ci,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function fi(e,n,t,i,r){e.viewport.set(n,t,i,r),e.scissor.set(n,t,i,r)}function dd(e,n,t){const i=new Float32Array(En),r=new re(0,1,0);return new Ht({name:"SphericalGaussianBlur",defines:{n:En,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ir(),fragmentShader:`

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
		`,blending:Tn,depthTest:!1,depthWrite:!1})}function Ho(){return new Ht({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ir(),fragmentShader:`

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
		`,blending:Tn,depthTest:!1,depthWrite:!1})}function ko(){return new Ht({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ir(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Tn,depthTest:!1,depthWrite:!1})}function Ir(){return`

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
	`}function pd(e){let n=new WeakMap,t=null;function i(s){if(s&&s.isTexture){const c=s.mapping,l=c===pr||c===hr,d=c===ri||c===Gn;if(l||d){let u=n.get(s);const p=u!==void 0?u.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==p)return t===null&&(t=new Bo(e)),u=l?t.fromEquirectangular(s,u):t.fromCubemap(s,u),u.texture.pmremVersion=s.pmremVersion,n.set(s,u),u.texture;if(u!==void 0)return u.texture;{const _=s.image;return l&&_&&_.height>0||d&&_&&r(_)?(t===null&&(t=new Bo(e)),u=l?t.fromEquirectangular(s):t.fromCubemap(s),u.texture.pmremVersion=s.pmremVersion,n.set(s,u),s.addEventListener("dispose",o),u.texture):null}}}return s}function r(s){let c=0;const l=6;for(let d=0;d<l;d++)s[d]!==void 0&&c++;return c===l}function o(s){const c=s.target;c.removeEventListener("dispose",o);const l=n.get(c);l!==void 0&&(n.delete(c),l.dispose())}function a(){n=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function hd(e){const n={};function t(i){if(n[i]!==void 0)return n[i];let r;switch(i){case"WEBGL_depth_texture":r=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=e.getExtension(i)}return n[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&or("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function md(e,n,t,i){const r={},o=new WeakMap;function a(u){const p=u.target;p.index!==null&&n.remove(p.index);for(const g in p.attributes)n.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete r[p.id];const _=o.get(p);_&&(n.remove(_),o.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function s(u,p){return r[p.id]===!0||(p.addEventListener("dispose",a),r[p.id]=!0,t.memory.geometries++),p}function c(u){const p=u.attributes;for(const _ in p)n.update(p[_],e.ARRAY_BUFFER)}function l(u){const p=[],_=u.index,g=u.attributes.position;let m=0;if(_!==null){const M=_.array;m=_.version;for(let S=0,x=M.length;S<x;S+=3){const w=M[S+0],A=M[S+1],C=M[S+2];p.push(w,A,A,C,C,w)}}else if(g!==void 0){const M=g.array;m=g.version;for(let S=0,x=M.length/3-1;S<x;S+=3){const w=S+0,A=S+1,C=S+2;p.push(w,A,A,C,C,w)}}else return;const h=new(Ic(p)?Dc:za)(p,1);h.version=m;const f=o.get(u);f&&n.remove(f),o.set(u,h)}function d(u){const p=o.get(u);if(p){const _=u.index;_!==null&&p.version<_.version&&l(u)}else l(u);return o.get(u)}return{get:s,update:c,getWireframeAttribute:d}}function _d(e,n,t){let i;function r(p){i=p}let o,a;function s(p){o=p.type,a=p.bytesPerElement}function c(p,_){e.drawElements(i,_,o,p*a),t.update(_,i,1)}function l(p,_,g){g!==0&&(e.drawElementsInstanced(i,_,o,p*a,g),t.update(_,i,g))}function d(p,_,g){if(g===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,_,0,o,p,0,g);let h=0;for(let f=0;f<g;f++)h+=_[f];t.update(h,i,1)}function u(p,_,g,m){if(g===0)return;const h=n.get("WEBGL_multi_draw");if(h===null)for(let f=0;f<p.length;f++)l(p[f]/a,_[f],m[f]);else{h.multiDrawElementsInstancedWEBGL(i,_,0,o,p,0,m,0,g);let f=0;for(let M=0;M<g;M++)f+=_[M]*m[M];t.update(f,i,1)}}this.setMode=r,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function gd(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,a,s){switch(t.calls++,a){case e.TRIANGLES:t.triangles+=s*(o/3);break;case e.LINES:t.lines+=s*(o/2);break;case e.LINE_STRIP:t.lines+=s*(o-1);break;case e.LINE_LOOP:t.lines+=s*o;break;case e.POINTS:t.points+=s*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:r,update:i}}function vd(e,n,t){const i=new WeakMap,r=new Tt;function o(a,s,c){const l=a.morphTargetInfluences,d=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,u=d!==void 0?d.length:0;let p=i.get(s);if(p===void 0||p.count!==u){let T=function(){C.dispose(),i.delete(s),s.removeEventListener("dispose",T)};p!==void 0&&p.texture.dispose();const _=s.morphAttributes.position!==void 0,g=s.morphAttributes.normal!==void 0,m=s.morphAttributes.color!==void 0,h=s.morphAttributes.position||[],f=s.morphAttributes.normal||[],M=s.morphAttributes.color||[];let S=0;_===!0&&(S=1),g===!0&&(S=2),m===!0&&(S=3);let x=s.attributes.position.count*S,w=1;x>n.maxTextureSize&&(w=Math.ceil(x/n.maxTextureSize),x=n.maxTextureSize);const A=new Float32Array(x*w*4*u),C=new Fa(A,x,w,u);C.type=Mn,C.needsUpdate=!0;const U=S*4;for(let R=0;R<u;R++){const L=h[R],O=f[R],G=M[R],W=x*w*4*R;for(let K=0;K<L.count;K++){const V=K*U;_===!0&&(r.fromBufferAttribute(L,K),A[W+V+0]=r.x,A[W+V+1]=r.y,A[W+V+2]=r.z,A[W+V+3]=0),g===!0&&(r.fromBufferAttribute(O,K),A[W+V+4]=r.x,A[W+V+5]=r.y,A[W+V+6]=r.z,A[W+V+7]=0),m===!0&&(r.fromBufferAttribute(G,K),A[W+V+8]=r.x,A[W+V+9]=r.y,A[W+V+10]=r.z,A[W+V+11]=G.itemSize===4?r.w:1)}}p={count:u,texture:C,size:new st(x,w)},i.set(s,p),s.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(e,"morphTexture",a.morphTexture,t);else{let _=0;for(let m=0;m<l.length;m++)_+=l[m];const g=s.morphTargetsRelative?1:1-_;c.getUniforms().setValue(e,"morphTargetBaseInfluence",g),c.getUniforms().setValue(e,"morphTargetInfluences",l)}c.getUniforms().setValue(e,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(e,"morphTargetsTextureSize",p.size)}return{update:o}}function Sd(e,n,t,i){let r=new WeakMap;function o(c){const l=i.render.frame,d=c.geometry,u=n.get(c,d);if(r.get(u)!==l&&(n.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",s)===!1&&c.addEventListener("dispose",s),r.get(c)!==l&&(t.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,e.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const p=c.skeleton;r.get(p)!==l&&(p.update(),r.set(p,l))}return u}function a(){r=new WeakMap}function s(c){const l=c.target;l.removeEventListener("dispose",s),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:o,dispose:a}}const ns=new mr,Vo=new Cr(1,1),is=new Fa,rs=new Xc,os=new Wc,zo=[],Wo=[],Xo=new Float32Array(16),Ko=new Float32Array(9),qo=new Float32Array(4);function Vn(e,n,t){const i=e[0];if(i<=0||i>0)return e;const r=n*t;let o=zo[r];if(o===void 0&&(o=new Float32Array(r),zo[r]=o),n!==0){i.toArray(o,0);for(let a=1,s=0;a!==n;++a)s+=t,e[a].toArray(o,s)}return o}function ct(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function lt(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function Li(e,n){let t=Wo[n];t===void 0&&(t=new Int32Array(n),Wo[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function Ed(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function Md(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ct(t,n))return;e.uniform2fv(this.addr,n),lt(t,n)}}function xd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(ct(t,n))return;e.uniform3fv(this.addr,n),lt(t,n)}}function Td(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ct(t,n))return;e.uniform4fv(this.addr,n),lt(t,n)}}function Rd(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ct(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),lt(t,n)}else{if(ct(t,i))return;qo.set(i),e.uniformMatrix2fv(this.addr,!1,qo),lt(t,i)}}function Ad(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ct(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),lt(t,n)}else{if(ct(t,i))return;Ko.set(i),e.uniformMatrix3fv(this.addr,!1,Ko),lt(t,i)}}function bd(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ct(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),lt(t,n)}else{if(ct(t,i))return;Xo.set(i),e.uniformMatrix4fv(this.addr,!1,Xo),lt(t,i)}}function wd(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function Cd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ct(t,n))return;e.uniform2iv(this.addr,n),lt(t,n)}}function yd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(ct(t,n))return;e.uniform3iv(this.addr,n),lt(t,n)}}function Ld(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ct(t,n))return;e.uniform4iv(this.addr,n),lt(t,n)}}function Pd(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function Ud(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ct(t,n))return;e.uniform2uiv(this.addr,n),lt(t,n)}}function Dd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(ct(t,n))return;e.uniform3uiv(this.addr,n),lt(t,n)}}function Id(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ct(t,n))return;e.uniform4uiv(this.addr,n),lt(t,n)}}function Nd(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let o;this.type===e.SAMPLER_2D_SHADOW?(Vo.compareFunction=Ca,o=Vo):o=ns,t.setTexture2D(n||o,r)}function Od(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(n||rs,r)}function Fd(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(n||os,r)}function Bd(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(n||is,r)}function Gd(e){switch(e){case 5126:return Ed;case 35664:return Md;case 35665:return xd;case 35666:return Td;case 35674:return Rd;case 35675:return Ad;case 35676:return bd;case 5124:case 35670:return wd;case 35667:case 35671:return Cd;case 35668:case 35672:return yd;case 35669:case 35673:return Ld;case 5125:return Pd;case 36294:return Ud;case 36295:return Dd;case 36296:return Id;case 35678:case 36198:case 36298:case 36306:case 35682:return Nd;case 35679:case 36299:case 36307:return Od;case 35680:case 36300:case 36308:case 36293:return Fd;case 36289:case 36303:case 36311:case 36292:return Bd}}function Hd(e,n){e.uniform1fv(this.addr,n)}function kd(e,n){const t=Vn(n,this.size,2);e.uniform2fv(this.addr,t)}function Vd(e,n){const t=Vn(n,this.size,3);e.uniform3fv(this.addr,t)}function zd(e,n){const t=Vn(n,this.size,4);e.uniform4fv(this.addr,t)}function Wd(e,n){const t=Vn(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function Xd(e,n){const t=Vn(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function Kd(e,n){const t=Vn(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function qd(e,n){e.uniform1iv(this.addr,n)}function Yd(e,n){e.uniform2iv(this.addr,n)}function jd(e,n){e.uniform3iv(this.addr,n)}function $d(e,n){e.uniform4iv(this.addr,n)}function Zd(e,n){e.uniform1uiv(this.addr,n)}function Qd(e,n){e.uniform2uiv(this.addr,n)}function Jd(e,n){e.uniform3uiv(this.addr,n)}function ep(e,n){e.uniform4uiv(this.addr,n)}function tp(e,n,t){const i=this.cache,r=n.length,o=Li(t,r);ct(i,o)||(e.uniform1iv(this.addr,o),lt(i,o));for(let a=0;a!==r;++a)t.setTexture2D(n[a]||ns,o[a])}function np(e,n,t){const i=this.cache,r=n.length,o=Li(t,r);ct(i,o)||(e.uniform1iv(this.addr,o),lt(i,o));for(let a=0;a!==r;++a)t.setTexture3D(n[a]||rs,o[a])}function ip(e,n,t){const i=this.cache,r=n.length,o=Li(t,r);ct(i,o)||(e.uniform1iv(this.addr,o),lt(i,o));for(let a=0;a!==r;++a)t.setTextureCube(n[a]||os,o[a])}function rp(e,n,t){const i=this.cache,r=n.length,o=Li(t,r);ct(i,o)||(e.uniform1iv(this.addr,o),lt(i,o));for(let a=0;a!==r;++a)t.setTexture2DArray(n[a]||is,o[a])}function op(e){switch(e){case 5126:return Hd;case 35664:return kd;case 35665:return Vd;case 35666:return zd;case 35674:return Wd;case 35675:return Xd;case 35676:return Kd;case 5124:case 35670:return qd;case 35667:case 35671:return Yd;case 35668:case 35672:return jd;case 35669:case 35673:return $d;case 5125:return Zd;case 36294:return Qd;case 36295:return Jd;case 36296:return ep;case 35678:case 36198:case 36298:case 36306:case 35682:return tp;case 35679:case 36299:case 36307:return np;case 35680:case 36300:case 36308:case 36293:return ip;case 36289:case 36303:case 36311:case 36292:return rp}}class ap{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Gd(t.type)}}class sp{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=op(t.type)}}class cp{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const r=this.seq;for(let o=0,a=r.length;o!==a;++o){const s=r[o];s.setValue(n,t[s.id],i)}}}const ji=/(\w+)(\])?(\[|\.)?/g;function Yo(e,n){e.seq.push(n),e.map[n.id]=n}function lp(e,n,t){const i=e.name,r=i.length;for(ji.lastIndex=0;;){const o=ji.exec(i),a=ji.lastIndex;let s=o[1];const c=o[2]==="]",l=o[3];if(c&&(s=s|0),l===void 0||l==="["&&a+2===r){Yo(t,l===void 0?new ap(s,e,n):new sp(s,e,n));break}else{let u=t.map[s];u===void 0&&(u=new cp(s),Yo(t,u)),t=u}}}class Ei{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=n.getActiveUniform(t,r),a=n.getUniformLocation(t,o.name);lp(o,a,this)}}setValue(n,t,i,r){const o=this.map[t];o!==void 0&&o.setValue(n,i,r)}setOptional(n,t,i){const r=t[i];r!==void 0&&this.setValue(n,i,r)}static upload(n,t,i,r){for(let o=0,a=t.length;o!==a;++o){const s=t[o],c=i[s.id];c.needsUpdate!==!1&&s.setValue(n,c.value,r)}}static seqWithValue(n,t){const i=[];for(let r=0,o=n.length;r!==o;++r){const a=n[r];a.id in t&&i.push(a)}return i}}function jo(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const fp=37297;let up=0;function dp(e,n){const t=e.split(`
`),i=[],r=Math.max(n-6,0),o=Math.min(n+6,t.length);for(let a=r;a<o;a++){const s=a+1;i.push(`${s===n?">":" "} ${s}: ${t[a]}`)}return i.join(`
`)}const $o=new Ve;function pp(e){rt._getMatrix($o,rt.workingColorSpace,e);const n=`mat3( ${$o.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(e)){case ka:return[n,"LinearTransferOETF"];case Qe:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function Zo(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),o=(e.getShaderInfoLog(n)||"").trim();if(i&&o==="")return"";const a=/ERROR: 0:(\d+)/.exec(o);if(a){const s=parseInt(a[1]);return t.toUpperCase()+`

`+o+`

`+dp(e.getShaderSource(n),s)}else return o}function hp(e,n){const t=pp(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function mp(e,n){let t;switch(n){case zc:t="Linear";break;case Vc:t="Reinhard";break;case kc:t="Cineon";break;case Hc:t="ACESFilmic";break;case Gc:t="AgX";break;case Bc:t="Neutral";break;case Fc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),t="Linear"}return"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ui=new re;function _p(){rt.getLuminanceCoefficients(ui);const e=ui.x.toFixed(4),n=ui.y.toFixed(4),t=ui.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gp(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jn).join(`
`)}function vp(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function Sp(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const o=e.getActiveAttrib(n,r),a=o.name;let s=1;o.type===e.FLOAT_MAT2&&(s=2),o.type===e.FLOAT_MAT3&&(s=3),o.type===e.FLOAT_MAT4&&(s=4),t[a]={type:o.type,location:e.getAttribLocation(n,a),locationSize:s}}return t}function jn(e){return e!==""}function Qo(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function Jo(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const Ep=/^[ \t]*#include +<([\w\d./]+)>/gm;function Er(e){return e.replace(Ep,xp)}const Mp=new Map;function xp(e,n){let t=Ne[n];if(t===void 0){const i=Mp.get(n);if(i!==void 0)t=Ne[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,i);else throw new Error("Can not resolve #include <"+n+">")}return Er(t)}const Tp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ea(e){return e.replace(Tp,Rp)}function Rp(e,n,t,i){let r="";for(let o=parseInt(n);o<parseInt(t);o++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function ta(e){let n=`precision ${e.precision} float;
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
#define LOW_PRECISION`),n}function Ap(e){let n="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===ya?n="SHADOWMAP_TYPE_PCF":e.shadowMapType===Oc?n="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Zt&&(n="SHADOWMAP_TYPE_VSM"),n}function bp(e){let n="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case ri:case Gn:n="ENVMAP_TYPE_CUBE";break;case Ci:n="ENVMAP_TYPE_CUBE_UV";break}return n}function wp(e){let n="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===Gn&&(n="ENVMAP_MODE_REFRACTION"),n}function Cp(e){let n="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case jc:n="ENVMAP_BLENDING_MULTIPLY";break;case Yc:n="ENVMAP_BLENDING_MIX";break;case qc:n="ENVMAP_BLENDING_ADD";break}return n}function yp(e){const n=e.envMapCubeUVHeight;if(n===null)return null;const t=Math.log2(n)-2,i=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Lp(e,n,t,i){const r=e.getContext(),o=t.defines;let a=t.vertexShader,s=t.fragmentShader;const c=Ap(t),l=bp(t),d=wp(t),u=Cp(t),p=yp(t),_=gp(t),g=vp(o),m=r.createProgram();let h,f,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(jn).join(`
`),h.length>0&&(h+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(jn).join(`
`),f.length>0&&(f+=`
`)):(h=[ta(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jn).join(`
`),f=[ta(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==cn?"#define TONE_MAPPING":"",t.toneMapping!==cn?Ne.tonemapping_pars_fragment:"",t.toneMapping!==cn?mp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ne.colorspace_pars_fragment,hp("linearToOutputTexel",t.outputColorSpace),_p(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(jn).join(`
`)),a=Er(a),a=Qo(a,t),a=Jo(a,t),s=Er(s),s=Qo(s,t),s=Jo(s,t),a=ea(a),s=ea(s),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,h=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,f=["#define varying in",t.glslVersion===Lo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Lo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const S=M+h+a,x=M+f+s,w=jo(r,r.VERTEX_SHADER,S),A=jo(r,r.FRAGMENT_SHADER,x);r.attachShader(m,w),r.attachShader(m,A),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function C(L){if(e.debug.checkShaderErrors){const O=r.getProgramInfoLog(m)||"",G=r.getShaderInfoLog(w)||"",W=r.getShaderInfoLog(A)||"",K=O.trim(),V=G.trim(),J=W.trim();let H=!0,$=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(H=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,m,w,A);else{const le=Zo(r,w,"vertex"),Te=Zo(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+K+`
`+le+`
`+Te)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(V===""||J==="")&&($=!1);$&&(L.diagnostics={runnable:H,programLog:K,vertexShader:{log:V,prefix:h},fragmentShader:{log:J,prefix:f}})}r.deleteShader(w),r.deleteShader(A),U=new Ei(r,m),T=Sp(r,m)}let U;this.getUniforms=function(){return U===void 0&&C(this),U};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(m,fp)),R},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=up++,this.cacheKey=n,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=A,this}let Pp=0;class Up{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const t=n.vertexShader,i=n.fragmentShader,r=this._getShaderStage(t),o=this._getShaderStage(i),a=this._getShaderCacheForMaterial(n);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(o)===!1&&(a.add(o),o.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new Dp(n),t.set(n,i)),i}}class Dp{constructor(n){this.id=Pp++,this.code=n,this.usedTimes=0}}function Ip(e,n,t,i,r,o,a){const s=new Nc,c=new Up,l=new Set,d=[],u=r.logarithmicDepthBuffer,p=r.vertexTextures;let _=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(T){return l.add(T),T===0?"uv":`uv${T}`}function h(T,R,L,O,G){const W=O.fog,K=G.geometry,V=T.isMeshStandardMaterial?O.environment:null,J=(T.isMeshStandardMaterial?t:n).get(T.envMap||V),H=J&&J.mapping===Ci?J.image.height:null,$=g[T.type];T.precision!==null&&(_=r.getMaxPrecision(T.precision),_!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",_,"instead."));const le=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Te=le!==void 0?le.length:0;let Fe=0;K.morphAttributes.position!==void 0&&(Fe=1),K.morphAttributes.normal!==void 0&&(Fe=2),K.morphAttributes.color!==void 0&&(Fe=3);let ze,Ye,Ke,X;if($){const We=Xt[$];ze=We.vertexShader,Ye=We.fragmentShader}else ze=T.vertexShader,Ye=T.fragmentShader,c.update(T),Ke=c.getVertexShaderID(T),X=c.getFragmentShaderID(T);const j=e.getRenderTarget(),de=e.state.buffers.depth.getReversed(),Le=G.isInstancedMesh===!0,Me=G.isBatchedMesh===!0,He=!!T.map,_t=!!T.matcap,y=!!J,Je=!!T.aoMap,Ue=!!T.lightMap,Ce=!!T.bumpMap,me=!!T.normalMap,et=!!T.displacementMap,_e=!!T.emissiveMap,Ie=!!T.metalnessMap,ft=!!T.roughnessMap,ot=T.anisotropy>0,b=T.clearcoat>0,v=T.dispersion>0,N=T.iridescence>0,z=T.sheen>0,Y=T.transmission>0,k=ot&&!!T.anisotropyMap,Ee=b&&!!T.clearcoatMap,ne=b&&!!T.clearcoatNormalMap,ge=b&&!!T.clearcoatRoughnessMap,ve=N&&!!T.iridescenceMap,ee=N&&!!T.iridescenceThicknessMap,ce=z&&!!T.sheenColorMap,be=z&&!!T.sheenRoughnessMap,Se=!!T.specularMap,ae=!!T.specularColorMap,De=!!T.specularIntensityMap,P=Y&&!!T.transmissionMap,te=Y&&!!T.thicknessMap,ie=!!T.gradientMap,ue=!!T.alphaMap,Z=T.alphaTest>0,q=!!T.alphaHash,he=!!T.extensions;let Pe=cn;T.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Pe=e.toneMapping);const je={shaderID:$,shaderType:T.type,shaderName:T.name,vertexShader:ze,fragmentShader:Ye,defines:T.defines,customVertexShaderID:Ke,customFragmentShaderID:X,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:_,batching:Me,batchingColor:Me&&G._colorsTexture!==null,instancing:Le,instancingColor:Le&&G.instanceColor!==null,instancingMorph:Le&&G.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Ct,alphaToCoverage:!!T.alphaToCoverage,map:He,matcap:_t,envMap:y,envMapMode:y&&J.mapping,envMapCubeUVHeight:H,aoMap:Je,lightMap:Ue,bumpMap:Ce,normalMap:me,displacementMap:p&&et,emissiveMap:_e,normalMapObjectSpace:me&&T.normalMapType===Uc,normalMapTangentSpace:me&&T.normalMapType===Pc,metalnessMap:Ie,roughnessMap:ft,anisotropy:ot,anisotropyMap:k,clearcoat:b,clearcoatMap:Ee,clearcoatNormalMap:ne,clearcoatRoughnessMap:ge,dispersion:v,iridescence:N,iridescenceMap:ve,iridescenceThicknessMap:ee,sheen:z,sheenColorMap:ce,sheenRoughnessMap:be,specularMap:Se,specularColorMap:ae,specularIntensityMap:De,transmission:Y,transmissionMap:P,thicknessMap:te,gradientMap:ie,opaque:T.transparent===!1&&T.blending===Si&&T.alphaToCoverage===!1,alphaMap:ue,alphaTest:Z,alphaHash:q,combine:T.combine,mapUv:He&&m(T.map.channel),aoMapUv:Je&&m(T.aoMap.channel),lightMapUv:Ue&&m(T.lightMap.channel),bumpMapUv:Ce&&m(T.bumpMap.channel),normalMapUv:me&&m(T.normalMap.channel),displacementMapUv:et&&m(T.displacementMap.channel),emissiveMapUv:_e&&m(T.emissiveMap.channel),metalnessMapUv:Ie&&m(T.metalnessMap.channel),roughnessMapUv:ft&&m(T.roughnessMap.channel),anisotropyMapUv:k&&m(T.anisotropyMap.channel),clearcoatMapUv:Ee&&m(T.clearcoatMap.channel),clearcoatNormalMapUv:ne&&m(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&m(T.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&m(T.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&m(T.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&m(T.sheenColorMap.channel),sheenRoughnessMapUv:be&&m(T.sheenRoughnessMap.channel),specularMapUv:Se&&m(T.specularMap.channel),specularColorMapUv:ae&&m(T.specularColorMap.channel),specularIntensityMapUv:De&&m(T.specularIntensityMap.channel),transmissionMapUv:P&&m(T.transmissionMap.channel),thicknessMapUv:te&&m(T.thicknessMap.channel),alphaMapUv:ue&&m(T.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(me||ot),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!K.attributes.uv&&(He||ue),fog:!!W,useFog:T.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:de,skinning:G.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:Te,morphTextureStride:Fe,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:e.shadowMap.enabled&&L.length>0,shadowMapType:e.shadowMap.type,toneMapping:Pe,decodeVideoTexture:He&&T.map.isVideoTexture===!0&&rt.getTransfer(T.map.colorSpace)===Qe,decodeVideoTextureEmissive:_e&&T.emissiveMap.isVideoTexture===!0&&rt.getTransfer(T.emissiveMap.colorSpace)===Qe,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Nt,flipSided:T.side===wt,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:he&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(he&&T.extensions.multiDraw===!0||Me)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return je.vertexUv1s=l.has(1),je.vertexUv2s=l.has(2),je.vertexUv3s=l.has(3),l.clear(),je}function f(T){const R=[];if(T.shaderID?R.push(T.shaderID):(R.push(T.customVertexShaderID),R.push(T.customFragmentShaderID)),T.defines!==void 0)for(const L in T.defines)R.push(L),R.push(T.defines[L]);return T.isRawShaderMaterial===!1&&(M(R,T),S(R,T),R.push(e.outputColorSpace)),R.push(T.customProgramCacheKey),R.join()}function M(T,R){T.push(R.precision),T.push(R.outputColorSpace),T.push(R.envMapMode),T.push(R.envMapCubeUVHeight),T.push(R.mapUv),T.push(R.alphaMapUv),T.push(R.lightMapUv),T.push(R.aoMapUv),T.push(R.bumpMapUv),T.push(R.normalMapUv),T.push(R.displacementMapUv),T.push(R.emissiveMapUv),T.push(R.metalnessMapUv),T.push(R.roughnessMapUv),T.push(R.anisotropyMapUv),T.push(R.clearcoatMapUv),T.push(R.clearcoatNormalMapUv),T.push(R.clearcoatRoughnessMapUv),T.push(R.iridescenceMapUv),T.push(R.iridescenceThicknessMapUv),T.push(R.sheenColorMapUv),T.push(R.sheenRoughnessMapUv),T.push(R.specularMapUv),T.push(R.specularColorMapUv),T.push(R.specularIntensityMapUv),T.push(R.transmissionMapUv),T.push(R.thicknessMapUv),T.push(R.combine),T.push(R.fogExp2),T.push(R.sizeAttenuation),T.push(R.morphTargetsCount),T.push(R.morphAttributeCount),T.push(R.numDirLights),T.push(R.numPointLights),T.push(R.numSpotLights),T.push(R.numSpotLightMaps),T.push(R.numHemiLights),T.push(R.numRectAreaLights),T.push(R.numDirLightShadows),T.push(R.numPointLightShadows),T.push(R.numSpotLightShadows),T.push(R.numSpotLightShadowsWithMaps),T.push(R.numLightProbes),T.push(R.shadowMapType),T.push(R.toneMapping),T.push(R.numClippingPlanes),T.push(R.numClipIntersection),T.push(R.depthPacking)}function S(T,R){s.disableAll(),R.supportsVertexTextures&&s.enable(0),R.instancing&&s.enable(1),R.instancingColor&&s.enable(2),R.instancingMorph&&s.enable(3),R.matcap&&s.enable(4),R.envMap&&s.enable(5),R.normalMapObjectSpace&&s.enable(6),R.normalMapTangentSpace&&s.enable(7),R.clearcoat&&s.enable(8),R.iridescence&&s.enable(9),R.alphaTest&&s.enable(10),R.vertexColors&&s.enable(11),R.vertexAlphas&&s.enable(12),R.vertexUv1s&&s.enable(13),R.vertexUv2s&&s.enable(14),R.vertexUv3s&&s.enable(15),R.vertexTangents&&s.enable(16),R.anisotropy&&s.enable(17),R.alphaHash&&s.enable(18),R.batching&&s.enable(19),R.dispersion&&s.enable(20),R.batchingColor&&s.enable(21),R.gradientMap&&s.enable(22),T.push(s.mask),s.disableAll(),R.fog&&s.enable(0),R.useFog&&s.enable(1),R.flatShading&&s.enable(2),R.logarithmicDepthBuffer&&s.enable(3),R.reversedDepthBuffer&&s.enable(4),R.skinning&&s.enable(5),R.morphTargets&&s.enable(6),R.morphNormals&&s.enable(7),R.morphColors&&s.enable(8),R.premultipliedAlpha&&s.enable(9),R.shadowMapEnabled&&s.enable(10),R.doubleSided&&s.enable(11),R.flipSided&&s.enable(12),R.useDepthPacking&&s.enable(13),R.dithering&&s.enable(14),R.transmission&&s.enable(15),R.sheen&&s.enable(16),R.opaque&&s.enable(17),R.pointsUvs&&s.enable(18),R.decodeVideoTexture&&s.enable(19),R.decodeVideoTextureEmissive&&s.enable(20),R.alphaToCoverage&&s.enable(21),T.push(s.mask)}function x(T){const R=g[T.type];let L;if(R){const O=Xt[R];L=Ba.clone(O.uniforms)}else L=T.uniforms;return L}function w(T,R){let L;for(let O=0,G=d.length;O<G;O++){const W=d[O];if(W.cacheKey===R){L=W,++L.usedTimes;break}}return L===void 0&&(L=new Lp(e,R,T,o),d.push(L)),L}function A(T){if(--T.usedTimes===0){const R=d.indexOf(T);d[R]=d[d.length-1],d.pop(),T.destroy()}}function C(T){c.remove(T)}function U(){c.dispose()}return{getParameters:h,getProgramCacheKey:f,getUniforms:x,acquireProgram:w,releaseProgram:A,releaseShaderCache:C,programs:d,dispose:U}}function Np(){let e=new WeakMap;function n(a){return e.has(a)}function t(a){let s=e.get(a);return s===void 0&&(s={},e.set(a,s)),s}function i(a){e.delete(a)}function r(a,s,c){e.get(a)[s]=c}function o(){e=new WeakMap}return{has:n,get:t,remove:i,update:r,dispose:o}}function Op(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.z!==n.z?e.z-n.z:e.id-n.id}function na(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function ia(){const e=[];let n=0;const t=[],i=[],r=[];function o(){n=0,t.length=0,i.length=0,r.length=0}function a(u,p,_,g,m,h){let f=e[n];return f===void 0?(f={id:u.id,object:u,geometry:p,material:_,groupOrder:g,renderOrder:u.renderOrder,z:m,group:h},e[n]=f):(f.id=u.id,f.object=u,f.geometry=p,f.material=_,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=m,f.group=h),n++,f}function s(u,p,_,g,m,h){const f=a(u,p,_,g,m,h);_.transmission>0?i.push(f):_.transparent===!0?r.push(f):t.push(f)}function c(u,p,_,g,m,h){const f=a(u,p,_,g,m,h);_.transmission>0?i.unshift(f):_.transparent===!0?r.unshift(f):t.unshift(f)}function l(u,p){t.length>1&&t.sort(u||Op),i.length>1&&i.sort(p||na),r.length>1&&r.sort(p||na)}function d(){for(let u=n,p=e.length;u<p;u++){const _=e[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:i,transparent:r,init:o,push:s,unshift:c,finish:d,sort:l}}function Fp(){let e=new WeakMap;function n(i,r){const o=e.get(i);let a;return o===void 0?(a=new ia,e.set(i,[a])):r>=o.length?(a=new ia,o.push(a)):a=o[r],a}function t(){e=new WeakMap}return{get:n,dispose:t}}function Bp(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={direction:new re,color:new Oe};break;case"SpotLight":t={position:new re,direction:new re,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new re,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new re,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new re,halfWidth:new re,halfHeight:new re};break}return e[n.id]=t,t}}}function Gp(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let Hp=0;function kp(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function Vp(e){const n=new Bp,t=Gp(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new re);const r=new re,o=new Yt,a=new Yt;function s(l){let d=0,u=0,p=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let _=0,g=0,m=0,h=0,f=0,M=0,S=0,x=0,w=0,A=0,C=0;l.sort(kp);for(let T=0,R=l.length;T<R;T++){const L=l[T],O=L.color,G=L.intensity,W=L.distance,K=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)d+=O.r*G,u+=O.g*G,p+=O.b*G;else if(L.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(L.sh.coefficients[V],G);C++}else if(L.isDirectionalLight){const V=n.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const J=L.shadow,H=t.get(L);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,i.directionalShadow[_]=H,i.directionalShadowMap[_]=K,i.directionalShadowMatrix[_]=L.shadow.matrix,M++}i.directional[_]=V,_++}else if(L.isSpotLight){const V=n.get(L);V.position.setFromMatrixPosition(L.matrixWorld),V.color.copy(O).multiplyScalar(G),V.distance=W,V.coneCos=Math.cos(L.angle),V.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),V.decay=L.decay,i.spot[m]=V;const J=L.shadow;if(L.map&&(i.spotLightMap[w]=L.map,w++,J.updateMatrices(L),L.castShadow&&A++),i.spotLightMatrix[m]=J.matrix,L.castShadow){const H=t.get(L);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,i.spotShadow[m]=H,i.spotShadowMap[m]=K,x++}m++}else if(L.isRectAreaLight){const V=n.get(L);V.color.copy(O).multiplyScalar(G),V.halfWidth.set(L.width*.5,0,0),V.halfHeight.set(0,L.height*.5,0),i.rectArea[h]=V,h++}else if(L.isPointLight){const V=n.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),V.distance=L.distance,V.decay=L.decay,L.castShadow){const J=L.shadow,H=t.get(L);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,H.shadowCameraNear=J.camera.near,H.shadowCameraFar=J.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=K,i.pointShadowMatrix[g]=L.shadow.matrix,S++}i.point[g]=V,g++}else if(L.isHemisphereLight){const V=n.get(L);V.skyColor.copy(L.color).multiplyScalar(G),V.groundColor.copy(L.groundColor).multiplyScalar(G),i.hemi[f]=V,f++}}h>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=oe.LTC_FLOAT_1,i.rectAreaLTC2=oe.LTC_FLOAT_2):(i.rectAreaLTC1=oe.LTC_HALF_1,i.rectAreaLTC2=oe.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=u,i.ambient[2]=p;const U=i.hash;(U.directionalLength!==_||U.pointLength!==g||U.spotLength!==m||U.rectAreaLength!==h||U.hemiLength!==f||U.numDirectionalShadows!==M||U.numPointShadows!==S||U.numSpotShadows!==x||U.numSpotMaps!==w||U.numLightProbes!==C)&&(i.directional.length=_,i.spot.length=m,i.rectArea.length=h,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=x+w-A,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=C,U.directionalLength=_,U.pointLength=g,U.spotLength=m,U.rectAreaLength=h,U.hemiLength=f,U.numDirectionalShadows=M,U.numPointShadows=S,U.numSpotShadows=x,U.numSpotMaps=w,U.numLightProbes=C,i.version=Hp++)}function c(l,d){let u=0,p=0,_=0,g=0,m=0;const h=d.matrixWorldInverse;for(let f=0,M=l.length;f<M;f++){const S=l[f];if(S.isDirectionalLight){const x=i.directional[u];x.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(h),u++}else if(S.isSpotLight){const x=i.spot[_];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(h),x.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(h),_++}else if(S.isRectAreaLight){const x=i.rectArea[g];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(h),a.identity(),o.copy(S.matrixWorld),o.premultiply(h),a.extractRotation(o),x.halfWidth.set(S.width*.5,0,0),x.halfHeight.set(0,S.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){const x=i.point[p];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(h),p++}else if(S.isHemisphereLight){const x=i.hemi[m];x.direction.setFromMatrixPosition(S.matrixWorld),x.direction.transformDirection(h),m++}}}return{setup:s,setupView:c,state:i}}function ra(e){const n=new Vp(e),t=[],i=[];function r(d){l.camera=d,t.length=0,i.length=0}function o(d){t.push(d)}function a(d){i.push(d)}function s(){n.setup(t)}function c(d){n.setupView(t,d)}const l={lightsArray:t,shadowsArray:i,camera:null,lights:n,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:s,setupLightsView:c,pushLight:o,pushShadow:a}}function zp(e){let n=new WeakMap;function t(r,o=0){const a=n.get(r);let s;return a===void 0?(s=new ra(e),n.set(r,[s])):o>=a.length?(s=new ra(e),a.push(s)):s=a[o],s}function i(){n=new WeakMap}return{get:t,dispose:i}}const Wp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xp=`uniform sampler2D shadow_pass;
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
}`;function Kp(e,n,t){let i=new Aa;const r=new st,o=new st,a=new Tt,s=new _c({depthPacking:gc}),c=new vc,l={},d=t.maxTextureSize,u={[Bn]:wt,[wt]:Bn,[Nt]:Nt},p=new Ht({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:Wp,fragmentShader:Xp}),_=p.clone();_.defines.HORIZONTAL_PASS=1;const g=new kn;g.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const m=new ut(g,p),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ya;let f=this.type;this.render=function(A,C,U){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||A.length===0)return;const T=e.getRenderTarget(),R=e.getActiveCubeFace(),L=e.getActiveMipmapLevel(),O=e.state;O.setBlending(Tn),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const G=f!==Zt&&this.type===Zt,W=f===Zt&&this.type!==Zt;for(let K=0,V=A.length;K<V;K++){const J=A[K],H=J.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);const $=H.getFrameExtents();if(r.multiply($),o.copy(H.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(o.x=Math.floor(d/$.x),r.x=o.x*$.x,H.mapSize.x=o.x),r.y>d&&(o.y=Math.floor(d/$.y),r.y=o.y*$.y,H.mapSize.y=o.y)),H.map===null||G===!0||W===!0){const Te=this.type!==Zt?{minFilter:xn,magFilter:xn}:{};H.map!==null&&H.map.dispose(),H.map=new An(r.x,r.y,Te),H.map.texture.name=J.name+".shadowMap",H.camera.updateProjectionMatrix()}e.setRenderTarget(H.map),e.clear();const le=H.getViewportCount();for(let Te=0;Te<le;Te++){const Fe=H.getViewport(Te);a.set(o.x*Fe.x,o.y*Fe.y,o.x*Fe.z,o.y*Fe.w),O.viewport(a),H.updateMatrices(J,Te),i=H.getFrustum(),x(C,U,H.camera,J,this.type)}H.isPointLightShadow!==!0&&this.type===Zt&&M(H,U),H.needsUpdate=!1}f=this.type,h.needsUpdate=!1,e.setRenderTarget(T,R,L)};function M(A,C){const U=n.update(m);p.defines.VSM_SAMPLES!==A.blurSamples&&(p.defines.VSM_SAMPLES=A.blurSamples,_.defines.VSM_SAMPLES=A.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new An(r.x,r.y)),p.uniforms.shadow_pass.value=A.map.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(C,null,U,p,m,null),_.uniforms.shadow_pass.value=A.mapPass.texture,_.uniforms.resolution.value=A.mapSize,_.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(C,null,U,_,m,null)}function S(A,C,U,T){let R=null;const L=U.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)R=L;else if(R=U.isPointLight===!0?c:s,e.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const O=R.uuid,G=C.uuid;let W=l[O];W===void 0&&(W={},l[O]=W);let K=W[G];K===void 0&&(K=R.clone(),W[G]=K,C.addEventListener("dispose",w)),R=K}if(R.visible=C.visible,R.wireframe=C.wireframe,T===Zt?R.side=C.shadowSide!==null?C.shadowSide:C.side:R.side=C.shadowSide!==null?C.shadowSide:u[C.side],R.alphaMap=C.alphaMap,R.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,R.map=C.map,R.clipShadows=C.clipShadows,R.clippingPlanes=C.clippingPlanes,R.clipIntersection=C.clipIntersection,R.displacementMap=C.displacementMap,R.displacementScale=C.displacementScale,R.displacementBias=C.displacementBias,R.wireframeLinewidth=C.wireframeLinewidth,R.linewidth=C.linewidth,U.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const O=e.properties.get(R);O.light=U}return R}function x(A,C,U,T,R){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&R===Zt)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,A.matrixWorld);const G=n.update(A),W=A.material;if(Array.isArray(W)){const K=G.groups;for(let V=0,J=K.length;V<J;V++){const H=K[V],$=W[H.materialIndex];if($&&$.visible){const le=S(A,$,T,R);A.onBeforeShadow(e,A,C,U,G,le,H),e.renderBufferDirect(U,null,G,le,A,H),A.onAfterShadow(e,A,C,U,G,le,H)}}}else if(W.visible){const K=S(A,W,T,R);A.onBeforeShadow(e,A,C,U,G,K,null),e.renderBufferDirect(U,null,G,K,A,null),A.onAfterShadow(e,A,C,U,G,K,null)}}const O=A.children;for(let G=0,W=O.length;G<W;G++)x(O[G],C,U,T,R)}function w(A){A.target.removeEventListener("dispose",w);for(const U in l){const T=l[U],R=A.target.uuid;R in T&&(T[R].dispose(),delete T[R])}}}const qp={[dr]:ur,[fr]:sr,[lr]:ar,[Ri]:cr,[ur]:dr,[sr]:fr,[ar]:lr,[cr]:Ri};function Yp(e,n){function t(){let P=!1;const te=new Tt;let ie=null;const ue=new Tt(0,0,0,0);return{setMask:function(Z){ie!==Z&&!P&&(e.colorMask(Z,Z,Z,Z),ie=Z)},setLocked:function(Z){P=Z},setClear:function(Z,q,he,Pe,je){je===!0&&(Z*=Pe,q*=Pe,he*=Pe),te.set(Z,q,he,Pe),ue.equals(te)===!1&&(e.clearColor(Z,q,he,Pe),ue.copy(te))},reset:function(){P=!1,ie=null,ue.set(-1,0,0,0)}}}function i(){let P=!1,te=!1,ie=null,ue=null,Z=null;return{setReversed:function(q){if(te!==q){const he=n.get("EXT_clip_control");q?he.clipControlEXT(he.LOWER_LEFT_EXT,he.ZERO_TO_ONE_EXT):he.clipControlEXT(he.LOWER_LEFT_EXT,he.NEGATIVE_ONE_TO_ONE_EXT),te=q;const Pe=Z;Z=null,this.setClear(Pe)}},getReversed:function(){return te},setTest:function(q){q?j(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(q){ie!==q&&!P&&(e.depthMask(q),ie=q)},setFunc:function(q){if(te&&(q=qp[q]),ue!==q){switch(q){case dr:e.depthFunc(e.NEVER);break;case ur:e.depthFunc(e.ALWAYS);break;case fr:e.depthFunc(e.LESS);break;case Ri:e.depthFunc(e.LEQUAL);break;case lr:e.depthFunc(e.EQUAL);break;case cr:e.depthFunc(e.GEQUAL);break;case sr:e.depthFunc(e.GREATER);break;case ar:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ue=q}},setLocked:function(q){P=q},setClear:function(q){Z!==q&&(te&&(q=1-q),e.clearDepth(q),Z=q)},reset:function(){P=!1,ie=null,ue=null,Z=null,te=!1}}}function r(){let P=!1,te=null,ie=null,ue=null,Z=null,q=null,he=null,Pe=null,je=null;return{setTest:function(We){P||(We?j(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(We){te!==We&&!P&&(e.stencilMask(We),te=We)},setFunc:function(We,$t,Vt){(ie!==We||ue!==$t||Z!==Vt)&&(e.stencilFunc(We,$t,Vt),ie=We,ue=$t,Z=Vt)},setOp:function(We,$t,Vt){(q!==We||he!==$t||Pe!==Vt)&&(e.stencilOp(We,$t,Vt),q=We,he=$t,Pe=Vt)},setLocked:function(We){P=We},setClear:function(We){je!==We&&(e.clearStencil(We),je=We)},reset:function(){P=!1,te=null,ie=null,ue=null,Z=null,q=null,he=null,Pe=null,je=null}}}const o=new t,a=new i,s=new r,c=new WeakMap,l=new WeakMap;let d={},u={},p=new WeakMap,_=[],g=null,m=!1,h=null,f=null,M=null,S=null,x=null,w=null,A=null,C=new Oe(0,0,0),U=0,T=!1,R=null,L=null,O=null,G=null,W=null;const K=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,J=0;const H=e.getParameter(e.VERSION);H.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(H)[1]),V=J>=1):H.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),V=J>=2);let $=null,le={};const Te=e.getParameter(e.SCISSOR_BOX),Fe=e.getParameter(e.VIEWPORT),ze=new Tt().fromArray(Te),Ye=new Tt().fromArray(Fe);function Ke(P,te,ie,ue){const Z=new Uint8Array(4),q=e.createTexture();e.bindTexture(P,q),e.texParameteri(P,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(P,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let he=0;he<ie;he++)P===e.TEXTURE_3D||P===e.TEXTURE_2D_ARRAY?e.texImage3D(te,0,e.RGBA,1,1,ue,0,e.RGBA,e.UNSIGNED_BYTE,Z):e.texImage2D(te+he,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Z);return q}const X={};X[e.TEXTURE_2D]=Ke(e.TEXTURE_2D,e.TEXTURE_2D,1),X[e.TEXTURE_CUBE_MAP]=Ke(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[e.TEXTURE_2D_ARRAY]=Ke(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),X[e.TEXTURE_3D]=Ke(e.TEXTURE_3D,e.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),s.setClear(0),j(e.DEPTH_TEST),a.setFunc(Ri),Ce(!1),me(Ao),j(e.CULL_FACE),Je(Tn);function j(P){d[P]!==!0&&(e.enable(P),d[P]=!0)}function de(P){d[P]!==!1&&(e.disable(P),d[P]=!1)}function Le(P,te){return u[P]!==te?(e.bindFramebuffer(P,te),u[P]=te,P===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=te),P===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=te),!0):!1}function Me(P,te){let ie=_,ue=!1;if(P){ie=p.get(te),ie===void 0&&(ie=[],p.set(te,ie));const Z=P.textures;if(ie.length!==Z.length||ie[0]!==e.COLOR_ATTACHMENT0){for(let q=0,he=Z.length;q<he;q++)ie[q]=e.COLOR_ATTACHMENT0+q;ie.length=Z.length,ue=!0}}else ie[0]!==e.BACK&&(ie[0]=e.BACK,ue=!0);ue&&e.drawBuffers(ie)}function He(P){return g!==P?(e.useProgram(P),g=P,!0):!1}const _t={[Wn]:e.FUNC_ADD,[Ks]:e.FUNC_SUBTRACT,[Xs]:e.FUNC_REVERSE_SUBTRACT};_t[$c]=e.MIN,_t[Zc]=e.MAX;const y={[sc]:e.ZERO,[ac]:e.ONE,[oc]:e.SRC_COLOR,[rc]:e.SRC_ALPHA,[ic]:e.SRC_ALPHA_SATURATE,[nc]:e.DST_COLOR,[tc]:e.DST_ALPHA,[ec]:e.ONE_MINUS_SRC_COLOR,[Js]:e.ONE_MINUS_SRC_ALPHA,[Qs]:e.ONE_MINUS_DST_COLOR,[Zs]:e.ONE_MINUS_DST_ALPHA,[$s]:e.CONSTANT_COLOR,[js]:e.ONE_MINUS_CONSTANT_COLOR,[Ys]:e.CONSTANT_ALPHA,[qs]:e.ONE_MINUS_CONSTANT_ALPHA};function Je(P,te,ie,ue,Z,q,he,Pe,je,We){if(P===Tn){m===!0&&(de(e.BLEND),m=!1);return}if(m===!1&&(j(e.BLEND),m=!0),P!==yc){if(P!==h||We!==T){if((f!==Wn||x!==Wn)&&(e.blendEquation(e.FUNC_ADD),f=Wn,x=Wn),We)switch(P){case Si:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case wn:e.blendFunc(e.ONE,e.ONE);break;case wo:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case bo:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case Si:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case wn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case wo:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bo:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}M=null,S=null,w=null,A=null,C.set(0,0,0),U=0,h=P,T=We}return}Z=Z||te,q=q||ie,he=he||ue,(te!==f||Z!==x)&&(e.blendEquationSeparate(_t[te],_t[Z]),f=te,x=Z),(ie!==M||ue!==S||q!==w||he!==A)&&(e.blendFuncSeparate(y[ie],y[ue],y[q],y[he]),M=ie,S=ue,w=q,A=he),(Pe.equals(C)===!1||je!==U)&&(e.blendColor(Pe.r,Pe.g,Pe.b,je),C.copy(Pe),U=je),h=P,T=!1}function Ue(P,te){P.side===Nt?de(e.CULL_FACE):j(e.CULL_FACE);let ie=P.side===wt;te&&(ie=!ie),Ce(ie),P.blending===Si&&P.transparent===!1?Je(Tn):Je(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),o.setMask(P.colorWrite);const ue=P.stencilWrite;s.setTest(ue),ue&&(s.setMask(P.stencilWriteMask),s.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),s.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),_e(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?j(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(P){R!==P&&(P?e.frontFace(e.CW):e.frontFace(e.CCW),R=P)}function me(P){P!==wc?(j(e.CULL_FACE),P!==L&&(P===Ao?e.cullFace(e.BACK):P===Cc?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):de(e.CULL_FACE),L=P}function et(P){P!==O&&(V&&e.lineWidth(P),O=P)}function _e(P,te,ie){P?(j(e.POLYGON_OFFSET_FILL),(G!==te||W!==ie)&&(e.polygonOffset(te,ie),G=te,W=ie)):de(e.POLYGON_OFFSET_FILL)}function Ie(P){P?j(e.SCISSOR_TEST):de(e.SCISSOR_TEST)}function ft(P){P===void 0&&(P=e.TEXTURE0+K-1),$!==P&&(e.activeTexture(P),$=P)}function ot(P,te,ie){ie===void 0&&($===null?ie=e.TEXTURE0+K-1:ie=$);let ue=le[ie];ue===void 0&&(ue={type:void 0,texture:void 0},le[ie]=ue),(ue.type!==P||ue.texture!==te)&&($!==ie&&(e.activeTexture(ie),$=ie),e.bindTexture(P,te||X[P]),ue.type=P,ue.texture=te)}function b(){const P=le[$];P!==void 0&&P.type!==void 0&&(e.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function v(){try{e.compressedTexImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function N(){try{e.compressedTexImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function z(){try{e.texSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Y(){try{e.texSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function k(){try{e.compressedTexSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ee(){try{e.compressedTexSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ne(){try{e.texStorage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ge(){try{e.texStorage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ve(){try{e.texImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ee(){try{e.texImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ce(P){ze.equals(P)===!1&&(e.scissor(P.x,P.y,P.z,P.w),ze.copy(P))}function be(P){Ye.equals(P)===!1&&(e.viewport(P.x,P.y,P.z,P.w),Ye.copy(P))}function Se(P,te){let ie=l.get(te);ie===void 0&&(ie=new WeakMap,l.set(te,ie));let ue=ie.get(P);ue===void 0&&(ue=e.getUniformBlockIndex(te,P.name),ie.set(P,ue))}function ae(P,te){const ue=l.get(te).get(P);c.get(te)!==ue&&(e.uniformBlockBinding(te,ue,P.__bindingPointIndex),c.set(te,ue))}function De(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),d={},$=null,le={},u={},p=new WeakMap,_=[],g=null,m=!1,h=null,f=null,M=null,S=null,x=null,w=null,A=null,C=new Oe(0,0,0),U=0,T=!1,R=null,L=null,O=null,G=null,W=null,ze.set(0,0,e.canvas.width,e.canvas.height),Ye.set(0,0,e.canvas.width,e.canvas.height),o.reset(),a.reset(),s.reset()}return{buffers:{color:o,depth:a,stencil:s},enable:j,disable:de,bindFramebuffer:Le,drawBuffers:Me,useProgram:He,setBlending:Je,setMaterial:Ue,setFlipSided:Ce,setCullFace:me,setLineWidth:et,setPolygonOffset:_e,setScissorTest:Ie,activeTexture:ft,bindTexture:ot,unbindTexture:b,compressedTexImage2D:v,compressedTexImage3D:N,texImage2D:ve,texImage3D:ee,updateUBOMapping:Se,uniformBlockBinding:ae,texStorage2D:ne,texStorage3D:ge,texSubImage2D:z,texSubImage3D:Y,compressedTexSubImage2D:k,compressedTexSubImage3D:Ee,scissor:ce,viewport:be,reset:De}}function jp(e,n,t,i,r,o,a){const s=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new st,d=new WeakMap;let u;const p=new WeakMap;let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,v){return _?new OffscreenCanvas(b,v):Kc("canvas")}function m(b,v,N){let z=1;const Y=ot(b);if((Y.width>N||Y.height>N)&&(z=N/Math.max(Y.width,Y.height)),z<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const k=Math.floor(z*Y.width),Ee=Math.floor(z*Y.height);u===void 0&&(u=g(k,Ee));const ne=v?g(k,Ee):u;return ne.width=k,ne.height=Ee,ne.getContext("2d").drawImage(b,0,0,k,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+k+"x"+Ee+")."),ne}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),b;return b}function h(b){return b.generateMipmaps}function f(b){e.generateMipmap(b)}function M(b){return b.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?e.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(b,v,N,z,Y=!1){if(b!==null){if(e[b]!==void 0)return e[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let k=v;if(v===e.RED&&(N===e.FLOAT&&(k=e.R32F),N===e.HALF_FLOAT&&(k=e.R16F),N===e.UNSIGNED_BYTE&&(k=e.R8)),v===e.RED_INTEGER&&(N===e.UNSIGNED_BYTE&&(k=e.R8UI),N===e.UNSIGNED_SHORT&&(k=e.R16UI),N===e.UNSIGNED_INT&&(k=e.R32UI),N===e.BYTE&&(k=e.R8I),N===e.SHORT&&(k=e.R16I),N===e.INT&&(k=e.R32I)),v===e.RG&&(N===e.FLOAT&&(k=e.RG32F),N===e.HALF_FLOAT&&(k=e.RG16F),N===e.UNSIGNED_BYTE&&(k=e.RG8)),v===e.RG_INTEGER&&(N===e.UNSIGNED_BYTE&&(k=e.RG8UI),N===e.UNSIGNED_SHORT&&(k=e.RG16UI),N===e.UNSIGNED_INT&&(k=e.RG32UI),N===e.BYTE&&(k=e.RG8I),N===e.SHORT&&(k=e.RG16I),N===e.INT&&(k=e.RG32I)),v===e.RGB_INTEGER&&(N===e.UNSIGNED_BYTE&&(k=e.RGB8UI),N===e.UNSIGNED_SHORT&&(k=e.RGB16UI),N===e.UNSIGNED_INT&&(k=e.RGB32UI),N===e.BYTE&&(k=e.RGB8I),N===e.SHORT&&(k=e.RGB16I),N===e.INT&&(k=e.RGB32I)),v===e.RGBA_INTEGER&&(N===e.UNSIGNED_BYTE&&(k=e.RGBA8UI),N===e.UNSIGNED_SHORT&&(k=e.RGBA16UI),N===e.UNSIGNED_INT&&(k=e.RGBA32UI),N===e.BYTE&&(k=e.RGBA8I),N===e.SHORT&&(k=e.RGBA16I),N===e.INT&&(k=e.RGBA32I)),v===e.RGB&&(N===e.UNSIGNED_INT_5_9_9_9_REV&&(k=e.RGB9_E5),N===e.UNSIGNED_INT_10F_11F_11F_REV&&(k=e.R11F_G11F_B10F)),v===e.RGBA){const Ee=Y?ka:rt.getTransfer(z);N===e.FLOAT&&(k=e.RGBA32F),N===e.HALF_FLOAT&&(k=e.RGBA16F),N===e.UNSIGNED_BYTE&&(k=Ee===Qe?e.SRGB8_ALPHA8:e.RGBA8),N===e.UNSIGNED_SHORT_4_4_4_4&&(k=e.RGBA4),N===e.UNSIGNED_SHORT_5_5_5_1&&(k=e.RGB5_A1)}return(k===e.R16F||k===e.R32F||k===e.RG16F||k===e.RG32F||k===e.RGBA16F||k===e.RGBA32F)&&n.get("EXT_color_buffer_float"),k}function x(b,v){let N;return b?v===null||v===ii||v===ni?N=e.DEPTH24_STENCIL8:v===Mn?N=e.DEPTH32F_STENCIL8:v===Ai&&(N=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===ii||v===ni?N=e.DEPTH_COMPONENT24:v===Mn?N=e.DEPTH_COMPONENT32F:v===Ai&&(N=e.DEPTH_COMPONENT16),N}function w(b,v){return h(b)===!0||b.isFramebufferTexture&&b.minFilter!==xn&&b.minFilter!==qt?Math.log2(Math.max(v.width,v.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?v.mipmaps.length:1}function A(b){const v=b.target;v.removeEventListener("dispose",A),U(v),v.isVideoTexture&&d.delete(v)}function C(b){const v=b.target;v.removeEventListener("dispose",C),R(v)}function U(b){const v=i.get(b);if(v.__webglInit===void 0)return;const N=b.source,z=p.get(N);if(z){const Y=z[v.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&T(b),Object.keys(z).length===0&&p.delete(N)}i.remove(b)}function T(b){const v=i.get(b);e.deleteTexture(v.__webglTexture);const N=b.source,z=p.get(N);delete z[v.__cacheKey],a.memory.textures--}function R(b){const v=i.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),i.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(v.__webglFramebuffer[z]))for(let Y=0;Y<v.__webglFramebuffer[z].length;Y++)e.deleteFramebuffer(v.__webglFramebuffer[z][Y]);else e.deleteFramebuffer(v.__webglFramebuffer[z]);v.__webglDepthbuffer&&e.deleteRenderbuffer(v.__webglDepthbuffer[z])}else{if(Array.isArray(v.__webglFramebuffer))for(let z=0;z<v.__webglFramebuffer.length;z++)e.deleteFramebuffer(v.__webglFramebuffer[z]);else e.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&e.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&e.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let z=0;z<v.__webglColorRenderbuffer.length;z++)v.__webglColorRenderbuffer[z]&&e.deleteRenderbuffer(v.__webglColorRenderbuffer[z]);v.__webglDepthRenderbuffer&&e.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const N=b.textures;for(let z=0,Y=N.length;z<Y;z++){const k=i.get(N[z]);k.__webglTexture&&(e.deleteTexture(k.__webglTexture),a.memory.textures--),i.remove(N[z])}i.remove(b)}let L=0;function O(){L=0}function G(){const b=L;return b>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+r.maxTextures),L+=1,b}function W(b){const v=[];return v.push(b.wrapS),v.push(b.wrapT),v.push(b.wrapR||0),v.push(b.magFilter),v.push(b.minFilter),v.push(b.anisotropy),v.push(b.internalFormat),v.push(b.format),v.push(b.type),v.push(b.generateMipmaps),v.push(b.premultiplyAlpha),v.push(b.flipY),v.push(b.unpackAlignment),v.push(b.colorSpace),v.join()}function K(b,v){const N=i.get(b);if(b.isVideoTexture&&Ie(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&N.__version!==b.version){const z=b.image;if(z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(N,b,v);return}}else b.isExternalTexture&&(N.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,N.__webglTexture,e.TEXTURE0+v)}function V(b,v){const N=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&N.__version!==b.version){X(N,b,v);return}t.bindTexture(e.TEXTURE_2D_ARRAY,N.__webglTexture,e.TEXTURE0+v)}function J(b,v){const N=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&N.__version!==b.version){X(N,b,v);return}t.bindTexture(e.TEXTURE_3D,N.__webglTexture,e.TEXTURE0+v)}function H(b,v){const N=i.get(b);if(b.version>0&&N.__version!==b.version){j(N,b,v);return}t.bindTexture(e.TEXTURE_CUBE_MAP,N.__webglTexture,e.TEXTURE0+v)}const $={[un]:e.REPEAT,[ba]:e.CLAMP_TO_EDGE,[yr]:e.MIRRORED_REPEAT},le={[xn]:e.NEAREST,[wa]:e.NEAREST_MIPMAP_NEAREST,[Yn]:e.NEAREST_MIPMAP_LINEAR,[qt]:e.LINEAR,[vi]:e.LINEAR_MIPMAP_NEAREST,[sn]:e.LINEAR_MIPMAP_LINEAR},Te={[hc]:e.NEVER,[pc]:e.ALWAYS,[dc]:e.LESS,[Ca]:e.LEQUAL,[uc]:e.EQUAL,[fc]:e.GEQUAL,[lc]:e.GREATER,[cc]:e.NOTEQUAL};function Fe(b,v){if(v.type===Mn&&n.has("OES_texture_float_linear")===!1&&(v.magFilter===qt||v.magFilter===vi||v.magFilter===Yn||v.magFilter===sn||v.minFilter===qt||v.minFilter===vi||v.minFilter===Yn||v.minFilter===sn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(b,e.TEXTURE_WRAP_S,$[v.wrapS]),e.texParameteri(b,e.TEXTURE_WRAP_T,$[v.wrapT]),(b===e.TEXTURE_3D||b===e.TEXTURE_2D_ARRAY)&&e.texParameteri(b,e.TEXTURE_WRAP_R,$[v.wrapR]),e.texParameteri(b,e.TEXTURE_MAG_FILTER,le[v.magFilter]),e.texParameteri(b,e.TEXTURE_MIN_FILTER,le[v.minFilter]),v.compareFunction&&(e.texParameteri(b,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(b,e.TEXTURE_COMPARE_FUNC,Te[v.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===xn||v.minFilter!==Yn&&v.minFilter!==sn||v.type===Mn&&n.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const N=n.get("EXT_texture_filter_anisotropic");e.texParameterf(b,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function ze(b,v){let N=!1;b.__webglInit===void 0&&(b.__webglInit=!0,v.addEventListener("dispose",A));const z=v.source;let Y=p.get(z);Y===void 0&&(Y={},p.set(z,Y));const k=W(v);if(k!==b.__cacheKey){Y[k]===void 0&&(Y[k]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,N=!0),Y[k].usedTimes++;const Ee=Y[b.__cacheKey];Ee!==void 0&&(Y[b.__cacheKey].usedTimes--,Ee.usedTimes===0&&T(v)),b.__cacheKey=k,b.__webglTexture=Y[k].texture}return N}function Ye(b,v,N){return Math.floor(Math.floor(b/N)/v)}function Ke(b,v,N,z){const k=b.updateRanges;if(k.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,v.width,v.height,N,z,v.data);else{k.sort((ee,ce)=>ee.start-ce.start);let Ee=0;for(let ee=1;ee<k.length;ee++){const ce=k[Ee],be=k[ee],Se=ce.start+ce.count,ae=Ye(be.start,v.width,4),De=Ye(ce.start,v.width,4);be.start<=Se+1&&ae===De&&Ye(be.start+be.count-1,v.width,4)===ae?ce.count=Math.max(ce.count,be.start+be.count-ce.start):(++Ee,k[Ee]=be)}k.length=Ee+1;const ne=e.getParameter(e.UNPACK_ROW_LENGTH),ge=e.getParameter(e.UNPACK_SKIP_PIXELS),ve=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,v.width);for(let ee=0,ce=k.length;ee<ce;ee++){const be=k[ee],Se=Math.floor(be.start/4),ae=Math.ceil(be.count/4),De=Se%v.width,P=Math.floor(Se/v.width),te=ae,ie=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,De),e.pixelStorei(e.UNPACK_SKIP_ROWS,P),t.texSubImage2D(e.TEXTURE_2D,0,De,P,te,ie,N,z,v.data)}b.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,ne),e.pixelStorei(e.UNPACK_SKIP_PIXELS,ge),e.pixelStorei(e.UNPACK_SKIP_ROWS,ve)}}function X(b,v,N){let z=e.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(z=e.TEXTURE_2D_ARRAY),v.isData3DTexture&&(z=e.TEXTURE_3D);const Y=ze(b,v),k=v.source;t.bindTexture(z,b.__webglTexture,e.TEXTURE0+N);const Ee=i.get(k);if(k.version!==Ee.__version||Y===!0){t.activeTexture(e.TEXTURE0+N);const ne=rt.getPrimaries(rt.workingColorSpace),ge=v.colorSpace===an?null:rt.getPrimaries(v.colorSpace),ve=v.colorSpace===an||ne===ge?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let ee=m(v.image,!1,r.maxTextureSize);ee=ft(v,ee);const ce=o.convert(v.format,v.colorSpace),be=o.convert(v.type);let Se=S(v.internalFormat,ce,be,v.colorSpace,v.isVideoTexture);Fe(z,v);let ae;const De=v.mipmaps,P=v.isVideoTexture!==!0,te=Ee.__version===void 0||Y===!0,ie=k.dataReady,ue=w(v,ee);if(v.isDepthTexture)Se=x(v.format===Ti,v.type),te&&(P?t.texStorage2D(e.TEXTURE_2D,1,Se,ee.width,ee.height):t.texImage2D(e.TEXTURE_2D,0,Se,ee.width,ee.height,0,ce,be,null));else if(v.isDataTexture)if(De.length>0){P&&te&&t.texStorage2D(e.TEXTURE_2D,ue,Se,De[0].width,De[0].height);for(let Z=0,q=De.length;Z<q;Z++)ae=De[Z],P?ie&&t.texSubImage2D(e.TEXTURE_2D,Z,0,0,ae.width,ae.height,ce,be,ae.data):t.texImage2D(e.TEXTURE_2D,Z,Se,ae.width,ae.height,0,ce,be,ae.data);v.generateMipmaps=!1}else P?(te&&t.texStorage2D(e.TEXTURE_2D,ue,Se,ee.width,ee.height),ie&&Ke(v,ee,ce,be)):t.texImage2D(e.TEXTURE_2D,0,Se,ee.width,ee.height,0,ce,be,ee.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){P&&te&&t.texStorage3D(e.TEXTURE_2D_ARRAY,ue,Se,De[0].width,De[0].height,ee.depth);for(let Z=0,q=De.length;Z<q;Z++)if(ae=De[Z],v.format!==Qt)if(ce!==null)if(P){if(ie)if(v.layerUpdates.size>0){const he=yo(ae.width,ae.height,v.format,v.type);for(const Pe of v.layerUpdates){const je=ae.data.subarray(Pe*he/ae.data.BYTES_PER_ELEMENT,(Pe+1)*he/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,Pe,ae.width,ae.height,1,ce,je)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,0,ae.width,ae.height,ee.depth,ce,ae.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Z,Se,ae.width,ae.height,ee.depth,0,ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else P?ie&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,0,ae.width,ae.height,ee.depth,ce,be,ae.data):t.texImage3D(e.TEXTURE_2D_ARRAY,Z,Se,ae.width,ae.height,ee.depth,0,ce,be,ae.data)}else{P&&te&&t.texStorage2D(e.TEXTURE_2D,ue,Se,De[0].width,De[0].height);for(let Z=0,q=De.length;Z<q;Z++)ae=De[Z],v.format!==Qt?ce!==null?P?ie&&t.compressedTexSubImage2D(e.TEXTURE_2D,Z,0,0,ae.width,ae.height,ce,ae.data):t.compressedTexImage2D(e.TEXTURE_2D,Z,Se,ae.width,ae.height,0,ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):P?ie&&t.texSubImage2D(e.TEXTURE_2D,Z,0,0,ae.width,ae.height,ce,be,ae.data):t.texImage2D(e.TEXTURE_2D,Z,Se,ae.width,ae.height,0,ce,be,ae.data)}else if(v.isDataArrayTexture)if(P){if(te&&t.texStorage3D(e.TEXTURE_2D_ARRAY,ue,Se,ee.width,ee.height,ee.depth),ie)if(v.layerUpdates.size>0){const Z=yo(ee.width,ee.height,v.format,v.type);for(const q of v.layerUpdates){const he=ee.data.subarray(q*Z/ee.data.BYTES_PER_ELEMENT,(q+1)*Z/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,q,ee.width,ee.height,1,ce,be,he)}v.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ce,be,ee.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,Se,ee.width,ee.height,ee.depth,0,ce,be,ee.data);else if(v.isData3DTexture)P?(te&&t.texStorage3D(e.TEXTURE_3D,ue,Se,ee.width,ee.height,ee.depth),ie&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ce,be,ee.data)):t.texImage3D(e.TEXTURE_3D,0,Se,ee.width,ee.height,ee.depth,0,ce,be,ee.data);else if(v.isFramebufferTexture){if(te)if(P)t.texStorage2D(e.TEXTURE_2D,ue,Se,ee.width,ee.height);else{let Z=ee.width,q=ee.height;for(let he=0;he<ue;he++)t.texImage2D(e.TEXTURE_2D,he,Se,Z,q,0,ce,be,null),Z>>=1,q>>=1}}else if(De.length>0){if(P&&te){const Z=ot(De[0]);t.texStorage2D(e.TEXTURE_2D,ue,Se,Z.width,Z.height)}for(let Z=0,q=De.length;Z<q;Z++)ae=De[Z],P?ie&&t.texSubImage2D(e.TEXTURE_2D,Z,0,0,ce,be,ae):t.texImage2D(e.TEXTURE_2D,Z,Se,ce,be,ae);v.generateMipmaps=!1}else if(P){if(te){const Z=ot(ee);t.texStorage2D(e.TEXTURE_2D,ue,Se,Z.width,Z.height)}ie&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,ce,be,ee)}else t.texImage2D(e.TEXTURE_2D,0,Se,ce,be,ee);h(v)&&f(z),Ee.__version=k.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function j(b,v,N){if(v.image.length!==6)return;const z=ze(b,v),Y=v.source;t.bindTexture(e.TEXTURE_CUBE_MAP,b.__webglTexture,e.TEXTURE0+N);const k=i.get(Y);if(Y.version!==k.__version||z===!0){t.activeTexture(e.TEXTURE0+N);const Ee=rt.getPrimaries(rt.workingColorSpace),ne=v.colorSpace===an?null:rt.getPrimaries(v.colorSpace),ge=v.colorSpace===an||Ee===ne?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);const ve=v.isCompressedTexture||v.image[0].isCompressedTexture,ee=v.image[0]&&v.image[0].isDataTexture,ce=[];for(let q=0;q<6;q++)!ve&&!ee?ce[q]=m(v.image[q],!0,r.maxCubemapSize):ce[q]=ee?v.image[q].image:v.image[q],ce[q]=ft(v,ce[q]);const be=ce[0],Se=o.convert(v.format,v.colorSpace),ae=o.convert(v.type),De=S(v.internalFormat,Se,ae,v.colorSpace),P=v.isVideoTexture!==!0,te=k.__version===void 0||z===!0,ie=Y.dataReady;let ue=w(v,be);Fe(e.TEXTURE_CUBE_MAP,v);let Z;if(ve){P&&te&&t.texStorage2D(e.TEXTURE_CUBE_MAP,ue,De,be.width,be.height);for(let q=0;q<6;q++){Z=ce[q].mipmaps;for(let he=0;he<Z.length;he++){const Pe=Z[he];v.format!==Qt?Se!==null?P?ie&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,he,0,0,Pe.width,Pe.height,Se,Pe.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,he,De,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):P?ie&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,he,0,0,Pe.width,Pe.height,Se,ae,Pe.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,he,De,Pe.width,Pe.height,0,Se,ae,Pe.data)}}}else{if(Z=v.mipmaps,P&&te){Z.length>0&&ue++;const q=ot(ce[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,ue,De,q.width,q.height)}for(let q=0;q<6;q++)if(ee){P?ie&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,ce[q].width,ce[q].height,Se,ae,ce[q].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,De,ce[q].width,ce[q].height,0,Se,ae,ce[q].data);for(let he=0;he<Z.length;he++){const je=Z[he].image[q].image;P?ie&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,he+1,0,0,je.width,je.height,Se,ae,je.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,he+1,De,je.width,je.height,0,Se,ae,je.data)}}else{P?ie&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,Se,ae,ce[q]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,De,Se,ae,ce[q]);for(let he=0;he<Z.length;he++){const Pe=Z[he];P?ie&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,he+1,0,0,Se,ae,Pe.image[q]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,he+1,De,Se,ae,Pe.image[q])}}}h(v)&&f(e.TEXTURE_CUBE_MAP),k.__version=Y.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function de(b,v,N,z,Y,k){const Ee=o.convert(N.format,N.colorSpace),ne=o.convert(N.type),ge=S(N.internalFormat,Ee,ne,N.colorSpace),ve=i.get(v),ee=i.get(N);if(ee.__renderTarget=v,!ve.__hasExternalTextures){const ce=Math.max(1,v.width>>k),be=Math.max(1,v.height>>k);Y===e.TEXTURE_3D||Y===e.TEXTURE_2D_ARRAY?t.texImage3D(Y,k,ge,ce,be,v.depth,0,Ee,ne,null):t.texImage2D(Y,k,ge,ce,be,0,Ee,ne,null)}t.bindFramebuffer(e.FRAMEBUFFER,b),_e(v)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,z,Y,ee.__webglTexture,0,et(v)):(Y===e.TEXTURE_2D||Y>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,z,Y,ee.__webglTexture,k),t.bindFramebuffer(e.FRAMEBUFFER,null)}function Le(b,v,N){if(e.bindRenderbuffer(e.RENDERBUFFER,b),v.depthBuffer){const z=v.depthTexture,Y=z&&z.isDepthTexture?z.type:null,k=x(v.stencilBuffer,Y),Ee=v.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ne=et(v);_e(v)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ne,k,v.width,v.height):N?e.renderbufferStorageMultisample(e.RENDERBUFFER,ne,k,v.width,v.height):e.renderbufferStorage(e.RENDERBUFFER,k,v.width,v.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Ee,e.RENDERBUFFER,b)}else{const z=v.textures;for(let Y=0;Y<z.length;Y++){const k=z[Y],Ee=o.convert(k.format,k.colorSpace),ne=o.convert(k.type),ge=S(k.internalFormat,Ee,ne,k.colorSpace),ve=et(v);N&&_e(v)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve,ge,v.width,v.height):_e(v)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve,ge,v.width,v.height):e.renderbufferStorage(e.RENDERBUFFER,ge,v.width,v.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Me(b,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(e.FRAMEBUFFER,b),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const z=i.get(v.depthTexture);z.__renderTarget=v,(!z.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),K(v.depthTexture,0);const Y=z.__webglTexture,k=et(v);if(v.depthTexture.format===wr)_e(v)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,Y,0,k):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,Y,0);else if(v.depthTexture.format===Ti)_e(v)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,Y,0,k):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,Y,0);else throw new Error("Unknown depthTexture format")}function He(b){const v=i.get(b),N=b.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==b.depthTexture){const z=b.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),z){const Y=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,z.removeEventListener("dispose",Y)};z.addEventListener("dispose",Y),v.__depthDisposeCallback=Y}v.__boundDepthTexture=z}if(b.depthTexture&&!v.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");const z=b.texture.mipmaps;z&&z.length>0?Me(v.__webglFramebuffer[0],b):Me(v.__webglFramebuffer,b)}else if(N){v.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(t.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer[z]),v.__webglDepthbuffer[z]===void 0)v.__webglDepthbuffer[z]=e.createRenderbuffer(),Le(v.__webglDepthbuffer[z],b,!1);else{const Y=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,k=v.__webglDepthbuffer[z];e.bindRenderbuffer(e.RENDERBUFFER,k),e.framebufferRenderbuffer(e.FRAMEBUFFER,Y,e.RENDERBUFFER,k)}}else{const z=b.texture.mipmaps;if(z&&z.length>0?t.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=e.createRenderbuffer(),Le(v.__webglDepthbuffer,b,!1);else{const Y=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,k=v.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,k),e.framebufferRenderbuffer(e.FRAMEBUFFER,Y,e.RENDERBUFFER,k)}}t.bindFramebuffer(e.FRAMEBUFFER,null)}function _t(b,v,N){const z=i.get(b);v!==void 0&&de(z.__webglFramebuffer,b,b.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),N!==void 0&&He(b)}function y(b){const v=b.texture,N=i.get(b),z=i.get(v);b.addEventListener("dispose",C);const Y=b.textures,k=b.isWebGLCubeRenderTarget===!0,Ee=Y.length>1;if(Ee||(z.__webglTexture===void 0&&(z.__webglTexture=e.createTexture()),z.__version=v.version,a.memory.textures++),k){N.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(v.mipmaps&&v.mipmaps.length>0){N.__webglFramebuffer[ne]=[];for(let ge=0;ge<v.mipmaps.length;ge++)N.__webglFramebuffer[ne][ge]=e.createFramebuffer()}else N.__webglFramebuffer[ne]=e.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){N.__webglFramebuffer=[];for(let ne=0;ne<v.mipmaps.length;ne++)N.__webglFramebuffer[ne]=e.createFramebuffer()}else N.__webglFramebuffer=e.createFramebuffer();if(Ee)for(let ne=0,ge=Y.length;ne<ge;ne++){const ve=i.get(Y[ne]);ve.__webglTexture===void 0&&(ve.__webglTexture=e.createTexture(),a.memory.textures++)}if(b.samples>0&&_e(b)===!1){N.__webglMultisampledFramebuffer=e.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let ne=0;ne<Y.length;ne++){const ge=Y[ne];N.__webglColorRenderbuffer[ne]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,N.__webglColorRenderbuffer[ne]);const ve=o.convert(ge.format,ge.colorSpace),ee=o.convert(ge.type),ce=S(ge.internalFormat,ve,ee,ge.colorSpace,b.isXRRenderTarget===!0),be=et(b);e.renderbufferStorageMultisample(e.RENDERBUFFER,be,ce,b.width,b.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ne,e.RENDERBUFFER,N.__webglColorRenderbuffer[ne])}e.bindRenderbuffer(e.RENDERBUFFER,null),b.depthBuffer&&(N.__webglDepthRenderbuffer=e.createRenderbuffer(),Le(N.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(k){t.bindTexture(e.TEXTURE_CUBE_MAP,z.__webglTexture),Fe(e.TEXTURE_CUBE_MAP,v);for(let ne=0;ne<6;ne++)if(v.mipmaps&&v.mipmaps.length>0)for(let ge=0;ge<v.mipmaps.length;ge++)de(N.__webglFramebuffer[ne][ge],b,v,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ge);else de(N.__webglFramebuffer[ne],b,v,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);h(v)&&f(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let ne=0,ge=Y.length;ne<ge;ne++){const ve=Y[ne],ee=i.get(ve);let ce=e.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ce=b.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(ce,ee.__webglTexture),Fe(ce,ve),de(N.__webglFramebuffer,b,ve,e.COLOR_ATTACHMENT0+ne,ce,0),h(ve)&&f(ce)}t.unbindTexture()}else{let ne=e.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ne=b.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(ne,z.__webglTexture),Fe(ne,v),v.mipmaps&&v.mipmaps.length>0)for(let ge=0;ge<v.mipmaps.length;ge++)de(N.__webglFramebuffer[ge],b,v,e.COLOR_ATTACHMENT0,ne,ge);else de(N.__webglFramebuffer,b,v,e.COLOR_ATTACHMENT0,ne,0);h(v)&&f(ne),t.unbindTexture()}b.depthBuffer&&He(b)}function Je(b){const v=b.textures;for(let N=0,z=v.length;N<z;N++){const Y=v[N];if(h(Y)){const k=M(b),Ee=i.get(Y).__webglTexture;t.bindTexture(k,Ee),f(k),t.unbindTexture()}}}const Ue=[],Ce=[];function me(b){if(b.samples>0){if(_e(b)===!1){const v=b.textures,N=b.width,z=b.height;let Y=e.COLOR_BUFFER_BIT;const k=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ee=i.get(b),ne=v.length>1;if(ne)for(let ve=0;ve<v.length;ve++)t.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ve,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ve,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);const ge=b.texture.mipmaps;ge&&ge.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let ve=0;ve<v.length;ve++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(Y|=e.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(Y|=e.STENCIL_BUFFER_BIT)),ne){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Ee.__webglColorRenderbuffer[ve]);const ee=i.get(v[ve]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ee,0)}e.blitFramebuffer(0,0,N,z,0,0,N,z,Y,e.NEAREST),c===!0&&(Ue.length=0,Ce.length=0,Ue.push(e.COLOR_ATTACHMENT0+ve),b.depthBuffer&&b.resolveDepthBuffer===!1&&(Ue.push(k),Ce.push(k),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Ce)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ue))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ne)for(let ve=0;ve<v.length;ve++){t.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ve,e.RENDERBUFFER,Ee.__webglColorRenderbuffer[ve]);const ee=i.get(v[ve]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ve,e.TEXTURE_2D,ee,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&c){const v=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[v])}}}function et(b){return Math.min(r.maxSamples,b.samples)}function _e(b){const v=i.get(b);return b.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ie(b){const v=a.render.frame;d.get(b)!==v&&(d.set(b,v),b.update())}function ft(b,v){const N=b.colorSpace,z=b.format,Y=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||N!==Ct&&N!==an&&(rt.getTransfer(N)===Qe?(z!==Qt||Y!==bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),v}function ot(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(l.width=b.naturalWidth||b.width,l.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(l.width=b.displayWidth,l.height=b.displayHeight):(l.width=b.width,l.height=b.height),l}this.allocateTextureUnit=G,this.resetTextureUnits=O,this.setTexture2D=K,this.setTexture2DArray=V,this.setTexture3D=J,this.setTextureCube=H,this.rebindTextures=_t,this.setupRenderTarget=y,this.updateRenderTargetMipmap=Je,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=de,this.useMultisampledRTT=_e}function $p(e,n){function t(i,r=an){let o;const a=rt.getTransfer(r);if(i===bn)return e.UNSIGNED_BYTE;if(i===La)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Pa)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Sc)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Ec)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Mc)return e.BYTE;if(i===xc)return e.SHORT;if(i===Ai)return e.UNSIGNED_SHORT;if(i===Da)return e.INT;if(i===ii)return e.UNSIGNED_INT;if(i===Mn)return e.FLOAT;if(i===wi)return e.HALF_FLOAT;if(i===Tc)return e.ALPHA;if(i===Rc)return e.RGB;if(i===Qt)return e.RGBA;if(i===wr)return e.DEPTH_COMPONENT;if(i===Ti)return e.DEPTH_STENCIL;if(i===Ac)return e.RED;if(i===Ia)return e.RED_INTEGER;if(i===bc)return e.RG;if(i===Na)return e.RG_INTEGER;if(i===Oa)return e.RGBA_INTEGER;if(i===Gi||i===Hi||i===ki||i===Vi)if(a===Qe)if(o=n.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Gi)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Hi)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ki)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Vi)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=n.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Gi)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Hi)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ki)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Vi)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===$r||i===Zr||i===Qr||i===Jr)if(o=n.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===$r)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Zr)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Qr)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Jr)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===eo||i===to||i===no)if(o=n.get("WEBGL_compressed_texture_etc"),o!==null){if(i===eo||i===to)return a===Qe?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===no)return a===Qe?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===io||i===ro||i===oo||i===ao||i===so||i===co||i===lo||i===fo||i===uo||i===po||i===ho||i===mo||i===_o||i===go)if(o=n.get("WEBGL_compressed_texture_astc"),o!==null){if(i===io)return a===Qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ro)return a===Qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===oo)return a===Qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ao)return a===Qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===so)return a===Qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===co)return a===Qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===lo)return a===Qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===fo)return a===Qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===uo)return a===Qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===po)return a===Qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ho)return a===Qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===mo)return a===Qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_o)return a===Qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===go)return a===Qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===vo||i===So||i===Eo)if(o=n.get("EXT_texture_compression_bptc"),o!==null){if(i===vo)return a===Qe?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===So)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Eo)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Mo||i===xo||i===To||i===Ro)if(o=n.get("EXT_texture_compression_rgtc"),o!==null){if(i===Mo)return o.COMPRESSED_RED_RGTC1_EXT;if(i===xo)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===To)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ro)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ni?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const Zp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qp=`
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

}`;class Jp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new Ua(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new Ht({vertexShader:Zp,fragmentShader:Qp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new tn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class eh extends Vs{constructor(n,t){super();const i=this;let r=null,o=1,a=null,s="local-floor",c=1,l=null,d=null,u=null,p=null,_=null,g=null;const m=typeof XRWebGLBinding<"u",h=new Jp,f={},M=t.getContextAttributes();let S=null,x=null;const w=[],A=[],C=new st;let U=null;const T=new ln;T.viewport=new Tt;const R=new ln;R.viewport=new Tt;const L=[T,R],O=new zs;let G=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let j=w[X];return j===void 0&&(j=new Bi,w[X]=j),j.getTargetRaySpace()},this.getControllerGrip=function(X){let j=w[X];return j===void 0&&(j=new Bi,w[X]=j),j.getGripSpace()},this.getHand=function(X){let j=w[X];return j===void 0&&(j=new Bi,w[X]=j),j.getHandSpace()};function K(X){const j=A.indexOf(X.inputSource);if(j===-1)return;const de=w[j];de!==void 0&&(de.update(X.inputSource,X.frame,l||a),de.dispatchEvent({type:X.type,data:X.inputSource}))}function V(){r.removeEventListener("select",K),r.removeEventListener("selectstart",K),r.removeEventListener("selectend",K),r.removeEventListener("squeeze",K),r.removeEventListener("squeezestart",K),r.removeEventListener("squeezeend",K),r.removeEventListener("end",V),r.removeEventListener("inputsourceschange",J);for(let X=0;X<w.length;X++){const j=A[X];j!==null&&(A[X]=null,w[X].disconnect(j))}G=null,W=null,h.reset();for(const X in f)delete f[X];n.setRenderTarget(S),_=null,p=null,u=null,r=null,x=null,Ke.stop(),i.isPresenting=!1,n.setPixelRatio(U),n.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){s=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return p!==null?p:_},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(S=n.getRenderTarget(),r.addEventListener("select",K),r.addEventListener("selectstart",K),r.addEventListener("selectend",K),r.addEventListener("squeeze",K),r.addEventListener("squeezestart",K),r.addEventListener("squeezeend",K),r.addEventListener("end",V),r.addEventListener("inputsourceschange",J),M.xrCompatible!==!0&&await t.makeXRCompatible(),U=n.getPixelRatio(),n.getSize(C),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,Le=null,Me=null;M.depth&&(Me=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=M.stencil?Ti:wr,Le=M.stencil?ni:ii);const He={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:o};u=this.getBinding(),p=u.createProjectionLayer(He),r.updateRenderState({layers:[p]}),n.setPixelRatio(1),n.setSize(p.textureWidth,p.textureHeight,!1),x=new An(p.textureWidth,p.textureHeight,{format:Qt,type:bn,depthTexture:new Cr(p.textureWidth,p.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:M.stencil,colorSpace:n.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const de={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:o};_=new XRWebGLLayer(r,t,de),r.updateRenderState({baseLayer:_}),n.setPixelRatio(1),n.setSize(_.framebufferWidth,_.framebufferHeight,!1),x=new An(_.framebufferWidth,_.framebufferHeight,{format:Qt,type:bn,colorSpace:n.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(s),Ke.setContext(r),Ke.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function J(X){for(let j=0;j<X.removed.length;j++){const de=X.removed[j],Le=A.indexOf(de);Le>=0&&(A[Le]=null,w[Le].disconnect(de))}for(let j=0;j<X.added.length;j++){const de=X.added[j];let Le=A.indexOf(de);if(Le===-1){for(let He=0;He<w.length;He++)if(He>=A.length){A.push(de),Le=He;break}else if(A[He]===null){A[He]=de,Le=He;break}if(Le===-1)break}const Me=w[Le];Me&&Me.connect(de)}}const H=new re,$=new re;function le(X,j,de){H.setFromMatrixPosition(j.matrixWorld),$.setFromMatrixPosition(de.matrixWorld);const Le=H.distanceTo($),Me=j.projectionMatrix.elements,He=de.projectionMatrix.elements,_t=Me[14]/(Me[10]-1),y=Me[14]/(Me[10]+1),Je=(Me[9]+1)/Me[5],Ue=(Me[9]-1)/Me[5],Ce=(Me[8]-1)/Me[0],me=(He[8]+1)/He[0],et=_t*Ce,_e=_t*me,Ie=Le/(-Ce+me),ft=Ie*-Ce;if(j.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(ft),X.translateZ(Ie),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Me[10]===-1)X.projectionMatrix.copy(j.projectionMatrix),X.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const ot=_t+Ie,b=y+Ie,v=et-ft,N=_e+(Le-ft),z=Je*y/b*ot,Y=Ue*y/b*ot;X.projectionMatrix.makePerspective(v,N,z,Y,ot,b),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function Te(X,j){j===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(j.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let j=X.near,de=X.far;h.texture!==null&&(h.depthNear>0&&(j=h.depthNear),h.depthFar>0&&(de=h.depthFar)),O.near=R.near=T.near=j,O.far=R.far=T.far=de,(G!==O.near||W!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),G=O.near,W=O.far),O.layers.mask=X.layers.mask|6,T.layers.mask=O.layers.mask&3,R.layers.mask=O.layers.mask&5;const Le=X.parent,Me=O.cameras;Te(O,Le);for(let He=0;He<Me.length;He++)Te(Me[He],Le);Me.length===2?le(O,T,R):O.projectionMatrix.copy(T.projectionMatrix),Fe(X,O,Le)};function Fe(X,j,de){de===null?X.matrix.copy(j.matrixWorld):(X.matrix.copy(de.matrixWorld),X.matrix.invert(),X.matrix.multiply(j.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(j.projectionMatrix),X.projectionMatrixInverse.copy(j.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Ws*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(p===null&&_===null))return c},this.setFoveation=function(X){c=X,p!==null&&(p.fixedFoveation=X),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=X)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(X){return f[X]};let ze=null;function Ye(X,j){if(d=j.getViewerPose(l||a),g=j,d!==null){const de=d.views;_!==null&&(n.setRenderTargetFramebuffer(x,_.framebuffer),n.setRenderTarget(x));let Le=!1;de.length!==O.cameras.length&&(O.cameras.length=0,Le=!0);for(let y=0;y<de.length;y++){const Je=de[y];let Ue=null;if(_!==null)Ue=_.getViewport(Je);else{const me=u.getViewSubImage(p,Je);Ue=me.viewport,y===0&&(n.setRenderTargetTextures(x,me.colorTexture,me.depthStencilTexture),n.setRenderTarget(x))}let Ce=L[y];Ce===void 0&&(Ce=new ln,Ce.layers.enable(y),Ce.viewport=new Tt,L[y]=Ce),Ce.matrix.fromArray(Je.transform.matrix),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.projectionMatrix.fromArray(Je.projectionMatrix),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),Ce.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),y===0&&(O.matrix.copy(Ce.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Le===!0&&O.cameras.push(Ce)}const Me=r.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&m){u=i.getBinding();const y=u.getDepthInformation(de[0]);y&&y.isValid&&y.texture&&h.init(y,r.renderState)}if(Me&&Me.includes("camera-access")&&m){n.state.unbindTexture(),u=i.getBinding();for(let y=0;y<de.length;y++){const Je=de[y].camera;if(Je){let Ue=f[Je];Ue||(Ue=new Ua,f[Je]=Ue);const Ce=u.getCameraImage(Je);Ue.sourceTexture=Ce}}}}for(let de=0;de<w.length;de++){const Le=A[de],Me=w[de];Le!==null&&Me!==void 0&&Me.update(Le,j,l||a)}ze&&ze(X,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),g=null}const Ke=new ts;Ke.setAnimationLoop(Ye),this.setAnimationLoop=function(X){ze=X},this.dispose=function(){}}}const gn=new Ha,th=new Yt;function nh(e,n){function t(h,f){h.matrixAutoUpdate===!0&&h.updateMatrix(),f.value.copy(h.matrix)}function i(h,f){f.color.getRGB(h.fogColor.value,Ga(e)),f.isFog?(h.fogNear.value=f.near,h.fogFar.value=f.far):f.isFogExp2&&(h.fogDensity.value=f.density)}function r(h,f,M,S,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?o(h,f):f.isMeshToonMaterial?(o(h,f),u(h,f)):f.isMeshPhongMaterial?(o(h,f),d(h,f)):f.isMeshStandardMaterial?(o(h,f),p(h,f),f.isMeshPhysicalMaterial&&_(h,f,x)):f.isMeshMatcapMaterial?(o(h,f),g(h,f)):f.isMeshDepthMaterial?o(h,f):f.isMeshDistanceMaterial?(o(h,f),m(h,f)):f.isMeshNormalMaterial?o(h,f):f.isLineBasicMaterial?(a(h,f),f.isLineDashedMaterial&&s(h,f)):f.isPointsMaterial?c(h,f,M,S):f.isSpriteMaterial?l(h,f):f.isShadowMaterial?(h.color.value.copy(f.color),h.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function o(h,f){h.opacity.value=f.opacity,f.color&&h.diffuse.value.copy(f.color),f.emissive&&h.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(h.map.value=f.map,t(f.map,h.mapTransform)),f.alphaMap&&(h.alphaMap.value=f.alphaMap,t(f.alphaMap,h.alphaMapTransform)),f.bumpMap&&(h.bumpMap.value=f.bumpMap,t(f.bumpMap,h.bumpMapTransform),h.bumpScale.value=f.bumpScale,f.side===wt&&(h.bumpScale.value*=-1)),f.normalMap&&(h.normalMap.value=f.normalMap,t(f.normalMap,h.normalMapTransform),h.normalScale.value.copy(f.normalScale),f.side===wt&&h.normalScale.value.negate()),f.displacementMap&&(h.displacementMap.value=f.displacementMap,t(f.displacementMap,h.displacementMapTransform),h.displacementScale.value=f.displacementScale,h.displacementBias.value=f.displacementBias),f.emissiveMap&&(h.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,h.emissiveMapTransform)),f.specularMap&&(h.specularMap.value=f.specularMap,t(f.specularMap,h.specularMapTransform)),f.alphaTest>0&&(h.alphaTest.value=f.alphaTest);const M=n.get(f),S=M.envMap,x=M.envMapRotation;S&&(h.envMap.value=S,gn.copy(x),gn.x*=-1,gn.y*=-1,gn.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(gn.y*=-1,gn.z*=-1),h.envMapRotation.value.setFromMatrix4(th.makeRotationFromEuler(gn)),h.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.reflectivity.value=f.reflectivity,h.ior.value=f.ior,h.refractionRatio.value=f.refractionRatio),f.lightMap&&(h.lightMap.value=f.lightMap,h.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,h.lightMapTransform)),f.aoMap&&(h.aoMap.value=f.aoMap,h.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,h.aoMapTransform))}function a(h,f){h.diffuse.value.copy(f.color),h.opacity.value=f.opacity,f.map&&(h.map.value=f.map,t(f.map,h.mapTransform))}function s(h,f){h.dashSize.value=f.dashSize,h.totalSize.value=f.dashSize+f.gapSize,h.scale.value=f.scale}function c(h,f,M,S){h.diffuse.value.copy(f.color),h.opacity.value=f.opacity,h.size.value=f.size*M,h.scale.value=S*.5,f.map&&(h.map.value=f.map,t(f.map,h.uvTransform)),f.alphaMap&&(h.alphaMap.value=f.alphaMap,t(f.alphaMap,h.alphaMapTransform)),f.alphaTest>0&&(h.alphaTest.value=f.alphaTest)}function l(h,f){h.diffuse.value.copy(f.color),h.opacity.value=f.opacity,h.rotation.value=f.rotation,f.map&&(h.map.value=f.map,t(f.map,h.mapTransform)),f.alphaMap&&(h.alphaMap.value=f.alphaMap,t(f.alphaMap,h.alphaMapTransform)),f.alphaTest>0&&(h.alphaTest.value=f.alphaTest)}function d(h,f){h.specular.value.copy(f.specular),h.shininess.value=Math.max(f.shininess,1e-4)}function u(h,f){f.gradientMap&&(h.gradientMap.value=f.gradientMap)}function p(h,f){h.metalness.value=f.metalness,f.metalnessMap&&(h.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,h.metalnessMapTransform)),h.roughness.value=f.roughness,f.roughnessMap&&(h.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,h.roughnessMapTransform)),f.envMap&&(h.envMapIntensity.value=f.envMapIntensity)}function _(h,f,M){h.ior.value=f.ior,f.sheen>0&&(h.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),h.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(h.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,h.sheenColorMapTransform)),f.sheenRoughnessMap&&(h.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,h.sheenRoughnessMapTransform))),f.clearcoat>0&&(h.clearcoat.value=f.clearcoat,h.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(h.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,h.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(h.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===wt&&h.clearcoatNormalScale.value.negate())),f.dispersion>0&&(h.dispersion.value=f.dispersion),f.iridescence>0&&(h.iridescence.value=f.iridescence,h.iridescenceIOR.value=f.iridescenceIOR,h.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(h.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,h.iridescenceMapTransform)),f.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),f.transmission>0&&(h.transmission.value=f.transmission,h.transmissionSamplerMap.value=M.texture,h.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(h.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,h.transmissionMapTransform)),h.thickness.value=f.thickness,f.thicknessMap&&(h.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=f.attenuationDistance,h.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(h.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(h.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=f.specularIntensity,h.specularColor.value.copy(f.specularColor),f.specularColorMap&&(h.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,h.specularColorMapTransform)),f.specularIntensityMap&&(h.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,h.specularIntensityMapTransform))}function g(h,f){f.matcap&&(h.matcap.value=f.matcap)}function m(h,f){const M=n.get(f).light;h.referencePosition.value.setFromMatrixPosition(M.matrixWorld),h.nearDistance.value=M.shadow.camera.near,h.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function ih(e,n,t,i){let r={},o={},a=[];const s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,S){const x=S.program;i.uniformBlockBinding(M,x)}function l(M,S){let x=r[M.id];x===void 0&&(g(M),x=d(M),r[M.id]=x,M.addEventListener("dispose",h));const w=S.program;i.updateUBOMapping(M,w);const A=n.render.frame;o[M.id]!==A&&(p(M),o[M.id]=A)}function d(M){const S=u();M.__bindingPointIndex=S;const x=e.createBuffer(),w=M.__size,A=M.usage;return e.bindBuffer(e.UNIFORM_BUFFER,x),e.bufferData(e.UNIFORM_BUFFER,w,A),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,S,x),x}function u(){for(let M=0;M<s;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(M){const S=r[M.id],x=M.uniforms,w=M.__cache;e.bindBuffer(e.UNIFORM_BUFFER,S);for(let A=0,C=x.length;A<C;A++){const U=Array.isArray(x[A])?x[A]:[x[A]];for(let T=0,R=U.length;T<R;T++){const L=U[T];if(_(L,A,T,w)===!0){const O=L.__offset,G=Array.isArray(L.value)?L.value:[L.value];let W=0;for(let K=0;K<G.length;K++){const V=G[K],J=m(V);typeof V=="number"||typeof V=="boolean"?(L.__data[0]=V,e.bufferSubData(e.UNIFORM_BUFFER,O+W,L.__data)):V.isMatrix3?(L.__data[0]=V.elements[0],L.__data[1]=V.elements[1],L.__data[2]=V.elements[2],L.__data[3]=0,L.__data[4]=V.elements[3],L.__data[5]=V.elements[4],L.__data[6]=V.elements[5],L.__data[7]=0,L.__data[8]=V.elements[6],L.__data[9]=V.elements[7],L.__data[10]=V.elements[8],L.__data[11]=0):(V.toArray(L.__data,W),W+=J.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,O,L.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function _(M,S,x,w){const A=M.value,C=S+"_"+x;if(w[C]===void 0)return typeof A=="number"||typeof A=="boolean"?w[C]=A:w[C]=A.clone(),!0;{const U=w[C];if(typeof A=="number"||typeof A=="boolean"){if(U!==A)return w[C]=A,!0}else if(U.equals(A)===!1)return U.copy(A),!0}return!1}function g(M){const S=M.uniforms;let x=0;const w=16;for(let C=0,U=S.length;C<U;C++){const T=Array.isArray(S[C])?S[C]:[S[C]];for(let R=0,L=T.length;R<L;R++){const O=T[R],G=Array.isArray(O.value)?O.value:[O.value];for(let W=0,K=G.length;W<K;W++){const V=G[W],J=m(V),H=x%w,$=H%J.boundary,le=H+$;x+=$,le!==0&&w-le<J.storage&&(x+=w-le),O.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=x,x+=J.storage}}}const A=x%w;return A>0&&(x+=w-A),M.__size=x,M.__cache={},this}function m(M){const S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function h(M){const S=M.target;S.removeEventListener("dispose",h);const x=a.indexOf(S.__bindingPointIndex);a.splice(x,1),e.deleteBuffer(r[S.id]),delete r[S.id],delete o[S.id]}function f(){for(const M in r)e.deleteBuffer(r[M]);a=[],r={},o={}}return{bind:c,update:l,dispose:f}}class rh{constructor(n={}){const{canvas:t=Gs(),context:i=null,depth:r=!0,stencil:o=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1}=n;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=a;const g=new Uint32Array(4),m=new Int32Array(4);let h=null,f=null;const M=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let w=!1;this._outputColorSpace=en;let A=0,C=0,U=null,T=-1,R=null;const L=new Tt,O=new Tt;let G=null;const W=new Oe(0);let K=0,V=t.width,J=t.height,H=1,$=null,le=null;const Te=new Tt(0,0,V,J),Fe=new Tt(0,0,V,J);let ze=!1;const Ye=new Aa;let Ke=!1,X=!1;const j=new Yt,de=new re,Le=new Tt,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let He=!1;function _t(){return U===null?H:1}let y=i;function Je(E,D){return t.getContext(E,D)}try{const E={alpha:!0,depth:r,stencil:o,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Hs}`),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",ue,!1),t.addEventListener("webglcontextcreationerror",Z,!1),y===null){const D="webgl2";if(y=Je(D,E),y===null)throw Je(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Ue,Ce,me,et,_e,Ie,ft,ot,b,v,N,z,Y,k,Ee,ne,ge,ve,ee,ce,be,Se,ae,De;function P(){Ue=new hd(y),Ue.init(),Se=new $p(y,Ue),Ce=new sd(y,Ue,n,Se),me=new Yp(y,Ue),Ce.reversedDepthBuffer&&p&&me.buffers.depth.setReversed(!0),et=new gd(y),_e=new Np,Ie=new jp(y,Ue,me,_e,Ce,Se,et),ft=new ld(x),ot=new pd(x),b=new xl(y),ae=new od(y,b),v=new md(y,b,et,ae),N=new Sd(y,v,b,et),ee=new vd(y,Ce,Ie),ne=new cd(_e),z=new Ip(x,ft,ot,Ue,Ce,ae,ne),Y=new nh(x,_e),k=new Fp,Ee=new zp(Ue),ve=new rd(x,ft,ot,me,N,_,c),ge=new Kp(x,N,Ce),De=new ih(y,et,Ce,me),ce=new ad(y,Ue,et),be=new _d(y,Ue,et),et.programs=z.programs,x.capabilities=Ce,x.extensions=Ue,x.properties=_e,x.renderLists=k,x.shadowMap=ge,x.state=me,x.info=et}P();const te=new eh(x,y);this.xr=te,this.getContext=function(){return y},this.getContextAttributes=function(){return y.getContextAttributes()},this.forceContextLoss=function(){const E=Ue.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Ue.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(E){E!==void 0&&(H=E,this.setSize(V,J,!1))},this.getSize=function(E){return E.set(V,J)},this.setSize=function(E,D,F=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=E,J=D,t.width=Math.floor(E*H),t.height=Math.floor(D*H),F===!0&&(t.style.width=E+"px",t.style.height=D+"px"),this.setViewport(0,0,E,D)},this.getDrawingBufferSize=function(E){return E.set(V*H,J*H).floor()},this.setDrawingBufferSize=function(E,D,F){V=E,J=D,H=F,t.width=Math.floor(E*F),t.height=Math.floor(D*F),this.setViewport(0,0,E,D)},this.getCurrentViewport=function(E){return E.copy(L)},this.getViewport=function(E){return E.copy(Te)},this.setViewport=function(E,D,F,B){E.isVector4?Te.set(E.x,E.y,E.z,E.w):Te.set(E,D,F,B),me.viewport(L.copy(Te).multiplyScalar(H).round())},this.getScissor=function(E){return E.copy(Fe)},this.setScissor=function(E,D,F,B){E.isVector4?Fe.set(E.x,E.y,E.z,E.w):Fe.set(E,D,F,B),me.scissor(O.copy(Fe).multiplyScalar(H).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(E){me.setScissorTest(ze=E)},this.setOpaqueSort=function(E){$=E},this.setTransparentSort=function(E){le=E},this.getClearColor=function(E){return E.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor(...arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha(...arguments)},this.clear=function(E=!0,D=!0,F=!0){let B=0;if(E){let I=!1;if(U!==null){const Q=U.texture.format;I=Q===Oa||Q===Na||Q===Ia}if(I){const Q=U.texture.type,se=Q===bn||Q===ii||Q===Ai||Q===ni||Q===La||Q===Pa,pe=ve.getClearColor(),fe=ve.getClearAlpha(),Ae=pe.r,ye=pe.g,xe=pe.b;se?(g[0]=Ae,g[1]=ye,g[2]=xe,g[3]=fe,y.clearBufferuiv(y.COLOR,0,g)):(m[0]=Ae,m[1]=ye,m[2]=xe,m[3]=fe,y.clearBufferiv(y.COLOR,0,m))}else B|=y.COLOR_BUFFER_BIT}D&&(B|=y.DEPTH_BUFFER_BIT),F&&(B|=y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),y.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",ue,!1),t.removeEventListener("webglcontextcreationerror",Z,!1),ve.dispose(),k.dispose(),Ee.dispose(),_e.dispose(),ft.dispose(),ot.dispose(),N.dispose(),ae.dispose(),De.dispose(),z.dispose(),te.dispose(),te.removeEventListener("sessionstart",Vt),te.removeEventListener("sessionend",zr),hn.stop()};function ie(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function ue(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const E=et.autoReset,D=ge.enabled,F=ge.autoUpdate,B=ge.needsUpdate,I=ge.type;P(),et.autoReset=E,ge.enabled=D,ge.autoUpdate=F,ge.needsUpdate=B,ge.type=I}function Z(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function q(E){const D=E.target;D.removeEventListener("dispose",q),he(D)}function he(E){Pe(E),_e.remove(E)}function Pe(E){const D=_e.get(E).programs;D!==void 0&&(D.forEach(function(F){z.releaseProgram(F)}),E.isShaderMaterial&&z.releaseShaderCache(E))}this.renderBufferDirect=function(E,D,F,B,I,Q){D===null&&(D=Me);const se=I.isMesh&&I.matrixWorld.determinant()<0,pe=Ds(E,D,F,B,I);me.setMaterial(B,se);let fe=F.index,Ae=1;if(B.wireframe===!0){if(fe=v.getWireframeAttribute(F),fe===void 0)return;Ae=2}const ye=F.drawRange,xe=F.attributes.position;let Ge=ye.start*Ae,Xe=(ye.start+ye.count)*Ae;Q!==null&&(Ge=Math.max(Ge,Q.start*Ae),Xe=Math.min(Xe,(Q.start+Q.count)*Ae)),fe!==null?(Ge=Math.max(Ge,0),Xe=Math.min(Xe,fe.count)):xe!=null&&(Ge=Math.max(Ge,0),Xe=Math.min(Xe,xe.count));const it=Xe-Ge;if(it<0||it===1/0)return;ae.setup(I,B,pe,F,fe);let $e,qe=ce;if(fe!==null&&($e=b.get(fe),qe=be,qe.setIndex($e)),I.isMesh)B.wireframe===!0?(me.setLineWidth(B.wireframeLinewidth*_t()),qe.setMode(y.LINES)):qe.setMode(y.TRIANGLES);else if(I.isLine){let Re=B.linewidth;Re===void 0&&(Re=1),me.setLineWidth(Re*_t()),I.isLineSegments?qe.setMode(y.LINES):I.isLineLoop?qe.setMode(y.LINE_LOOP):qe.setMode(y.LINE_STRIP)}else I.isPoints?qe.setMode(y.POINTS):I.isSprite&&qe.setMode(y.TRIANGLES);if(I.isBatchedMesh)if(I._multiDrawInstances!==null)or("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),qe.renderMultiDrawInstances(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount,I._multiDrawInstances);else if(Ue.get("WEBGL_multi_draw"))qe.renderMultiDraw(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount);else{const Re=I._multiDrawStarts,tt=I._multiDrawCounts,ke=I._multiDrawCount,Rt=fe?b.get(fe).bytesPerElement:1,Ln=_e.get(B).currentProgram.getUniforms();for(let At=0;At<ke;At++)Ln.setValue(y,"_gl_DrawID",At),qe.render(Re[At]/Rt,tt[At])}else if(I.isInstancedMesh)qe.renderInstances(Ge,it,I.count);else if(F.isInstancedBufferGeometry){const Re=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,tt=Math.min(F.instanceCount,Re);qe.renderInstances(Ge,it,tt)}else qe.render(Ge,it)};function je(E,D,F){E.transparent===!0&&E.side===Nt&&E.forceSinglePass===!1?(E.side=wt,E.needsUpdate=!0,ci(E,D,F),E.side=Bn,E.needsUpdate=!0,ci(E,D,F),E.side=Nt):ci(E,D,F)}this.compile=function(E,D,F=null){F===null&&(F=E),f=Ee.get(F),f.init(D),S.push(f),F.traverseVisible(function(I){I.isLight&&I.layers.test(D.layers)&&(f.pushLight(I),I.castShadow&&f.pushShadow(I))}),E!==F&&E.traverseVisible(function(I){I.isLight&&I.layers.test(D.layers)&&(f.pushLight(I),I.castShadow&&f.pushShadow(I))}),f.setupLights();const B=new Set;return E.traverse(function(I){if(!(I.isMesh||I.isPoints||I.isLine||I.isSprite))return;const Q=I.material;if(Q)if(Array.isArray(Q))for(let se=0;se<Q.length;se++){const pe=Q[se];je(pe,F,I),B.add(pe)}else je(Q,F,I),B.add(Q)}),f=S.pop(),B},this.compileAsync=function(E,D,F=null){const B=this.compile(E,D,F);return new Promise(I=>{function Q(){if(B.forEach(function(se){_e.get(se).currentProgram.isReady()&&B.delete(se)}),B.size===0){I(E);return}setTimeout(Q,10)}Ue.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let We=null;function $t(E){We&&We(E)}function Vt(){hn.stop()}function zr(){hn.start()}const hn=new ts;hn.setAnimationLoop($t),typeof self<"u"&&hn.setContext(self),this.setAnimationLoop=function(E){We=E,te.setAnimationLoop(E),E===null?hn.stop():hn.start()},te.addEventListener("sessionstart",Vt),te.addEventListener("sessionend",zr),this.render=function(E,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(D),D=te.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,D,U),f=Ee.get(E,S.length),f.init(D),S.push(f),j.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),Ye.setFromProjectionMatrix(j,jr,D.reversedDepth),X=this.localClippingEnabled,Ke=ne.init(this.clippingPlanes,X),h=k.get(E,M.length),h.init(),M.push(h),te.enabled===!0&&te.isPresenting===!0){const Q=x.xr.getDepthSensingMesh();Q!==null&&Oi(Q,D,-1/0,x.sortObjects)}Oi(E,D,0,x.sortObjects),h.finish(),x.sortObjects===!0&&h.sort($,le),He=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,He&&ve.addToRenderList(h,E),this.info.render.frame++,Ke===!0&&ne.beginShadows();const F=f.state.shadowsArray;ge.render(F,E,D),Ke===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();const B=h.opaque,I=h.transmissive;if(f.setupLights(),D.isArrayCamera){const Q=D.cameras;if(I.length>0)for(let se=0,pe=Q.length;se<pe;se++){const fe=Q[se];Xr(B,I,E,fe)}He&&ve.render(E);for(let se=0,pe=Q.length;se<pe;se++){const fe=Q[se];Wr(h,E,fe,fe.viewport)}}else I.length>0&&Xr(B,I,E,D),He&&ve.render(E),Wr(h,E,D);U!==null&&C===0&&(Ie.updateMultisampleRenderTarget(U),Ie.updateRenderTargetMipmap(U)),E.isScene===!0&&E.onAfterRender(x,E,D),ae.resetDefaultState(),T=-1,R=null,S.pop(),S.length>0?(f=S[S.length-1],Ke===!0&&ne.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,M.pop(),M.length>0?h=M[M.length-1]:h=null};function Oi(E,D,F,B){if(E.visible===!1)return;if(E.layers.test(D.layers)){if(E.isGroup)F=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(D);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Ye.intersectsSprite(E)){B&&Le.setFromMatrixPosition(E.matrixWorld).applyMatrix4(j);const se=N.update(E),pe=E.material;pe.visible&&h.push(E,se,pe,F,Le.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Ye.intersectsObject(E))){const se=N.update(E),pe=E.material;if(B&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Le.copy(E.boundingSphere.center)):(se.boundingSphere===null&&se.computeBoundingSphere(),Le.copy(se.boundingSphere.center)),Le.applyMatrix4(E.matrixWorld).applyMatrix4(j)),Array.isArray(pe)){const fe=se.groups;for(let Ae=0,ye=fe.length;Ae<ye;Ae++){const xe=fe[Ae],Ge=pe[xe.materialIndex];Ge&&Ge.visible&&h.push(E,se,Ge,F,Le.z,xe)}}else pe.visible&&h.push(E,se,pe,F,Le.z,null)}}const Q=E.children;for(let se=0,pe=Q.length;se<pe;se++)Oi(Q[se],D,F,B)}function Wr(E,D,F,B){const I=E.opaque,Q=E.transmissive,se=E.transparent;f.setupLightsView(F),Ke===!0&&ne.setGlobalState(x.clippingPlanes,F),B&&me.viewport(L.copy(B)),I.length>0&&si(I,D,F),Q.length>0&&si(Q,D,F),se.length>0&&si(se,D,F),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Xr(E,D,F,B){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[B.id]===void 0&&(f.state.transmissionRenderTarget[B.id]=new An(1,1,{generateMipmaps:!0,type:Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float")?wi:bn,minFilter:sn,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace}));const Q=f.state.transmissionRenderTarget[B.id],se=B.viewport||L;Q.setSize(se.z*x.transmissionResolutionScale,se.w*x.transmissionResolutionScale);const pe=x.getRenderTarget(),fe=x.getActiveCubeFace(),Ae=x.getActiveMipmapLevel();x.setRenderTarget(Q),x.getClearColor(W),K=x.getClearAlpha(),K<1&&x.setClearColor(16777215,.5),x.clear(),He&&ve.render(F);const ye=x.toneMapping;x.toneMapping=cn;const xe=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),f.setupLightsView(B),Ke===!0&&ne.setGlobalState(x.clippingPlanes,B),si(E,F,B),Ie.updateMultisampleRenderTarget(Q),Ie.updateRenderTargetMipmap(Q),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let Xe=0,it=D.length;Xe<it;Xe++){const $e=D[Xe],qe=$e.object,Re=$e.geometry,tt=$e.material,ke=$e.group;if(tt.side===Nt&&qe.layers.test(B.layers)){const Rt=tt.side;tt.side=wt,tt.needsUpdate=!0,Kr(qe,F,B,Re,tt,ke),tt.side=Rt,tt.needsUpdate=!0,Ge=!0}}Ge===!0&&(Ie.updateMultisampleRenderTarget(Q),Ie.updateRenderTargetMipmap(Q))}x.setRenderTarget(pe,fe,Ae),x.setClearColor(W,K),xe!==void 0&&(B.viewport=xe),x.toneMapping=ye}function si(E,D,F){const B=D.isScene===!0?D.overrideMaterial:null;for(let I=0,Q=E.length;I<Q;I++){const se=E[I],pe=se.object,fe=se.geometry,Ae=se.group;let ye=se.material;ye.allowOverride===!0&&B!==null&&(ye=B),pe.layers.test(F.layers)&&Kr(pe,D,F,fe,ye,Ae)}}function Kr(E,D,F,B,I,Q){E.onBeforeRender(x,D,F,B,I,Q),E.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),I.onBeforeRender(x,D,F,B,E,Q),I.transparent===!0&&I.side===Nt&&I.forceSinglePass===!1?(I.side=wt,I.needsUpdate=!0,x.renderBufferDirect(F,D,B,I,E,Q),I.side=Bn,I.needsUpdate=!0,x.renderBufferDirect(F,D,B,I,E,Q),I.side=Nt):x.renderBufferDirect(F,D,B,I,E,Q),E.onAfterRender(x,D,F,B,I,Q)}function ci(E,D,F){D.isScene!==!0&&(D=Me);const B=_e.get(E),I=f.state.lights,Q=f.state.shadowsArray,se=I.state.version,pe=z.getParameters(E,I.state,Q,D,F),fe=z.getProgramCacheKey(pe);let Ae=B.programs;B.environment=E.isMeshStandardMaterial?D.environment:null,B.fog=D.fog,B.envMap=(E.isMeshStandardMaterial?ot:ft).get(E.envMap||B.environment),B.envMapRotation=B.environment!==null&&E.envMap===null?D.environmentRotation:E.envMapRotation,Ae===void 0&&(E.addEventListener("dispose",q),Ae=new Map,B.programs=Ae);let ye=Ae.get(fe);if(ye!==void 0){if(B.currentProgram===ye&&B.lightsStateVersion===se)return Yr(E,pe),ye}else pe.uniforms=z.getUniforms(E),E.onBeforeCompile(pe,x),ye=z.acquireProgram(pe,fe),Ae.set(fe,ye),B.uniforms=pe.uniforms;const xe=B.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(xe.clippingPlanes=ne.uniform),Yr(E,pe),B.needsLights=Ns(E),B.lightsStateVersion=se,B.needsLights&&(xe.ambientLightColor.value=I.state.ambient,xe.lightProbe.value=I.state.probe,xe.directionalLights.value=I.state.directional,xe.directionalLightShadows.value=I.state.directionalShadow,xe.spotLights.value=I.state.spot,xe.spotLightShadows.value=I.state.spotShadow,xe.rectAreaLights.value=I.state.rectArea,xe.ltc_1.value=I.state.rectAreaLTC1,xe.ltc_2.value=I.state.rectAreaLTC2,xe.pointLights.value=I.state.point,xe.pointLightShadows.value=I.state.pointShadow,xe.hemisphereLights.value=I.state.hemi,xe.directionalShadowMap.value=I.state.directionalShadowMap,xe.directionalShadowMatrix.value=I.state.directionalShadowMatrix,xe.spotShadowMap.value=I.state.spotShadowMap,xe.spotLightMatrix.value=I.state.spotLightMatrix,xe.spotLightMap.value=I.state.spotLightMap,xe.pointShadowMap.value=I.state.pointShadowMap,xe.pointShadowMatrix.value=I.state.pointShadowMatrix),B.currentProgram=ye,B.uniformsList=null,ye}function qr(E){if(E.uniformsList===null){const D=E.currentProgram.getUniforms();E.uniformsList=Ei.seqWithValue(D.seq,E.uniforms)}return E.uniformsList}function Yr(E,D){const F=_e.get(E);F.outputColorSpace=D.outputColorSpace,F.batching=D.batching,F.batchingColor=D.batchingColor,F.instancing=D.instancing,F.instancingColor=D.instancingColor,F.instancingMorph=D.instancingMorph,F.skinning=D.skinning,F.morphTargets=D.morphTargets,F.morphNormals=D.morphNormals,F.morphColors=D.morphColors,F.morphTargetsCount=D.morphTargetsCount,F.numClippingPlanes=D.numClippingPlanes,F.numIntersection=D.numClipIntersection,F.vertexAlphas=D.vertexAlphas,F.vertexTangents=D.vertexTangents,F.toneMapping=D.toneMapping}function Ds(E,D,F,B,I){D.isScene!==!0&&(D=Me),Ie.resetTextureUnits();const Q=D.fog,se=B.isMeshStandardMaterial?D.environment:null,pe=U===null?x.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Ct,fe=(B.isMeshStandardMaterial?ot:ft).get(B.envMap||se),Ae=B.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,ye=!!F.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),xe=!!F.morphAttributes.position,Ge=!!F.morphAttributes.normal,Xe=!!F.morphAttributes.color;let it=cn;B.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(it=x.toneMapping);const $e=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,qe=$e!==void 0?$e.length:0,Re=_e.get(B),tt=f.state.lights;if(Ke===!0&&(X===!0||E!==R)){const vt=E===R&&B.id===T;ne.setState(B,E,vt)}let ke=!1;B.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==tt.state.version||Re.outputColorSpace!==pe||I.isBatchedMesh&&Re.batching===!1||!I.isBatchedMesh&&Re.batching===!0||I.isBatchedMesh&&Re.batchingColor===!0&&I.colorTexture===null||I.isBatchedMesh&&Re.batchingColor===!1&&I.colorTexture!==null||I.isInstancedMesh&&Re.instancing===!1||!I.isInstancedMesh&&Re.instancing===!0||I.isSkinnedMesh&&Re.skinning===!1||!I.isSkinnedMesh&&Re.skinning===!0||I.isInstancedMesh&&Re.instancingColor===!0&&I.instanceColor===null||I.isInstancedMesh&&Re.instancingColor===!1&&I.instanceColor!==null||I.isInstancedMesh&&Re.instancingMorph===!0&&I.morphTexture===null||I.isInstancedMesh&&Re.instancingMorph===!1&&I.morphTexture!==null||Re.envMap!==fe||B.fog===!0&&Re.fog!==Q||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==ne.numPlanes||Re.numIntersection!==ne.numIntersection)||Re.vertexAlphas!==Ae||Re.vertexTangents!==ye||Re.morphTargets!==xe||Re.morphNormals!==Ge||Re.morphColors!==Xe||Re.toneMapping!==it||Re.morphTargetsCount!==qe)&&(ke=!0):(ke=!0,Re.__version=B.version);let Rt=Re.currentProgram;ke===!0&&(Rt=ci(B,D,I));let Ln=!1,At=!1,zn=!1;const nt=Rt.getUniforms(),yt=Re.uniforms;if(me.useProgram(Rt.program)&&(Ln=!0,At=!0,zn=!0),B.id!==T&&(T=B.id,At=!0),Ln||R!==E){me.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),nt.setValue(y,"projectionMatrix",E.projectionMatrix),nt.setValue(y,"viewMatrix",E.matrixWorldInverse);const Et=nt.map.cameraPosition;Et!==void 0&&Et.setValue(y,de.setFromMatrixPosition(E.matrixWorld)),Ce.logarithmicDepthBuffer&&nt.setValue(y,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&nt.setValue(y,"isOrthographic",E.isOrthographicCamera===!0),R!==E&&(R=E,At=!0,zn=!0)}if(I.isSkinnedMesh){nt.setOptional(y,I,"bindMatrix"),nt.setOptional(y,I,"bindMatrixInverse");const vt=I.skeleton;vt&&(vt.boneTexture===null&&vt.computeBoneTexture(),nt.setValue(y,"boneTexture",vt.boneTexture,Ie))}I.isBatchedMesh&&(nt.setOptional(y,I,"batchingTexture"),nt.setValue(y,"batchingTexture",I._matricesTexture,Ie),nt.setOptional(y,I,"batchingIdTexture"),nt.setValue(y,"batchingIdTexture",I._indirectTexture,Ie),nt.setOptional(y,I,"batchingColorTexture"),I._colorsTexture!==null&&nt.setValue(y,"batchingColorTexture",I._colorsTexture,Ie));const Lt=F.morphAttributes;if((Lt.position!==void 0||Lt.normal!==void 0||Lt.color!==void 0)&&ee.update(I,F,Rt),(At||Re.receiveShadow!==I.receiveShadow)&&(Re.receiveShadow=I.receiveShadow,nt.setValue(y,"receiveShadow",I.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(yt.envMap.value=fe,yt.flipEnvMap.value=fe.isCubeTexture&&fe.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&D.environment!==null&&(yt.envMapIntensity.value=D.environmentIntensity),At&&(nt.setValue(y,"toneMappingExposure",x.toneMappingExposure),Re.needsLights&&Is(yt,zn),Q&&B.fog===!0&&Y.refreshFogUniforms(yt,Q),Y.refreshMaterialUniforms(yt,B,H,J,f.state.transmissionRenderTarget[E.id]),Ei.upload(y,qr(Re),yt,Ie)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Ei.upload(y,qr(Re),yt,Ie),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&nt.setValue(y,"center",I.center),nt.setValue(y,"modelViewMatrix",I.modelViewMatrix),nt.setValue(y,"normalMatrix",I.normalMatrix),nt.setValue(y,"modelMatrix",I.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){const vt=B.uniformsGroups;for(let Et=0,Fi=vt.length;Et<Fi;Et++){const mn=vt[Et];De.update(mn,Rt),De.bind(mn,Rt)}}return Rt}function Is(E,D){E.ambientLightColor.needsUpdate=D,E.lightProbe.needsUpdate=D,E.directionalLights.needsUpdate=D,E.directionalLightShadows.needsUpdate=D,E.pointLights.needsUpdate=D,E.pointLightShadows.needsUpdate=D,E.spotLights.needsUpdate=D,E.spotLightShadows.needsUpdate=D,E.rectAreaLights.needsUpdate=D,E.hemisphereLights.needsUpdate=D}function Ns(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(E,D,F){const B=_e.get(E);B.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),_e.get(E.texture).__webglTexture=D,_e.get(E.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:F,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,D){const F=_e.get(E);F.__webglFramebuffer=D,F.__useDefaultFramebuffer=D===void 0};const Os=y.createFramebuffer();this.setRenderTarget=function(E,D=0,F=0){U=E,A=D,C=F;let B=!0,I=null,Q=!1,se=!1;if(E){const fe=_e.get(E);if(fe.__useDefaultFramebuffer!==void 0)me.bindFramebuffer(y.FRAMEBUFFER,null),B=!1;else if(fe.__webglFramebuffer===void 0)Ie.setupRenderTarget(E);else if(fe.__hasExternalTextures)Ie.rebindTextures(E,_e.get(E.texture).__webglTexture,_e.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const xe=E.depthTexture;if(fe.__boundDepthTexture!==xe){if(xe!==null&&_e.has(xe)&&(E.width!==xe.image.width||E.height!==xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ie.setupDepthRenderbuffer(E)}}const Ae=E.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(se=!0);const ye=_e.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ye[D])?I=ye[D][F]:I=ye[D],Q=!0):E.samples>0&&Ie.useMultisampledRTT(E)===!1?I=_e.get(E).__webglMultisampledFramebuffer:Array.isArray(ye)?I=ye[F]:I=ye,L.copy(E.viewport),O.copy(E.scissor),G=E.scissorTest}else L.copy(Te).multiplyScalar(H).floor(),O.copy(Fe).multiplyScalar(H).floor(),G=ze;if(F!==0&&(I=Os),me.bindFramebuffer(y.FRAMEBUFFER,I)&&B&&me.drawBuffers(E,I),me.viewport(L),me.scissor(O),me.setScissorTest(G),Q){const fe=_e.get(E.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_CUBE_MAP_POSITIVE_X+D,fe.__webglTexture,F)}else if(se){const fe=D;for(let Ae=0;Ae<E.textures.length;Ae++){const ye=_e.get(E.textures[Ae]);y.framebufferTextureLayer(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0+Ae,ye.__webglTexture,F,fe)}}else if(E!==null&&F!==0){const fe=_e.get(E.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,fe.__webglTexture,F)}T=-1},this.readRenderTargetPixels=function(E,D,F,B,I,Q,se,pe=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let fe=_e.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&se!==void 0&&(fe=fe[se]),fe){me.bindFramebuffer(y.FRAMEBUFFER,fe);try{const Ae=E.textures[pe],ye=Ae.format,xe=Ae.type;if(!Ce.textureFormatReadable(ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ce.textureTypeReadable(xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=E.width-B&&F>=0&&F<=E.height-I&&(E.textures.length>1&&y.readBuffer(y.COLOR_ATTACHMENT0+pe),y.readPixels(D,F,B,I,Se.convert(ye),Se.convert(xe),Q))}finally{const Ae=U!==null?_e.get(U).__webglFramebuffer:null;me.bindFramebuffer(y.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(E,D,F,B,I,Q,se,pe=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let fe=_e.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&se!==void 0&&(fe=fe[se]),fe)if(D>=0&&D<=E.width-B&&F>=0&&F<=E.height-I){me.bindFramebuffer(y.FRAMEBUFFER,fe);const Ae=E.textures[pe],ye=Ae.format,xe=Ae.type;if(!Ce.textureFormatReadable(ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ce.textureTypeReadable(xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ge=y.createBuffer();y.bindBuffer(y.PIXEL_PACK_BUFFER,Ge),y.bufferData(y.PIXEL_PACK_BUFFER,Q.byteLength,y.STREAM_READ),E.textures.length>1&&y.readBuffer(y.COLOR_ATTACHMENT0+pe),y.readPixels(D,F,B,I,Se.convert(ye),Se.convert(xe),0);const Xe=U!==null?_e.get(U).__webglFramebuffer:null;me.bindFramebuffer(y.FRAMEBUFFER,Xe);const it=y.fenceSync(y.SYNC_GPU_COMMANDS_COMPLETE,0);return y.flush(),await ks(y,it,4),y.bindBuffer(y.PIXEL_PACK_BUFFER,Ge),y.getBufferSubData(y.PIXEL_PACK_BUFFER,0,Q),y.deleteBuffer(Ge),y.deleteSync(it),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,D=null,F=0){const B=Math.pow(2,-F),I=Math.floor(E.image.width*B),Q=Math.floor(E.image.height*B),se=D!==null?D.x:0,pe=D!==null?D.y:0;Ie.setTexture2D(E,0),y.copyTexSubImage2D(y.TEXTURE_2D,F,0,0,se,pe,I,Q),me.unbindTexture()};const Fs=y.createFramebuffer(),Bs=y.createFramebuffer();this.copyTextureToTexture=function(E,D,F=null,B=null,I=0,Q=null){Q===null&&(I!==0?(or("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Q=I,I=0):Q=0);let se,pe,fe,Ae,ye,xe,Ge,Xe,it;const $e=E.isCompressedTexture?E.mipmaps[Q]:E.image;if(F!==null)se=F.max.x-F.min.x,pe=F.max.y-F.min.y,fe=F.isBox3?F.max.z-F.min.z:1,Ae=F.min.x,ye=F.min.y,xe=F.isBox3?F.min.z:0;else{const Lt=Math.pow(2,-I);se=Math.floor($e.width*Lt),pe=Math.floor($e.height*Lt),E.isDataArrayTexture?fe=$e.depth:E.isData3DTexture?fe=Math.floor($e.depth*Lt):fe=1,Ae=0,ye=0,xe=0}B!==null?(Ge=B.x,Xe=B.y,it=B.z):(Ge=0,Xe=0,it=0);const qe=Se.convert(D.format),Re=Se.convert(D.type);let tt;D.isData3DTexture?(Ie.setTexture3D(D,0),tt=y.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Ie.setTexture2DArray(D,0),tt=y.TEXTURE_2D_ARRAY):(Ie.setTexture2D(D,0),tt=y.TEXTURE_2D),y.pixelStorei(y.UNPACK_FLIP_Y_WEBGL,D.flipY),y.pixelStorei(y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),y.pixelStorei(y.UNPACK_ALIGNMENT,D.unpackAlignment);const ke=y.getParameter(y.UNPACK_ROW_LENGTH),Rt=y.getParameter(y.UNPACK_IMAGE_HEIGHT),Ln=y.getParameter(y.UNPACK_SKIP_PIXELS),At=y.getParameter(y.UNPACK_SKIP_ROWS),zn=y.getParameter(y.UNPACK_SKIP_IMAGES);y.pixelStorei(y.UNPACK_ROW_LENGTH,$e.width),y.pixelStorei(y.UNPACK_IMAGE_HEIGHT,$e.height),y.pixelStorei(y.UNPACK_SKIP_PIXELS,Ae),y.pixelStorei(y.UNPACK_SKIP_ROWS,ye),y.pixelStorei(y.UNPACK_SKIP_IMAGES,xe);const nt=E.isDataArrayTexture||E.isData3DTexture,yt=D.isDataArrayTexture||D.isData3DTexture;if(E.isDepthTexture){const Lt=_e.get(E),vt=_e.get(D),Et=_e.get(Lt.__renderTarget),Fi=_e.get(vt.__renderTarget);me.bindFramebuffer(y.READ_FRAMEBUFFER,Et.__webglFramebuffer),me.bindFramebuffer(y.DRAW_FRAMEBUFFER,Fi.__webglFramebuffer);for(let mn=0;mn<fe;mn++)nt&&(y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,_e.get(E).__webglTexture,I,xe+mn),y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,_e.get(D).__webglTexture,Q,it+mn)),y.blitFramebuffer(Ae,ye,se,pe,Ge,Xe,se,pe,y.DEPTH_BUFFER_BIT,y.NEAREST);me.bindFramebuffer(y.READ_FRAMEBUFFER,null),me.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else if(I!==0||E.isRenderTargetTexture||_e.has(E)){const Lt=_e.get(E),vt=_e.get(D);me.bindFramebuffer(y.READ_FRAMEBUFFER,Fs),me.bindFramebuffer(y.DRAW_FRAMEBUFFER,Bs);for(let Et=0;Et<fe;Et++)nt?y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,Lt.__webglTexture,I,xe+Et):y.framebufferTexture2D(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,Lt.__webglTexture,I),yt?y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,vt.__webglTexture,Q,it+Et):y.framebufferTexture2D(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,vt.__webglTexture,Q),I!==0?y.blitFramebuffer(Ae,ye,se,pe,Ge,Xe,se,pe,y.COLOR_BUFFER_BIT,y.NEAREST):yt?y.copyTexSubImage3D(tt,Q,Ge,Xe,it+Et,Ae,ye,se,pe):y.copyTexSubImage2D(tt,Q,Ge,Xe,Ae,ye,se,pe);me.bindFramebuffer(y.READ_FRAMEBUFFER,null),me.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else yt?E.isDataTexture||E.isData3DTexture?y.texSubImage3D(tt,Q,Ge,Xe,it,se,pe,fe,qe,Re,$e.data):D.isCompressedArrayTexture?y.compressedTexSubImage3D(tt,Q,Ge,Xe,it,se,pe,fe,qe,$e.data):y.texSubImage3D(tt,Q,Ge,Xe,it,se,pe,fe,qe,Re,$e):E.isDataTexture?y.texSubImage2D(y.TEXTURE_2D,Q,Ge,Xe,se,pe,qe,Re,$e.data):E.isCompressedTexture?y.compressedTexSubImage2D(y.TEXTURE_2D,Q,Ge,Xe,$e.width,$e.height,qe,$e.data):y.texSubImage2D(y.TEXTURE_2D,Q,Ge,Xe,se,pe,qe,Re,$e);y.pixelStorei(y.UNPACK_ROW_LENGTH,ke),y.pixelStorei(y.UNPACK_IMAGE_HEIGHT,Rt),y.pixelStorei(y.UNPACK_SKIP_PIXELS,Ln),y.pixelStorei(y.UNPACK_SKIP_ROWS,At),y.pixelStorei(y.UNPACK_SKIP_IMAGES,zn),Q===0&&D.generateMipmaps&&y.generateMipmap(tt),me.unbindTexture()},this.initRenderTarget=function(E){_e.get(E).__webglFramebuffer===void 0&&Ie.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ie.setTextureCube(E,0):E.isData3DTexture?Ie.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ie.setTexture2DArray(E,0):Ie.setTexture2D(E,0),me.unbindTexture()},this.resetState=function(){A=0,C=0,U=null,me.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(n),t.unpackColorSpace=rt._getUnpackColorSpace()}}function dt(e){return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function Bt(e,n,t){const i=document.createElement("canvas");i.width=e,i.height=n;const r=i.getContext("2d");if(!r)throw Error("Не удалось создать текстуры");t(r);const o=new Qc(i);return o.colorSpace=en,o.anisotropy=1,o}function Pi(e,n){const t=dt(427),i=e.getImageData(0,0,e.canvas.width,e.canvas.height),r=i.data;for(let o=0;o<r.length;o+=4){const a=(t()-.5)*n;r[o]+=a,r[o+1]+=a,r[o+2]+=a}e.putImageData(i,0,0)}function Nr(){return Bt(256,256,e=>{const n=e.createRadialGradient(128,128,0,128,128,128);for(const[t,i]of[[0,1],[.06,.81],[.18,.41],[.36,.2],[.6,.083],[1,0]])n.addColorStop(t,`rgba(255,255,255,${i})`);e.fillStyle=n,e.fillRect(0,0,256,256)})}function oh(e){const n=e.findLast(i=>i.kind==="teeth"&&i.age>=.048&&i.age<.84);if(!n)return;const t=n.age-.048;return{b:n,alpha:Math.min(1,t/.028,(.84-n.age)/.46),slide:t**2*.083}}function ah(e){const n=document.createElement("canvas");n.width=1280,n.height=720;const{width:t,height:i}=n;n.hidden=!0,e.append(n);const r=n.getContext("2d");let o;return a=>{if(!r)return;const s=oh(a);if(n.hidden=!s,!s)return;const{b:c,alpha:l,slide:d}=s;if(n.style.opacity=String(l),n.style.transform=`translateY(${d*100}%)`,c===o)return;o=c,r.clearRect(0,0,t,i);const u=dt(c.x*323+c.z*567+c.angle*300|0);for(let p=0;p<8;p++){const _=p%4===0?1:-1,g=t/2+_*(365+u()*290),m=u()*i,h=Math.atan2(m-i/2,g-t/2);r.save(),r.translate(g,m),r.rotate(h);for(let f=0;f<47;f++){const M=u()**2,S=(u()-.47)*M*310,x=(u()-.5)*M*172,w=.69+(1-M)*u()**5*12;r.fillStyle=f%3===0?"#9c0614c7":"#4a0005df",r.beginPath(),r.ellipse(S,x,w*(1+M*4),w,0,0,2*Math.PI),r.fill(),w>4&&(r.fillStyle="#ffae9666",r.beginPath(),r.ellipse(S,x-w*.62,w*.42,1,-.2,0,2*Math.PI),r.fill())}r.restore()}}}const oa="strelka.record.1",di=e=>Number.isSafeInteger(e)&&e>=0;function sh(e=()=>localStorage){let n={waves:0,score:0},t=!0,i=!1;try{const r=e().getItem(oa);if(r){const o=JSON.parse(r);o&&di(o.waves)&&di(o.score)&&(n={waves:o.waves,score:o.score},i=!0)}}catch{t=!1}return{get value(){return n},get saved(){return t},get exists(){return i},update(r,o){if(!di(r)||!di(o)||i&&(r<n.waves||r===n.waves&&o<=n.score))return!1;n={waves:r,score:o},i=!0;try{e().setItem(oa,JSON.stringify(n)),t=!0}catch{t=!1}return!0}}}const gt=(e,n,t)=>Math.max(n,Math.min(t,e)),Ze=(e,n)=>Math.hypot(e.x-n.x,e.z-n.z);function pi(e,n,t){return((t.x-e.x)*Math.sin(n)-(t.z-e.z)*Math.cos(n))/Math.max(.001,Ze(e,t))}const xt={x:0,z:-2.3,w:1.72,d:.36},Ui=[-1,1].map(e=>({x:e*3,z:xt.z,w:1.28,d:.52})),as=[-1,1].flatMap(e=>[{x:-8.8*e,z:-4.5*e,w:.32,d:2.7},{x:8.9*e,z:-4.8*e,w:.1,d:2.25}]),Or=[...Ui,...as],Fr=[{...xt,w:4.28,d:.52},...as];function ch(e,n,t){return Math.abs(e.x-n.x)<n.w+t&&Math.abs(e.z-n.z)<n.d+t}function lh(e,n,t,i){let r=0,o=1;for(const a of["x","z"]){const s=n[a]-e[a],c=t[a]-e[a],l=(a==="x"?t.w:t.d)+i;if(Math.abs(s)<1e-5){if(Math.abs(c)>=l)return!1}else{const d=c/s,u=l/Math.abs(s);if(r=Math.max(r,d-u),o=Math.min(o,d+u),r>=o)return!1}}return!0}function St(e,n,t,i=0){return!(t?Or:Fr).some(r=>lh(e,n,r,i))}function Gt(e,n,t,i,r=.32){let o=!1;for(const a of["x","z"]){const s=a==="x"?n:t;if(s===0)continue;const c=a==="x"?10:11,l=e[a]+s;e[a]=gt(l,-c,c),e[a]!==l&&(o=!0);for(const d of i?Or:Fr){if(!ch(e,d,r))continue;const u=a==="x"?d.w:d.d;e[a]=d[a]-Math.sign(s)*(u+r+1e-5),o=!0}}return o}function aa(e,n,t){return Math.abs(e.x+n)<xt.w-.32&&Math.abs(e.z+t-xt.z)<Ui[0].d+.32}function sa(e){const n=[];for(const i of e?Or:Fr)for(const r of[-1,1])for(const o of[-1,1])n.push({x:i.x+r*(i.w+.47),z:i.z+o*(i.d+.47)});const t=n.map(i=>n.map(r=>St(i,r,e,.31)?Ze(i,r):1/0));for(let i=0;i<n.length;i++)for(const r of t)for(let o=0;o<n.length;o++)r[o]=Math.min(r[o],r[i]+t[i][o]);return{corners:n,costs:t}}const fh=[sa(!1),sa(!0)];function uh(e,n,t){if(St(e,n,t,.31))return n;const{corners:i,costs:r}=fh[Number(t)];let o=1/0,a=n;for(const[s,c]of i.entries()){if(!St(n,c,t,.31))continue;const l=Ze(n,c);for(const[d,u]of i.entries()){const p=Ze(e,u)+r[d][s]+l;p<o&&Ze(e,u)>.025&&St(e,u,t,.31)&&(o=p,a=u)}}return a}function dh(){let e,n=!1;return{button(t){n=!!t,e=t&&{clientX:t.clientX,clientY:t.clientY}},edge(){n=!!e},move(t,i,r){const{movementX:o,movementY:a}=i;if(!o&&!a)return;const s=n&&e;n=!1,!((r||i.clientX===0&&i.clientY===0)&&s&&o===-s.clientX&&a===-s.clientY)&&(t.yaw+=o*.00235,t.pitch=gt(t.pitch-a*.00195,-1.13,.77))}}}function ph(e){const n=dt(3214),t=e.createBuffer(1,e.sampleRate*2,e.sampleRate),i=t.getChannelData(0);for(let c=0;c<i.length;c++)i[c]=n()*2-1;const r=e.createDynamicsCompressor();r.connect(e.destination);function o(c,l,d,u,p=0,_=!1){const g=e.currentTime+p,m=e.createGain(),h=e.createStereoPanner();if(h.pan.value=Math.min(1,Math.max(-1,u)),m.gain.setValueAtTime(1e-4,g),m.gain.linearRampToValueAtTime(l,g+.006),m.gain.exponentialRampToValueAtTime(1e-4,g+d),m.connect(h).connect(r),_){const f=e.createOscillator();f.frequency.setValueAtTime(c,g),f.frequency.exponentialRampToValueAtTime(c*.22,g+d*.6),f.connect(m),f.start(g),f.stop(g+d)}else{const f=e.createBufferSource(),M=e.createBiquadFilter();f.buffer=t,M.type="bandpass",M.frequency.setValueAtTime(c,g),M.frequency.exponentialRampToValueAtTime(c*.3,g+d),f.connect(M).connect(m),f.start(g,n()),f.stop(g+d)}}const a=e.createBufferSource(),s=e.createGain();return a.buffer=t,a.loop=!0,s.gain.value=.028,a.connect(s).connect(r),a.start(),(c,l)=>{switch(c){case"swing":case"miss":o(930,.49,.33,l);break;case"parry":case"clang":o(1620,.52,.79,l,0,!0),o(2360,.48,.58,l,.009,!0),o(2870,.76,.24,l);break;case"block":o(152,.68,.23,l,0,!0),o(430,.68,.18,l);break;case"pick":case"drop":o(524,.43,.22,l),o(380,.4,.19,l,.054,!0);break;case"throw":case"flurry":case"dodge":o(580,.79,.52,l),o(1170,.38,.45,l,.06);break;case"crack":for(let d=0;d<13;d++)o(210+n()*2160,.9,.13+n()*.42,l+n()-.5,n()**2*.37);o(135,.9,.48,l,0,!0);break;case"wind":o(280,.51,.27,l,0,!0),o(1060,.28,.16,l,.09,!0),o(330,.7,.54,l),o(670,.4,.32,l,.09);break;case"jars":case"smack":{const d=c==="smack";d&&o(265,.72,.27,l,0,!0);for(let u=0;u<5;u++){const p=u*(d?.017:.052);o(2100+n()*2500,.44,.09,l,p,!0),o(4700,.52,.115,l,p)}break}case"brace":for(const d of[0,.23])o(112,.76,.42,l,d,!0),o(670,.62,.39,l,d);break;case"rush":o(480,.93,.82,l),o(130,.72,.33,l,0,!0);break;case"crash":o(98,.97,.76,l,0,!0),o(980,.85,.39,l),o(560,.49,.5,l,.09,!0);break;case"step":o(184,.4,.26,l),o(3500,.13,.19,l,.034);break;case"hit":case"heavy":case"hurt":{const d=c==="heavy";if(o(d?132:188,.9,d?.5:.27,l,0,!0),o(2200,.81,.19,l),o(442,.93,.34,l,.026),d)for(let u=0;u<7;u++)o(1400+n()*3100,.38,.16,n()*2-1,.04+n()*.24);break}case"lose":o(119,.71,1.7,0,0,!0);break;case"win":o(890,.27,1.2,0);break}}}const oi=1/120,ss=.82;function Jn(e,n,t=0,i=1){const r=Math.min(1.6,(i-1)*.16);return{x:e,z:n,phase:"approach",timer:0,hp:(t===2?5:3)+Math.min(3,Math.floor(i/4)),walk:0,moving:!1,dx:0,dz:0,role:t,speed:(t===2?4.7:t===1?8.6:7.5)+r,warning:t===2?.73:t===1?.43-r*.06:Math.max(.39,.78-(i-1)*.037),flank:void 0,retreat:0,rush:0,rammed:new Set,hand:0,last:-2,force:0,launched:!1,angle:0,flinch:0}}const ca=1.36,la=["bat","lid","axe"],hh=2.35,hi=[[-6.3,-10.7],[6.3,-10.7],[-5.6,10.5],[5.6,10.5],[-9.6,0],[9.6,0]],fa=[0,1,2],cs=5,ei=14,Mi=20;function $i(e,n=cs){const t=(ei-n)/Mi,i=(ei+n)*t/2;return e>i?t+(e-i)/ei:(Math.sqrt(n**2+2*Mi*Math.max(e,0))-n)/Mi}class ls{player={x:0,z:4,yaw:0,pitch:-.12,hp:100,walk:0};enemies=[{...Jn(...hi[0]),flank:{x:0,z:xt.z+.92,until:1.4}}];events=[];state="play";time=0;freeze=0;damage=0;attack=null;queued=0;score=0;wave=1;cleared=0;nextWave=0;nextAttack=0;reserves=0;broken=!1;smashTime=0;drops=[];corpses=[];deaths=0;right=null;shield=!1;guard=!1;parryUntil=0;guardReady=0;slip=0;side=0;footworkReady=0;counter=0;feedback="";until=0;bursts=[];emit(n,t=this.player){this.events.push({cue:n,x:t.x,z:t.z})}notify(n,t=.7){this.feedback=n,this.until=this.time+t}burst(n,t,i,r=this.player.yaw){this.bursts.push({x:n.x,z:n.z,y:t,kind:i,angle:r,age:0,role:n.role??0})}block(n){if(!n){this.guard=!1;return}this.state!=="play"||this.guard||this.slip>0||this.attack?.weapon||(this.attack=null,this.queued=0,this.guard=!0,this.parryUntil=this.time>=this.guardReady?this.time+.19:0,this.guardReady=this.time+.36)}dodge(n){this.state!=="play"||this.time<this.footworkReady||this.attack?.weapon||(this.guard=!1,this.attack=null,this.queued=0,this.side=n,this.slip=.32,this.footworkReady=this.time+.79,this.emit("dodge"))}punch(n){if(this.state!=="play"||this.slip>.18)return;if(this.attack){this.attack.end-this.attack.age<=.135&&!this.queued&&(this.queued=n);return}const t=n===1?this.right:this.shield?"lid":null,[i,r]=t==="axe"?[.405,1.14]:t==="bat"?[.295,.94]:t==="lid"?[.13,.53]:n===1?[.16,.5]:[.09,.31];this.guard=!1,this.attack={hand:n,age:0,contact:i,end:r,weapon:t,hit:!1},this.emit(t==="bat"?"flurry":"swing")}nearest(){let n;for(const t of this.drops)t.item==="lid"&&this.shield||t.item===this.right||t.flying||t.y>.35||Ze(t,this.player)>hh||!St(this.player,t,this.broken)||(!n||Ze(this.player,t)<Ze(this.player,n))&&(n=t);return n}drop(n,t,i,r,o=!1){const a={item:n,x:t.x,z:t.z,y:1.04,vx:Math.sin(i)*r,vz:-Math.cos(i)*r,vy:o?1.75:2.85,flying:o,spin:i};if(this.drops.push(a),this.drops.length>30){const s=this.drops.findIndex(c=>!c.flying&&c.y===0);this.drops.splice(Math.max(0,s),1)}return a}pickup(){if(this.state!=="play"||this.attack)return;const n=this.nearest();if(!n){this.notify("Подойди ближе");return}this.drops.splice(this.drops.indexOf(n),1),n.item==="lid"?this.shield=!0:(this.right&&this.drop(this.right,this.player,this.player.yaw-.84,1.7),this.right=n.item),this.emit("pick"),this.notify(n.item==="lid"?"ЛКМ  ·  толчок     F  ·  сбросить":n.item==="bat"?"ПКМ  ·  по дуге     Q  ·  бросить":"ПКМ  ·  рубить     Q  ·  бросить",1.45)}discard(n=!1){this.state!=="play"||this.attack||(n&&this.shield?(this.shield=!1,this.drop("lid",this.player,this.player.yaw-1.3,1.84),this.emit("drop")):!n&&this.right?(this.drop(this.right,this.player,this.player.yaw,14,!0),this.right=null,this.emit("throw")):this.notify("Рука пуста"))}hurt(n,t,i,r,o,a=0){if(n.hp<=0)return;n.rush=n.retreat=0,n.rammed.clear(),n.flank=null,n.hp-=t;const s=n.hp<=0;if(this.score+=10*t+(s?100:0),this.freeze=Math.max(this.freeze,i?.096:.045),this.emit(i?"heavy":"hit",n),this.burst(n,o?1.599:1.21,i&&o?"teeth":"blood",r),n.flinch=.2,s){n.phase="down",n.timer=ss,n.launched=i,n.force=i?17:4.7,n.angle=r;const c=la[this.deaths++%la.length];if(n.role===0){const l=this.drop("bat",n,r+Math.PI*.53,1.1);Gt(l,Math.cos(r)*.24,Math.sin(r)*.24,this.broken,.07),l.spin=-1.03}(c!=="bat"||n.role!==0)&&this.drop(c==="bat"?n.role===1?"lid":"axe":c,n,r-Math.PI*.46,1.15)}else n.phase="stun",n.timer=i?.47:.28,n.force=a||(i?11:0),n.angle=r}targets(n){const t=this.player,i=n==="bat",r=n==="axe",o=n==="lid",a=!n&&this.counter>this.time,s=i?3.04:r?2.45:a?2.3:1.85,c=i?ca:r?1.12:0;return this.enemies.filter(l=>{const d=Ze(l,t);return l.hp>0&&d<=s&&d>=c&&pi(t,t.yaw,l)>(i?.35:o?.45:.76)&&Math.abs(t.pitch)<.66&&St(t,l,this.broken)}).sort((l,d)=>pi(t,t.yaw,d)-pi(t,t.yaw,l)||Ze(t,l)-Ze(t,d))}connect(n){const{hand:t,weapon:i}=n,r=i==="bat",o=i==="axe",a=i==="lid",s=!i&&this.counter>this.time;for(const c of this.targets(i)){const l=t===1&&!i&&c.hand===-1&&this.time-c.last<=.78,d=t===1&&!r;if(n.aim={x:c.x,y:d?1.59:1.19,z:c.z},n.hit=!0,!i&&!s&&t===c.hand&&this.time-c.last<.72){this.emit("block",c),this.notify("Меняй руки"),this.burst(c,1.3,"spark"),c.last=this.time;break}const u=a?0:o?5:r?2:s?5:l?3:t===1?2:1,p=s||l||o||t===1&&u>=c.hp;if(this.hurt(c,u,p,this.player.yaw,d,a?7:r?5.8:0),c.hand=i?0:t,c.last=this.time,s?(this.counter=0,this.notify("КОНТРУДАР   +75"),this.score+=75):l&&(this.notify("ДВОЙКА   +40"),this.score+=40),!r&&!a)break}n.hit||(this.emit("miss"),r&&this.enemies.some(c=>c.hp>0&&Ze(c,this.player)<ca)&&this.notify("Слишком близко   •   Q  бросить",1))}updateLoot(n){for(const t of this.drops){if(t.y<=0)continue;const i=Math.atan2(t.vx,-t.vz);if(Gt(t,t.vx*n,t.vz*n,this.broken,.07)&&(t.flying=!1,t.vx=0,t.vz=0),t.y+=t.vy*n,t.vy-=14*n,t.spin+=n*11,t.y<=0&&(t.y=0,t.flying=!1,this.emit("drop",t)),!t.flying)continue;const r=this.enemies.find(o=>o.hp>0&&Ze(o,t)<.61&&St(o,t,this.broken));r&&(this.hurt(r,t.item==="axe"?4:2,!0,i,!1,5),t.flying=!1,t.vx=0,t.vz=0,t.vy=1.15)}}incoming(n,t,i,r){const o=this.player;n.phase="contact",n.timer=.115;const a=pi(o,o.yaw,n)>(this.shield?.03:.34);if(n.role!==2&&i*n.dx+r*n.dz<.8||t>(n.role===1?1.85:2.12)||!St(o,n,this.broken)){this.emit("miss",n);return}if(this.slip>.025&&this.slip<.306&&a){this.counter=this.time+.59,this.emit("miss",n),this.notify("УКЛОН   •   Ответь сейчас");return}n.rush=0,n.rammed.clear();let c=Math.min(40,25+Math.floor((this.wave-1)*1.6))+(n.role===2?10:0);if(this.guard&&a){if(this.emit(this.shield?"clang":"block",n),this.burst(n,1.44,"spark"),this.parryUntil>this.time){this.counter=this.time+.66,this.parryUntil=0,n.timer=.18,n.role!==0&&(n.phase="stun",n.timer=.8),this.emit("parry",n),this.freeze=.064,this.notify("ПАРИРОВАНИЕ   •   Ответь сейчас");return}c=this.shield?0:5,this.notify(this.shield?"ЩИТ":"БЛОК   −5")}else this.attack=null,this.queued=0,n.role===1&&this.emit("smack",n),n.role===2&&this.emit("crash",n),this.emit("hurt",n),this.damage=.38;o.hp=Math.max(0,o.hp-c),o.hp||(this.state="lost",this.emit("lose"))}breakBench(n){this.broken=!0,this.smashTime=this.time,this.score+=80,this.burst(xt,.57,"wood",n),this.emit("crack",xt),this.notify("ПРОЛОМ   +80")}scatter(n,t,i){const r=Math.sin(i),o=-Math.cos(i);for(const a of this.enemies)if(!(a===n||a.hp<=0||n.rammed.has(a)||Ze(n,a)>.96||(a.x-n.x)*r+(a.z-n.z)*o<=0||!St(n,a,this.broken)))if(this.hurt(a,n.rush?3:2,!0,i,!1,t*.85),n.rush)n.rammed.add(a);else{n.force*=.27;break}}push(n,t){const i=Math.sin(n.angle)*n.force*t,r=-Math.cos(n.angle)*n.force*t;!this.broken&&n.force>5&&aa(n,i,r)&&this.breakBench(n.angle),Gt(n,i,r,this.broken)&&(n.force=0),n.force>8&&this.scatter(n,n.force,n.angle),n.force=Math.max(0,n.force-18*t)}charge(n,t){if(n.rush+=t,n.rush<=0){n.timer=$i(Ze(n,this.player)-1.04)-n.rush;return}n.rush<=t&&this.emit("rush",n);const i=Math.min(ei,cs+Mi*n.rush),r=i*t,o=n.dx*r,a=n.dz*r,s=Math.atan2(n.dx,-n.dz),c=!this.broken&&aa(n,o,a);if(Gt(n,o,a,this.broken)){c&&this.breakBench(s),n.phase="stun",n.timer=1.65,n.rush=0,n.rammed.clear(),n.flinch=.2,this.emit("crash",n),this.burst(n,1.53,"spark",s),this.notify("КАБАНОВ  •  Оглушён",1);return}if(this.scatter(n,16,s),n.phase==="contact"){n.timer=.115;return}const l=this.player.x-n.x,d=this.player.z-n.z,u=l*n.dx+d*n.dz,p=Math.hypot(l,d);n.timer=$i(p-1.04,i),u<=0?(n.phase="contact",this.emit("miss",n)):Math.abs(l*n.dz-d*n.dx)<.61&&p<=1.04&&this.incoming(n,p,l/p,d/p)}approach(n,t,i,r,o){const a=this.player;if(n.retreat>0){n.retreat=Math.max(0,n.retreat-t),Gt(n,-n.dx*t*7,-n.dz*t*7,this.broken);return}n.role===0&&n.flank&&(Math.abs(a.x)>1.7||a.z<n.flank.z||Ze(n,n.flank)<.01||this.time>=n.flank.until)&&(n.flank=null);const s=n.role===0&&n.flank,c=n.role===2,l=c?6.5:n.role===1?1.46:1.7;if(!s&&i<=l&&St(n,a,this.broken,c?.32:0)){if(this.time>=this.nextAttack){const g=n.warning+(c?$i(i-1.04):0);this.nextAttack=this.time+Math.max(.31,g-.16),this.emit(c?"brace":n.role===1?"jars":"wind",n),Object.assign(n,{phase:"wind",timer:g,dx:r,dz:o}),c&&(n.rush=-n.warning,this.notify("ТАРАН   •   Уйди с линии",g))}return}if(n.role===1){if(n.flank===void 0&&i<=5.3&&St(n,a,this.broken,.32)){const g=Math.sign(n.x-a.x||1)*2.45,m={x:a.x-r*1.35+o*g,z:a.z-o*1.35-r*g,until:this.time+.75};n.flank=i>2.4&&Math.abs(m.x)<10&&Math.abs(m.z)<11&&St(n,m,this.broken,.32)&&St(m,a,this.broken,.32)?m:null}n.flank&&(this.time>=n.flank.until||Ze(n,n.flank)<.1||Ze(a,n.flank)>4)&&(n.flank=null)}const d=uh(n,n.flank??a,this.broken),u=i<3.2&&n.role===0,p=s?ei:u?n.speed*(this.wave===1?.53:.62):n.speed,_=Math.min(1,p*t/Math.max(.001,Ze(n,d)));Gt(n,(d.x-n.x)*_,(d.z-n.z)*_,this.broken)}advance(n,t){if(n.force>0&&this.push(n,t),n.flinch=Math.max(0,n.flinch-t),n.timer-=t,n.rush>0){this.charge(n,t);return}const i=this.player;let r=Ze(i,n);const o=(i.x-n.x)/(r||1),a=r===0?1:(i.z-n.z)/r;switch(n.hp>0&&r<1.04&&St(n,i,this.broken)&&(Gt(i,o*(1.04-r),a*(1.04-r),this.broken),r=Ze(i,n),!n.rush&&r<1.04&&Gt(n,-o*(1.04-r),-a*(1.04-r),this.broken)),n.phase){case"approach":this.approach(n,t,r,o,a);break;case"wind":n.role===2?this.charge(n,t):n.timer<=0&&this.incoming(n,r,o,a);break;case"contact":n.timer<=0&&(n.phase="follow",n.timer=n.role===1?.08:.61,n.role===1&&(n.retreat=.36,n.flank=void 0));break;case"follow":case"stun":n.timer<=0&&(n.force=0,n.phase="approach");break}}reinforce(){for(;this.enemies.length<9&&this.reserves;){const n=this.wave-this.reserves,t=fa[n%fa.length],i=t===2?9:5,r=n+Math.max(0,this.wave-3);let o;for(let a=0;a<hi.length;a++){const[s,c]=hi[(r+a)%hi.length],l={x:s,z:c};if(Ze(this.player,l)>=i&&this.enemies.every(d=>Ze(d,l)>=2.4)){o=l;break}}if(!o)return;this.enemies.push(Jn(o.x,o.z,t,this.wave)),this.reserves--}}spawn(){this.wave++,this.reserves=this.wave,this.reinforce(),this.notify(this.wave===2?"«Они со мной»":`ВОЛНА  ${this.wave}`,1.35)}waves(n){for(let t=this.enemies.length-1;t>=0;t--){const i=this.enemies[t];i.phase==="down"&&i.timer<=0&&(this.corpses.push({x:i.x,z:i.z,angle:i.angle,role:i.role}),this.enemies.splice(t,1))}this.reserves&&this.reinforce(),!this.enemies.length&&(this.nextWave?(this.nextWave-=n,this.nextWave<=0&&(this.nextWave=0,this.spawn())):(this.cleared=this.wave,this.nextWave=1.15,this.score+=this.wave*100,this.player.hp=Math.min(100,this.player.hp+15),this.emit("win")))}tick(n,t=0,i=0){if(this.state!=="play")return;for(const l of this.bursts)l.age+=n;for(;this.bursts.length&&this.bursts[0].age>1.3;)this.bursts.shift();if(this.freeze>0){this.freeze-=n;return}const r=this.player;this.time+=n,this.damage=Math.max(0,this.damage-n);const o=Math.sin(r.yaw),a=Math.cos(r.yaw),s=(this.guard?2.25:4.6)*n/Math.max(1,Math.hypot(t,i));if(this.slip>0){this.slip=Math.max(0,this.slip-n);const l=n*3.1*this.side*Math.sin(this.slip/.32*Math.PI);Gt(r,a*l,o*l,this.broken)}else if(t||i){Gt(r,(a*t+o*i)*s,(o*t-a*i)*s,this.broken);const l=Math.floor(r.walk/Math.PI);r.walk+=n*11,Math.floor(r.walk/Math.PI)!==l&&this.emit("step")}const c=this.attack;if(c){const l=c.age;if(c.age+=n,c.age<c.contact&&!c.weapon){const d=this.targets(null)[0];c.aim=d?{x:d.x,y:c.hand===1?1.59:1.19,z:d.z}:void 0}c.age>=c.contact&&l<c.contact&&this.connect(c),c.age>=c.end&&(this.attack=null,this.queued&&this.punch(this.queued),this.queued=0)}this.updateLoot(n);for(const l of this.enemies){const{x:d,z:u}=l,p=l.phase==="approach";if(p)for(const m of this.enemies){if(l===m||m.hp<=0||m.rush>0)continue;const h=Ze(l,m);if(h<.89&&St(l,m,this.broken)){const f=(.89-h)*.48/(h||1);Gt(l,(l.x-m.x||(h===0?.1:0))*f,(l.z-m.z)*f,this.broken)}}this.advance(l,n);const _=Math.hypot(l.x-d,l.z-u),g=l.rush>0&&l.phase==="wind"&&l.timer>.13;if(l.moving=_>n*.5&&(l.phase==="approach"&&p||g),l.moving&&(l.walk+=_*(2*Math.PI/3.2)),!r.hp)return}this.waves(n)}}const mh=new URL("kaban-actions-CgkUA-o9.webp",import.meta.url).href,_h=new URL("kaban-down-DwI6p2EC.webp",import.meta.url).href,gh=new URL("kaban-run-Dr_3RtqM.webp",import.meta.url).href,vh=new URL("red-contact-DPFcgo8n.webp",import.meta.url).href,Sh=new URL("red-down-D9NmyKSE.webp",import.meta.url).href,Eh=new URL("red-hit-CcP2MNy5.webp",import.meta.url).href,Mh=new URL("red-run-D38W7HdB.webp",import.meta.url).href,xh=new URL("red-wind-Bz7IJB24.webp",import.meta.url).href,Th=new URL("zina-actions-Dq1wZLX6.webp",import.meta.url).href,Rh=new URL("zina-run-B7kEQnnY.webp",import.meta.url).href;function Ah(e){const n=new re,t=new re;return e.onBeforeCompile=i=>{i.uniforms.leftLight={value:n},i.uniforms.rightLight={value:t},i.fragmentShader=`uniform vec3 leftLight, rightLight;
`+i.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
      vec2 edgeStep=vec2(4.,2.)/vec2(textureSize(map,0));
      vec2 otherStep=vec2(-edgeStep.x,edgeStep.y);
      float rimLeft=1.-texture2D(map,vMapUv+otherStep).a;
      float rimRight=1.-texture2D(map,vMapUv+edgeStep).a;
      diffuseColor.rgb += rimLeft*leftLight + rimRight*rightLight;`)},(i,r,o,a)=>{const s=-3.89-i.x,c=-16.35-i.z,l=s*Math.cos(r)-c*Math.sin(r),d=(1-a)*gt(16/Math.max(1,Math.hypot(s,c)),.45,1.35),u=.5+.5*Math.sin(8*o),p=gt(l/5,-1,1),_=(.18+.36*u)*d,g=(.08+.22*(1-u))*d;n.set(.12,.46,1).multiplyScalar(_*(1-.45*p)),t.set(1,.17,.055).multiplyScalar(g*(1+.45*p))}}function fs(e,n=!1){const t=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),r=new Set(Object.keys(e[0].morphAttributes)),o={},a={},s=e[0].morphTargetsRelative,c=new kn;let l=0;for(let d=0;d<e.length;++d){const u=e[d];let p=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const _ in u.attributes){if(!i.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;o[_]===void 0&&(o[_]=[]),o[_].push(u.attributes[_]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(s!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const _ in u.morphAttributes){if(!r.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;a[_]===void 0&&(a[_]=[]),a[_].push(u.morphAttributes[_])}if(n){let _;if(t)_=u.index.count;else if(u.attributes.position!==void 0)_=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,_,d),l+=_}}if(t){let d=0;const u=[];for(let p=0;p<e.length;++p){const _=e[p].index;for(let g=0;g<_.count;++g)u.push(_.getX(g)+d);d+=e[p].attributes.position.count}c.setIndex(u)}for(const d in o){const u=ua(o[d]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;c.setAttribute(d,u)}for(const d in a){const u=a[d][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[d]=[];for(let p=0;p<u;++p){const _=[];for(let m=0;m<a[d].length;++m)_.push(a[d][m][p]);const g=ua(_);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;c.morphAttributes[d].push(g)}}return c}function ua(e){let n,t,i,r=-1,o=0;for(let l=0;l<e.length;++l){const d=e[l];if(n===void 0&&(n=d.array.constructor),n!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=d.itemSize),t!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=d.normalized),i!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=d.gpuType),r!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=d.count*t}const a=new n(o),s=new fn(a,t,i);let c=0;for(let l=0;l<e.length;++l){const d=e[l];if(d.isInterleavedBufferAttribute){const u=c/t;for(let p=0,_=d.count;p<_;p++)for(let g=0;g<t;g++){const m=d.getComponent(p,g);s.setComponent(p+u,g,m)}}else a.set(d.array,c);c+=d.count*t}return r!==void 0&&(s.gpuType=r),s}function da(e,n){if(n===Jc)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(n===_r||n===Wa){let t=e.getIndex();if(t===null){const a=[],s=e.getAttribute("position");if(s!==void 0){for(let c=0;c<s.count;c++)a.push(c);e.setIndex(a),t=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}const i=t.count-2,r=[];if(n===_r)for(let a=1;a<=i;a++)r.push(t.getX(0)),r.push(t.getX(a)),r.push(t.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(r.push(t.getX(a)),r.push(t.getX(a+1)),r.push(t.getX(a+2))):(r.push(t.getX(a+2)),r.push(t.getX(a+1)),r.push(t.getX(a)));r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const o=e.clone();return o.setIndex(r),o.clearGroups(),o}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",n),e}function bh(e){let n=0;for(const t of e)t.kind!=="teeth"||t.age>=.24||(n+=Math.sin(t.age*32)*(1-t.age/.24)**2);return gt(n,-.5,1)}function wh(){const e=new Zn(1,9,14),n=e.getAttribute("position");for(let t=0;t<n.count;t++){const i=n.getY(t),r=(.72+i*.38)*(1+.19*Math.sin(12*i)+.15*Math.cos(7*i));n.setXYZ(t,n.getX(t)*r+.23*Math.sin(i*6),i,n.getZ(t)*r)}return e.computeVertexNormals(),e}function Xn(e,n,t,i){const r=new kt(n,t,i);return r.count=0,r.frustumCulled=!1,r.instanceMatrix.setUsage(el),e.add(r),r}function Ch(){const e=new tl(.033,.146,6,12),n=e.getAttribute("position");for(let t=0;t<n.count;t++){const i=n.getX(t),r=n.getY(t),o=n.getZ(t),a=1+.07*Math.sin(r*320+i*160)*Math.cos(o*95);n.setXYZ(t,i*a+r*r*2.7,r,o*a)}return e.computeVertexNormals(),e}function yh(){const e=new on(.065,.065,.014,20).rotateX(Math.PI/2),n=new dn(.092,.065,.016).translate(0,.094,0),t=new dn(.025,.065,.018).translate(0,.094,0),i=new gr;for(let a=0;a<10;a++){const s=a*Math.PI/5,c=a%2?.022:.053;a===0?i.moveTo(0,c):i.lineTo(Math.sin(s)*c,Math.cos(s)*c)}const r=new vr(i,{depth:.019,bevelEnabled:!1}).translate(0,0,-.0095);function o(a,s){const c=new Oe(s),l=a.index?a.toNonIndexed():a,d=new Nn(new Float32Array(l.attributes.position.count*3),3);for(let u=0;u<d.count;u++)d.setXYZ(u,c.r,c.g,c.b);return l.setAttribute("color",d)}return fs([o(e,16757794),o(n,12980499),o(t,16763956),o(r,11600390)])}function Lh(e,n){const t=Xn(e,wh(),new ht({color:13371157,specular:16762810,shininess:21,emissive:3276804}),112),i=Xn(e,new Xa(.026,.007,6,10),new ht({color:16759852,specular:16776416,shininess:17,emissive:6958081}),96),r=Xn(e,new tn,new bt({map:n,transparent:!0,depthWrite:!1,opacity:.87,alphaTest:.08}),160);r.renderOrder=-4;const o=Xn(e,Ch(),new ht({color:10270504,specular:16383941,shininess:30}),48),a=Xn(e,yh(),new ht({vertexColors:!0,specular:16770721,shininess:15}),48),s=new nn,c=new re,l=new re(0,1,0),d=new WeakSet;let u,p=0;function _(g){g.count!==g.instanceMatrix.count&&(s.updateMatrix(),g.setMatrixAt(g.count++,s.matrix))}return g=>{u!==g&&(u=g,p=r.count=0),t.count=i.count=o.count=a.count=0;for(const m of g.bursts){if(m.kind!=="teeth"&&m.kind!=="blood")continue;const h=m.kind==="teeth",f=Math.sin(m.angle),M=Math.cos(m.angle),S=m.age,x=dt(m.x*913+m.z*317+m.angle*121|0);if(S>=.32&&!d.has(m)){d.add(m);for(let A=0;A<(h?7:2);A++){const C=(x()-.75)*(h?4.3:1.8),U=x()*1.6-.75;s.position.set(m.x+M*C+f*U,.009,m.z+f*C-M*U),s.rotation.set(-Math.PI/2,-m.angle-Math.atan2(U,C),0,"YXZ");const T=(h?.88:.43)*(.5+x());s.scale.set(T*1.8,T*.63,1),s.updateMatrix(),r.setMatrixAt(p,s.matrix),p=(p+1)%r.instanceMatrix.count,r.count=Math.min(r.count+1,r.instanceMatrix.count),r.instanceMatrix.needsUpdate=!0}}if(S>=.85)continue;if(S<.32){const A=S+.025,C=h?1:.42,U=Math.min(A,.088)*(1-S/.32);for(let T=0;T<(h?14:5);T++){const R=(T%5===0?1:-1)*(2.1+x()*6.8)*C,L=(x()-.36)*7*C,O=(x()*2.2-.76)*C,G=M*R-f*O,W=f*R+M*O,K=A-U/2;s.position.set(m.x+K*G-f*.105,m.y+K*L-6*K*K,m.z+K*W+M*.105),c.set(G,L-12*K,W);const V=C*(.007+.026*x()**2)*(1-S/.32);s.scale.set(V,c.length()*U/2,V),s.quaternion.setFromUnitVectors(l,c.normalize()),_(t)}}if(!h)continue;const w=S+.025;if(m.role!==0){const A=m.role===1?o:a;for(let C=0;C<7;C++){const U=(C-3.4)*1.6,T=Math.cos(C*13.9)*1.45,R=m.y-.42+w*(1.9+Math.sin(7.7*C)*2.1-7.9*w);R<.08||(s.position.set(m.x+w*(U*M-f*T),R,m.z+w*(U*f+M*T)),s.rotation.set(C+w*7,-m.angle+w*5,w*U*4+C,"YXZ"),s.scale.setScalar(1),_(A))}continue}for(let A=0;A<16;A++){const C=A/15,U=.2-A*.055-w*(2.7+1.5*C),T=m.y-.32+(.092+w*.24)*Math.sin(5.3*C+11*w)+w*(3.4*C-6.7*w);T<.04||(s.position.set(m.x+U*M-.14*f,T,m.z+U*f+.14*M),s.rotation.set(A%2*1.07+w*3,-m.angle,Math.cos(5.3*C+11*w)*-.5,"YXZ"),s.scale.set(1.48,.84,1),_(i))}}for(const m of[t,i,o,a])m.count&&(m.instanceMatrix.needsUpdate=!0)}}const Ph=new URL("stance-BBoY93hJ.webp",import.meta.url).href,Uh=new URL("swing-Cwej2iXe.webp",import.meta.url).href,Dh={run0:{file:"red-run.png",rect:[94,6,489,618],anchor:[181,610],height:1.7759},run1:{file:"red-run.png",rect:[724,2,495,620],anchor:[187,617],height:1.7816},run2:{file:"red-run.png",rect:[94,629,491,623],anchor:[223,613],height:1.7902},run3:{file:"red-run.png",rect:[723,622,508,631],anchor:[216,625],height:1.8132},wind:{file:"red-wind.png",rect:[128,4,921,1247],anchor:[406,1235],height:2.0113},contact:{file:"red-contact.png",rect:[213,76,831,1137],anchor:[425,1126],height:1.8048},hit:{file:"red-hit.png",rect:[102,13,1074,1220],anchor:[518,712],height:1.8827},down:{file:"red-down.png",rect:[102,30,1376,974],anchor:[703,510],height:1.5077}},Ih={run0:{file:"zina-run.png",rect:[145,66,354,520],anchor:[142,509],height:1.7808},run1:{file:"zina-run.png",rect:[703,66,482,529],anchor:[167,524],height:1.8116},run2:{file:"zina-run.png",rect:[131,663,459,509],anchor:[179,499],height:1.7432},run3:{file:"zina-run.png",rect:[698,661,479,518],anchor:[175,513],height:1.774},wind:{file:"zina-actions.png",rect:[109,78,450,526],anchor:[191,515],height:1.8076},contact:{file:"zina-actions.png",rect:[671,105,479,499],anchor:[228,488],height:1.7089},hit:{file:"zina-actions.png",rect:[87,688,440,485],anchor:[293,202],height:1.6724},down:{file:"zina-actions.png",rect:[648,809,536,300],anchor:[254,122],height:1.0309}},Nh={run0:{file:"kaban-run.png",rect:[78,0,470,622],anchor:[221,617],height:2.0393},run1:{file:"kaban-run.png",rect:[679,0,507,624],anchor:[265,621],height:2.0459},run2:{file:"kaban-run.png",rect:[77,626,476,627],anchor:[224,620],height:2.0557},run3:{file:"kaban-run.png",rect:[688,624,504,629],anchor:[227,624],height:2.0623},wind:{file:"kaban-actions.png",rect:[69,83,523,520],anchor:[259,509],height:2.0392},contact:{file:"kaban-actions.png",rect:[648,84,557,520],anchor:[286,508],height:1.8505},hit:{file:"kaban-actions.png",rect:[62,684,495,511],anchor:[305,314],height:2.0278},down:{file:"kaban-down.png",rect:[19,4,1514,1019],anchor:[847,596],height:1.8905}},Zi={red:Dh,zina:Ih,kaban:Nh},Rn=[Zi.red,Zi.zina,Zi.kaban],Oh=["run0","run1","run2","run3"];function Fh(e,n=!1){return e.phase==="down"?n?"down":"hit":e.moving&&(e.phase==="approach"||e.phase==="wind"&&e.rush>0)?Oh[Math.floor(e.walk*2/Math.PI)%4]:e.phase==="wind"?e.rush>0?"contact":"wind":e.phase==="contact"?"contact":e.phase==="follow"&&!e.role?"follow":e.role?"run2":"stance"}const It={width:3.6,height:2.8,density:320};function Bh({anchor:[e,n],rect:[,,t,i],height:r},o){const a=r/i,s=It.width/2-e*a,c=It.height/2-n*a;if(!Rn[o]||s<0||c<0||s+t*a>It.width||c+r>It.height)throw Error("Тело выходит за границы своего ряда");return[s,c+o*It.height,t*a,r].map(l=>l*It.density)}const Gh=1.99/1180,Hh={stance:[1254,1254,574,1232],wind:[1254,1254,532,1239],contact:[1254,1254,616,1202],follow:[1254,1254,634,1195],hit:[1254,1254,620,725],down:[1536,1024,805,540]};function us({rect:e,anchor:n,height:t},i,r){const[o,a,s,c]=e,[l,d]=n;if(e.length!==4||n.length!==2||![...e,i,r].every(Number.isInteger)||![l,d,t].every(Number.isFinite)||t<=0||o<0||a<0||s<=0||c<=0||o+s>i||a+c>r||l<0||d<0||l>s||d>c)throw Error("Кадр или его опора за границами листа");const u=t/c,p=new tn(s*u,t).translate((s/2-l)*u,(d-c/2)*u,0),_=p.attributes.uv;for(let g=0;g<_.count;g++)_.setXY(g,(o+_.getX(g)*s)/i,1-(a+(1-_.getY(g))*c)/r);return p}function pa(e){const[n,t,i,r]=Hh[e],o=us({rect:[0,0,n,t],anchor:[i,r],height:t*Gh},n,t);return e==="down"?o.scale(1,1/Math.sin(65*Math.PI/180),1):o}const ds=13351101,ps=.024;function kh(e){const n=e.launched?.64:.43,t=gt((ss-e.timer)/n,0,1),i=t>=.84,r=e.launched?1.83:.15,o=ps+(1-t)*(.85+(r+.85)*t),a=t*t*(3-2*t),s=.15*Math.max(0,1-t*4);return{grounded:i,turn:a,y:o,x:e.x+s*Math.cos(e.angle),z:e.z+s*Math.sin(e.angle),pitch:-Math.PI*.5*a,roll:i?0:-.12+a*.625}}const Vh={run0:{canvas:[1254,1254],feetR_L:[[207,616],[344,534]],support:"Правая пятка принимает вес",pxPerMeter:348,gripR_L:[[339,355],[409,313]],batKnob:[325,388],weaponFarPoint:[550,142]},run1:{canvas:[1254,1254],feetR_L:[[813,557],[1008,543]],support:"Пролёт, левое колено впереди",pxPerMeter:348,gripR_L:[[965,310],[1028,272]],batKnob:[941,346],weaponFarPoint:[1177,118]},run2:{canvas:[1254,1254],feetR_L:[[225,1135],[408,1242]],support:"Левая подошва принимает вес",pxPerMeter:348,gripR_L:[[333,977],[407,946]],batKnob:[314,1015],weaponFarPoint:[550,796]},run3:{canvas:[1254,1254],feetR_L:[[861,1180],[1017,1166]],support:"Пролёт, правое колено впереди",pxPerMeter:348,gripR_L:[[971,949],[1040,904]],batKnob:[953,985],weaponFarPoint:[1196,758]},wind:{canvas:[1254,1254],feetR_L:[[224,1239],[844,1197]],support:"Вес на левой, правая выставлена",pxPerMeter:620,gripR_L:[[952,375],[892,296]],batKnob:[1004,433],weaponFarPoint:[677,54]},contact:{canvas:[1254,1254],feetR_L:[[308,1202],[967,1167]],support:"Правая плоско, левая на носке",pxPerMeter:630,gripR_L:[[905,493],[839,387]],batKnob:[940,548],weaponFarPoint:[678,273],contactPoint:[678,273]},hit:{canvas:[1254,1254],feetR_L:[[600,1218],[1060,1065]],support:"Обе стопы в воздухе",pxPerMeter:648,contactPoint:[385,205]},down:{canvas:[1536,1024],feetR_L:[[1115,930],[1280,599]],support:"Затылок, верх спины, таз и пятки",pxPerMeter:646}},zh={run0:{canvas:[1254,1254],feetR_L:[[249,575],[324,487]],support:"Правая плоско, авоська опускается",pxPerMeter:292,gripR_L:[[265,267],[461,270]],weaponFarPoint:[390,507]},run1:{canvas:[1254,1254],feetR_L:[[814,540],[927,505]],support:"Пролёт с левым коленом впереди, груз отстаёт",pxPerMeter:292,gripR_L:[[736,274],[1023,231]],weaponFarPoint:[1104,386]},run2:{canvas:[1254,1254],feetR_L:[[217,1090],[402,1162]],support:"Левая плоско, груз внизу",pxPerMeter:292,gripR_L:[[247,833],[473,870]],weaponFarPoint:[511,1087]},run3:{canvas:[1254,1254],feetR_L:[[821,1107],[926,1115]],support:"Пролёт с правым коленом впереди, груз отстаёт",pxPerMeter:292,gripR_L:[[731,823],[1027,838]],weaponFarPoint:[1097,1023]},wind:{canvas:[1254,1254],feetR_L:[[201,593],[399,537]],support:"Левая несёт вес, правая вытянута. Рука с грузом над левым плечом",pxPerMeter:291,gripR_L:[[168,400],[451,110]],weaponFarPoint:[491,294]},contact:{canvas:[1254,1254],feetR_L:[[805,593],[992,545]],support:"Вес переходит на переднюю правую, левая на носке",pxPerMeter:292,gripR_L:[[716,335],[1003,152]],weaponFarPoint:[1015,455],contactPoint:[1030,362]},hit:{canvas:[1254,1254],feetR_L:[[242,1113],[422,1162]],support:"Обе стопы в воздухе, кисти пусты",pxPerMeter:290,contactPoint:[274,756]},down:{canvas:[1254,1254],feetR_L:[[1084,972],[1083,924]],support:"Затылок, спина, таз и пятки, вид сверху",pxPerMeter:291}},Wh={run0:{canvas:[1254,1254],feetR_L:[[222,617],[375,508]],support:"Правая принимает вес на кромку пятки",pxPerMeter:305},run1:{canvas:[1254,1254],feetR_L:[[867,547],[1021,540]],support:"Пролёт, левое колено высоко",pxPerMeter:305},run2:{canvas:[1254,1254],feetR_L:[[197,1124],[405,1246]],support:"Левая подошва принимает вес",pxPerMeter:305},run3:{canvas:[1254,1254],feetR_L:[[852,1140],[978,1174]],support:"Пролёт, правое колено высоко",pxPerMeter:305},wind:{canvas:[1254,1254],feetR_L:[[191,592],[465,566]],support:"Левая нагружена, локти раскрываются",pxPerMeter:255},contact:{canvas:[1254,1254],feetR_L:[[872,592],[996,554]],support:"Передняя правая нагружена. Пузо выходит вперёд, обе кисти раскрыты",pxPerMeter:281,contactPoint:[947,405]},hit:{canvas:[1254,1254],feetR_L:[[316,1184],[489,1098]],support:"Обе стопы в воздухе, кулаки раскрылись",pxPerMeter:252,contactPoint:[281,764]},down:{canvas:[1536,1024],feetR_L:[[1100,874],[1349,556]],support:"Спина, таз и пятки, вид сверху",pxPerMeter:539}},Qi={red:Vh,zina:zh,kaban:Wh},hs=48,ms=.4,Xh=[Qi.red,Qi.zina,Qi.kaban].map((e,n)=>["run0","run2"].map((t,i)=>{const{rect:r,anchor:o,height:a}=Rn[n][t];return(e[t].feetR_L[i][0]-r[0]-o[0])*a/r[3]}));function Kh(){let e;const n=new WeakMap,t=[];return i=>{for(i!==e&&(e=i,t.length=0);t.length&&i.time-t[0].time>=ms;)t.shift();for(const r of i.enemies){if(!r.moving||r.walk<=0)continue;const o=Math.floor(r.walk/Math.PI);if(n.get(r)===o)continue;n.set(r,o);const a=Xh[r.role][o%2],s=Math.atan2(i.player.x-r.x,i.player.z-r.z);t.length===hs&&t.shift(),t.push({x:r.x+a*Math.cos(s),z:r.z-a*Math.sin(s),time:i.time})}return t}}function qh(e){const n=Bt(96,96,a=>{const s=dt(716);a.strokeStyle="#c1eaff";for(let c=0;c<70;c++){const l=s()*6.28;a.lineWidth=.6+s()*2,a.beginPath(),a.arc(48,48,31+s()*13,l,l+s()*.3),a.stroke()}}),t=new kt(new tn,new bt({map:n,transparent:!0,depthWrite:!1,blending:wn}),hs);t.renderOrder=-2,e.add(t);const i=Kh(),r=new nn,o=new Oe;return r.rotation.x=-Math.PI*.5,a=>{const s=i(a);if(t.count=s.length,t.visible=t.count>0,!!t.visible){for(const[c,l]of s.entries()){const d=(a.time-l.time)/ms,u=.32+d*.88;r.position.set(l.x,.017,l.z),r.scale.set(u,u,1),r.updateMatrix(),t.setMatrixAt(c,r.matrix),t.setColorAt(c,o.setScalar(.52*(1-d)**3))}t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0),t.computeBoundingSphere()}}}const Kn=new re;function Pt(e,n,t,i,r,o){const a=2*Math.PI*r/4,s=Math.max(o-2*r,0),c=Math.PI/4;Kn.copy(n),Kn[i]=0,Kn.normalize();const l=.5*a/(a+s),d=1-Kn.angleTo(e)/c;return Math.sign(Kn[t])===1?d*l:s/(a+s)+l+l*(1-d)}class ai extends dn{constructor(n=1,t=1,i=1,r=2,o=.1){const a=r*2+1;if(o=Math.min(n/2,t/2,i/2,o),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:n,height:t,depth:i,segments:r,radius:o},a===1)return;const s=this.toNonIndexed();this.index=null,this.attributes.position=s.attributes.position,this.attributes.normal=s.attributes.normal,this.attributes.uv=s.attributes.uv;const c=new re,l=new re,d=new re(n,t,i).divideScalar(2).subScalar(o),u=this.attributes.position.array,p=this.attributes.normal.array,_=this.attributes.uv.array,g=u.length/6,m=new re,h=.5/a;for(let f=0,M=0;f<u.length;f+=3,M+=2)switch(c.fromArray(u,f),l.copy(c),l.x-=Math.sign(l.x)*h,l.y-=Math.sign(l.y)*h,l.z-=Math.sign(l.z)*h,l.normalize(),u[f+0]=d.x*Math.sign(c.x)+l.x*o,u[f+1]=d.y*Math.sign(c.y)+l.y*o,u[f+2]=d.z*Math.sign(c.z)+l.z*o,p[f+0]=l.x,p[f+1]=l.y,p[f+2]=l.z,Math.floor(f/g)){case 0:m.set(1,0,0),_[M+0]=Pt(m,l,"z","y",o,i),_[M+1]=1-Pt(m,l,"y","z",o,t);break;case 1:m.set(-1,0,0),_[M+0]=1-Pt(m,l,"z","y",o,i),_[M+1]=1-Pt(m,l,"y","z",o,t);break;case 2:m.set(0,1,0),_[M+0]=1-Pt(m,l,"x","z",o,n),_[M+1]=Pt(m,l,"z","x",o,i);break;case 3:m.set(0,-1,0),_[M+0]=1-Pt(m,l,"x","z",o,n),_[M+1]=1-Pt(m,l,"z","x",o,i);break;case 4:m.set(0,0,1),_[M+0]=1-Pt(m,l,"x","y",o,n),_[M+1]=1-Pt(m,l,"y","x",o,t);break;case 5:m.set(0,0,-1),_[M+0]=Pt(m,l,"x","y",o,n),_[M+1]=1-Pt(m,l,"y","x",o,t);break}}static fromJSON(n){return new ai(n.width,n.height,n.depth,n.segments,n.radius)}}function Mr(e){const n=new Map;for(const t of e.children){if(!(t instanceof ut)||Array.isArray(t.material))continue;t.updateMatrix(),n.has(t.material)||n.set(t.material,[]);const i=t.geometry.index?t.geometry.toNonIndexed():t.geometry.clone();n.get(t.material)?.push(i.applyMatrix4(t.matrix))}e.clear();for(const[t,i]of n)e.add(new ut(fs(i),t));return e}function _s(){const e=Bt(256,768,n=>{const t=dt(315);n.fillStyle="#bc7b45",n.fillRect(0,0,256,768);for(let i=0;i<840;i++){const r=t()*256,o=t()*1160-400;n.strokeStyle=t()<.5?"#5c240747":"#ffd58447",n.lineWidth=t()*2.2,n.beginPath(),n.moveTo(r,o),n.bezierCurveTo(r+t()*12,o+110,r-t()*12,o+180,r+1,o+420),n.stroke()}for(let i=0;i<42;i++)n.fillStyle="#280c0972",n.fillRect(256*t(),t()*768,t()*3,2+t()*22);Pi(n,43)});return new ht({map:e,bumpMap:e,bumpScale:.21,specular:9664357,shininess:27})}function Yh(){const e=Bt(512,512,n=>{const t=dt(211);n.fillStyle="#7d888f",n.fillRect(0,0,512,512);for(let i=0;i<180;i++){const r=t()*512,o=t()*512;n.strokeStyle=t()>.5?"#fcfcff6e":"#210b0b4d",n.beginPath(),n.moveTo(r,o),n.lineTo(r+t()*20-10,o+t()*48),n.stroke()}for(let i=0;i<56;i++){n.fillStyle="#641e0d70";const r=t()*512,o=t()*512;for(let a=0;a<20;a++)n.fillRect(r+t()*17,o+t()*23,4,3)}for(let i=0;i<38;i++){const r=t()*512,o=t()*512;n.fillStyle=i%3?"#3c262063":"#ffefe256";for(let a=0;a<68;a++)n.fillRect(r+t()**3*37,o+t()**2*27,1+t()*4,1+t()*3)}Pi(n,66)});return e.wrapS=e.wrapT=un,new ht({map:e,bumpMap:e,bumpScale:.74,specular:13227498,shininess:44})}function gs(e=_s(),n=Yh()){const t=new ht({color:3940375,bumpMap:e.map,bumpScale:.6,shininess:18}),i=new ht({color:12567752,specular:16777215}),r={bat:new Ot,axe:new Ot,lid:new Ot};function o(g,m,h,f=0,M=0,S=0){const x=new ut(m,h);return x.position.set(f,M,S),r[g].add(x),x}const a=[[0,-.17],[.029,-.17],[.036,-.164],[.036,-.155],[.021,-.131],[.019,.13],[.026,.31],[.053,.64],[.055,.81],[.052,.84],[.04,.854],[0,.855]],s=e.clone();s.color.setHex(16177086),s.bumpScale=.82,o("bat",new Po(a.map(([g,m])=>new st(g,m)),28),s);for(const[g,m]of[[.694,.009],[.724,.015],[.775,.006]])o("bat",new on(.055,.055,m,24),t,0,g);const c=new Po([[0,-.17],[.029,-.17],[.03,-.15],[.022,-.12],[.021,.17],[.027,.4],[.03,.62],[.032,.782],[0,.785]].map(([g,m])=>new st(g,m)),24);c.scale(1,1,1.08),o("axe",c,s);const l=new gr;l.moveTo(.085,.61),l.lineTo(.085,.75),l.lineTo(-.07,.75),l.quadraticCurveTo(-.15,.75,-.26,.81),l.quadraticCurveTo(-.292,.65,-.25,.515),l.lineTo(-.125,.61),l.lineTo(.085,.61);const d=new vr(l,{depth:.044,bevelThickness:.014,bevelSize:.01,bevelSegments:2}),u=d.getAttribute("uv"),p=d.getAttribute("position");for(let g=0;g<p.count;g++){const m=p.getX(g);u.setXY(g,(m+.31)*2.46,(p.getY(g)-.49)*2.8),p.setZ(g,.022+(p.getZ(g)-.022)*(.22+.78*yi.smoothstep(m,-.29,-.06)))}d.computeVertexNormals(),o("axe",d,n,0,0,-.022);const _=new gr;_.moveTo(-.26,.816),_.quadraticCurveTo(-.326,.65,-.25,.508),_.quadraticCurveTo(-.278,.65,-.26,.816),o("axe",new vr(_,{depth:.009,bevelThickness:.005,bevelSize:.003,bevelSegments:2}),i,0,0,-.0045);for(let g=0;g<5;g++){const m=.171+g*.019;o("axe",new on(.0265,.025,.02,20),t,0,m).rotation.z=.097}for(const g of[-.037,.037])o("axe",new Zn(.014,10,8),i,0,.688,g);for(const g of["bat","axe","lid"]){const m=g==="lid"?.0275:.0245;o(g,new on(m,m,.208,24),t);for(let h=0;h<11;h++)o(g,new on(m+.0014,m,.018,24),t,0,-.094+h*.0188).rotation.z=.15;for(const h of[-1,1])o(g,new on(m+.0018,m+.0018,.006,24),n,0,h*.103)}o("lid",new on(.341,.355,.043,42),n,0,0,-.14).rotation.x=Math.PI/2;for(const g of[.346,.301,.178,.14])o("lid",new Xa(g,.013,6,42),n,0,0,-.113);for(const g of[-1,1]){o("lid",new ai(.06,.046,.162,2,.014),n,0,.122*g,-.058),o("lid",new ai(.098,.064,.03,2,.01),n,0,.122*g,-.109),o("lid",new Zn(.016,8,6),i,0,.122*g,.021);for(let m=0;m<6;m++){const h=m*Math.PI/3;o("lid",new Zn(.011,8,6),i,.26*Math.cos(h),.26*Math.sin(h),-.14+.02*g)}}for(const g of Object.values(r))Mr(g);return r}function jh(e){const n=_s(),t=n.clone();t.color.set(4443844);const i=new ht({color:3159875}),r=new Ot,o=new Ot;e.add(r);const a=new dn,s=(g,m,h,f,M,S,x,w)=>{const A=new ut(a,w);A.position.set(m,h,f),A.scale.set(M,S,x),g.add(A)};for(const g of Ui)for(let m=0;m<3;m++){const h=xt.z+.36-.36*m,f=.43+.314*m;s(o,g.x,f,h,2.52,.092,.331,t),s(o,g.x,f-.112,h,2.48,.133,.28,i);for(const M of[-1,1])s(o,g.x+M*.85,f*.5,h,.077,f,.12,i)}for(const g of[-1,1]){for(const m of[-.22,.22])s(r,g*1.32,.24,xt.z+m,.09,.48,.117,i);s(r,g*1.32,.62,xt.z-.28,.082,.92,.058,i)}for(let g=0;g<3;g++)s(r,0,.49,xt.z-.163+g*.184,3.38,.074,.168,n);for(const g of[.785,1.015])s(r,0,g,xt.z-.284,3.38,.184,.076,t);const c=new ht({color:6723987}),l=new ht({color:11908785,specular:16499879}),d=dt(377);for(const g of[-1,1])for(let m=0;m<3;m++){const h=xt.z+.36-.36*m,f=.43+.314*m;for(const M of[-1,1])s(o,g*3+M*.82,f+.048,h,.073,.02,.071,l),s(o,g*3+M*.85,f-.07,h+.176,.069,.285,.054,i);for(let M=0;M<41;M++)s(o,g*3+d()*2.49-1.25,f+d()*.08-.04,h+.168,.01+d()*.09,.009,.006,c)}Mr(r),e.add(Mr(o));const u=new kt(a,n,24),p=new nn;e.add(u);let _=!1;return g=>{if(r.visible=!g.broken,u.visible=g.broken,!g.broken){_=!1;return}if(_)return;const m=dt(994),h=g.time-g.smashTime;for(let f=0;f<u.count;f++){const M=.53+.34*m(),S=1+m()*4,x=(S+Math.sqrt(S*S+20*M))/10,w=Math.min(h,x);p.position.set((m()-.5)*(3+w*2),Math.max(.049,M+w*S-5*w*w),xt.z+w*(m()-.65)*4),p.scale.set(.29+m()*.68,.043,.095),p.rotation.set(w*(m()-.5)*8,w*(m()-.5)*6,Math.sin(Math.PI*w/x)*1.78),h>=x&&(p.rotation.x=0),p.updateMatrix(),u.setMatrixAt(f,p.matrix),u.setColorAt(f,new Oe(f%3===0?6737151:16777215))}u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0),u.computeBoundingSphere(),_=h>1.3}}function $h(e){const n=[],t=e.nearest();t&&n.push({item:t,lit:t.y===0});for(const i of e.drops){if(i===t)continue;let r=i.y===0;if(r){const o=n.filter(({item:a})=>a.y===0&&Ze(i,a)<.6);if(o.some(({item:a})=>i.item===a.item))continue;r=!o.some(a=>a.lit)}n.push({item:i,lit:r})}return n}function Zh(e){const n=gs(),t={axe:[],bat:[],lid:[]},i=Nr();return r=>{const o={axe:0,bat:0,lid:0};for(const{item:a,lit:s}of $h(r)){const c=o[a.item]++,l=t[a.item];if(!l[c]){const _=new Ot,g=new Pr(new Ur({map:i,transparent:!0,color:16751138,blending:wn,opacity:.7,depthWrite:!1}));g.scale.set(1.13,.91,1);const m=n[a.item].clone();m.position.y=a.item==="lid"?0:-.32;const h=new Ot;h.add(m),_.add(h,g),l.push(_),e.add(_)}const d=l[c];d.visible=!0,d.position.set(a.x,.098+a.y,a.z);const[u,p]=d.children;p.visible=s,p.position.y=.137+.033*Math.sin(r.time*4),a.y===0?u.rotation.set(Math.PI/2,a.spin,0,"YXZ"):u.rotation.set(a.spin*.6,a.spin*.39,a.spin)}for(const a of["bat","axe","lid"])for(let s=o[a];s<t[a].length;s++)t[a][s].visible=!1}}function Qh(){const e=new ai(1,1,1,2,.28),n=e.getAttribute("position");for(let t=0;t<n.count;t++){const i=n.getX(t),r=n.getY(t),o=n.getZ(t),a=1+Math.min(0,r)*1.12;n.setXYZ(t,i*a,r+.07*Math.cos(8*i)*Math.min(0,r),o*a)}return e.computeVertexNormals(),new kt(e,new ht({specular:16774866,emissive:6369288,shininess:12}),96)}function Jh(e){const n=Qh(),t=new kt(new qa(1,1),new ht({specular:16762823,shininess:61}),920),i=new kt(new dn,new ht({specular:16762456,shininess:38}),288),r=new Pr(new Ur({map:Nr(),color:16763520,blending:wn,transparent:!0,depthWrite:!1}));e.add(t,i,n,r);const o=new nn,a=new Oe;return s=>{n.count=0,t.count=0,i.count=0,r.visible=!1;for(const c of s.bursts){const l=c.kind==="teeth",d=c.kind==="wood",u=c.kind==="spark",p=c.age,_=l?178:d?79:34,g=dt(913+Math.round(c.x*58+c.z*71)),m=Math.cos(c.angle),h=Math.sin(c.angle);p<.11&&(r.visible=!0,r.scale.setScalar(l?1.39:.72),r.material.opacity=.79-p*6,r.position.set(c.x-h*.18,c.y,c.z+m*.18));for(let f=0;f<_;f++){const M=l&&f%15===0,S=(g()-.61)*(l?14:7),x=g()*2.9-.68,w=(g()-.34)*6,A=.003+g()**4*(l?.021:.014),C=p+.018,U=c.x+(S*m-x*h)*C,T=c.z+(S*h+x*m)*C,R=c.y+w*C-C*C*6;if(R<.03||C>.81)continue;const L=M?n:d||u?i:t;L.count>=L.instanceMatrix.count||(o.position.set(U,R,T),M||d||u?(o.rotation.set(f+p*13,p*8,f+p*9),M?o.scale.set(.041,.059,.035).multiplyScalar(gt(1.65-p*3,.08,1)):o.scale.set(.006,.04+A*3,.007),a.set(d?13800274:M&&f%2?16773568:16764467)):(o.rotation.set(.24,c.angle,Math.atan2(w-12*C,S),"YXZ"),o.scale.set(A*(1+2.3*gt(1-5*p,0,1)),A,A),a.set(f%4===0?15862280:10289927)),o.updateMatrix(),L.setMatrixAt(L.count,o.matrix),L.setColorAt(L.count++,a))}}for(const c of[i,t,n])c.visible=c.count>0,c.visible&&(c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0),c.computeBoundingSphere())}}function vs(){return Bt(256,256,e=>{const n=dt(181);e.fillStyle="#700a0e";for(let t=0;t<190;t++){const i=n()*6.28,r=n()*115;e.beginPath(),e.arc(128+Math.cos(i)*r,128+Math.sin(i)*r,1+n()**3*(113-r)*.49,0,6.29),e.fill()}})}function em(e,n,t,i=vs()){const r=new tn(2.93,2.29).translate(-.15,.1,0),o=new bt({map:i,alphaTest:.3,transparent:!0,opacity:.67,depthWrite:!1}),a=new bt({map:t,alphaTest:.3,color:ds,transparent:!0,depthWrite:!1});a.onBeforeCompile=u=>{u.vertexShader=u.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
      vMapUv.y = (vMapUv.y + ${Rn.length-1}. - instanceColor.b) / ${Rn.length}.;`),u.fragmentShader=u.fragmentShader.replace("#include <color_fragment>","")};const s=[],c=new nn;let l=0,d;return u=>{if(u.corpses!==d||u.corpses.length<l){d=u.corpses,l=0;for(const{bodies:p,pools:_}of s)p.count=_.count=0}for(;l<u.corpses.length;){const p=u.corpses[l],_=Math.floor(l/100),g=l%100;if(!s[_]){const f=new kt(n,a,100),M=new kt(r,o,100);M.renderOrder=-3,f.renderOrder=-1/(_+1),s.push({bodies:f,pools:M}),e.add(f,M)}const{bodies:m,pools:h}=s[_];c.rotation.set(-Math.PI*.5,-p.angle,0,"YXZ"),m.setColorAt(g,new Oe(0,0,p.role)),m.instanceColor&&(m.instanceColor.needsUpdate=!0);for(const f of[m,h])c.position.set(p.x,f===m?ps:.012,p.z),c.updateMatrix(),f.setMatrixAt(g,c.matrix),f.count=g+1,f.instanceMatrix.needsUpdate=!0,f.computeBoundingSphere();l++}}}function tm(e){const n=new Lr(12179455,2.71);n.position.set(-5,9,3),e.add(new Ka(16770777,7557448,1.3),n);const t=jh(e),i=Zh(e),r=Jh(e),o=qh(e),a=Lh(e,vs());return s=>{t(s),i(s),r(s),o(s),a(s)}}class nm extends nl{constructor(n){super(n),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new sm(t)}),this.register(function(t){return new cm(t)}),this.register(function(t){return new gm(t)}),this.register(function(t){return new vm(t)}),this.register(function(t){return new Sm(t)}),this.register(function(t){return new fm(t)}),this.register(function(t){return new um(t)}),this.register(function(t){return new dm(t)}),this.register(function(t){return new pm(t)}),this.register(function(t){return new am(t)}),this.register(function(t){return new hm(t)}),this.register(function(t){return new lm(t)}),this.register(function(t){return new _m(t)}),this.register(function(t){return new mm(t)}),this.register(function(t){return new rm(t)}),this.register(function(t){return new Em(t)}),this.register(function(t){return new Mm(t)})}load(n,t,i,r){const o=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const l=Qn.extractUrlBase(n);a=Qn.resolveURL(l,this.path)}else a=Qn.extractUrlBase(n);this.manager.itemStart(n);const s=function(l){r?r(l):console.error(l),o.manager.itemError(n),o.manager.itemEnd(n)},c=new Ya(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(n,function(l){try{o.parse(l,a,function(d){t(d),o.manager.itemEnd(n)},s)}catch(d){s(d)}},i,s)}setDRACOLoader(n){return this.dracoLoader=n,this}setKTX2Loader(n){return this.ktx2Loader=n,this}setMeshoptDecoder(n){return this.meshoptDecoder=n,this}register(n){return this.pluginCallbacks.indexOf(n)===-1&&this.pluginCallbacks.push(n),this}unregister(n){return this.pluginCallbacks.indexOf(n)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(n),1),this}parse(n,t,i,r){let o;const a={},s={},c=new TextDecoder;if(typeof n=="string")o=JSON.parse(n);else if(n instanceof ArrayBuffer)if(c.decode(new Uint8Array(n,0,4))===Ss){try{a[Be.KHR_BINARY_GLTF]=new xm(n)}catch(u){r&&r(u);return}o=JSON.parse(a[Be.KHR_BINARY_GLTF].content)}else o=JSON.parse(c.decode(n));else o=n;if(o.asset===void 0||o.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new Nm(o,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){const u=this.pluginCallbacks[d](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),s[u.name]=u,a[u.name]=!0}if(o.extensionsUsed)for(let d=0;d<o.extensionsUsed.length;++d){const u=o.extensionsUsed[d],p=o.extensionsRequired||[];switch(u){case Be.KHR_MATERIALS_UNLIT:a[u]=new om;break;case Be.KHR_DRACO_MESH_COMPRESSION:a[u]=new Tm(o,this.dracoLoader);break;case Be.KHR_TEXTURE_TRANSFORM:a[u]=new Rm;break;case Be.KHR_MESH_QUANTIZATION:a[u]=new Am;break;default:p.indexOf(u)>=0&&s[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(s),l.parse(i,r)}parseAsync(n,t){const i=this;return new Promise(function(r,o){i.parse(n,t,r,o)})}}function im(){let e={};return{get:function(n){return e[n]},add:function(n,t){e[n]=t},remove:function(n){delete e[n]},removeAll:function(){e={}}}}const Be={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class rm{constructor(n){this.parser=n,this.name=Be.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const n=this.parser,t=this.parser.json.nodes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i];o.extensions&&o.extensions[this.name]&&o.extensions[this.name].light!==void 0&&n._addNodeRef(this.cache,o.extensions[this.name].light)}}_loadLight(n){const t=this.parser,i="light:"+n;let r=t.cache.get(i);if(r)return r;const o=t.json,c=((o.extensions&&o.extensions[this.name]||{}).lights||[])[n];let l;const d=new Oe(16777215);c.color!==void 0&&d.setRGB(c.color[0],c.color[1],c.color[2],Ct);const u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Lr(d),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new rl(d),l.distance=u;break;case"spot":l=new il(d),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),zt(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+n),r=Promise.resolve(l),t.cache.add(i,r),r}getDependency(n,t){if(n==="light")return this._loadLight(t)}createNodeAttachment(n){const t=this,i=this.parser,o=i.json.nodes[n],s=(o.extensions&&o.extensions[this.name]||{}).light;return s===void 0?null:this._loadLight(s).then(function(c){return i._getNodeRef(t.cache,s,c)})}}class om{constructor(){this.name=Be.KHR_MATERIALS_UNLIT}getMaterialType(){return bt}extendParams(n,t,i){const r=[];n.color=new Oe(1,1,1),n.opacity=1;const o=t.pbrMetallicRoughness;if(o){if(Array.isArray(o.baseColorFactor)){const a=o.baseColorFactor;n.color.setRGB(a[0],a[1],a[2],Ct),n.opacity=a[3]}o.baseColorTexture!==void 0&&r.push(i.assignTexture(n,"map",o.baseColorTexture,en))}return Promise.all(r)}}class am{constructor(n){this.parser=n,this.name=Be.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(n,t){const r=this.parser.json.materials[n];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const o=r.extensions[this.name].emissiveStrength;return o!==void 0&&(t.emissiveIntensity=o),Promise.resolve()}}class sm{constructor(n){this.parser=n,this.name=Be.KHR_MATERIALS_CLEARCOAT}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:jt}extendMaterialParams(n,t){const i=this.parser,r=i.json.materials[n];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const o=[],a=r.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&o.push(i.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&o.push(i.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(o.push(i.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const s=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new st(s,s)}return Promise.all(o)}}class cm{constructor(n){this.parser=n,this.name=Be.KHR_MATERIALS_DISPERSION}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:jt}extendMaterialParams(n,t){const r=this.parser.json.materials[n];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const o=r.extensions[this.name];return t.dispersion=o.dispersion!==void 0?o.dispersion:0,Promise.resolve()}}class lm{constructor(n){this.parser=n,this.name=Be.KHR_MATERIALS_IRIDESCENCE}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:jt}extendMaterialParams(n,t){const i=this.parser,r=i.json.materials[n];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const o=[],a=r.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&o.push(i.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&o.push(i.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(o)}}class fm{constructor(n){this.parser=n,this.name=Be.KHR_MATERIALS_SHEEN}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:jt}extendMaterialParams(n,t){const i=this.parser,r=i.json.materials[n];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const o=[];t.sheenColor=new Oe(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=r.extensions[this.name];if(a.sheenColorFactor!==void 0){const s=a.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],Ct)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&o.push(i.assignTexture(t,"sheenColorMap",a.sheenColorTexture,en)),a.sheenRoughnessTexture!==void 0&&o.push(i.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(o)}}class um{constructor(n){this.parser=n,this.name=Be.KHR_MATERIALS_TRANSMISSION}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:jt}extendMaterialParams(n,t){const i=this.parser,r=i.json.materials[n];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const o=[],a=r.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&o.push(i.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(o)}}class dm{constructor(n){this.parser=n,this.name=Be.KHR_MATERIALS_VOLUME}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:jt}extendMaterialParams(n,t){const i=this.parser,r=i.json.materials[n];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const o=[],a=r.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&o.push(i.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const s=a.attenuationColor||[1,1,1];return t.attenuationColor=new Oe().setRGB(s[0],s[1],s[2],Ct),Promise.all(o)}}class pm{constructor(n){this.parser=n,this.name=Be.KHR_MATERIALS_IOR}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:jt}extendMaterialParams(n,t){const r=this.parser.json.materials[n];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const o=r.extensions[this.name];return t.ior=o.ior!==void 0?o.ior:1.5,Promise.resolve()}}class hm{constructor(n){this.parser=n,this.name=Be.KHR_MATERIALS_SPECULAR}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:jt}extendMaterialParams(n,t){const i=this.parser,r=i.json.materials[n];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const o=[],a=r.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&o.push(i.assignTexture(t,"specularIntensityMap",a.specularTexture));const s=a.specularColorFactor||[1,1,1];return t.specularColor=new Oe().setRGB(s[0],s[1],s[2],Ct),a.specularColorTexture!==void 0&&o.push(i.assignTexture(t,"specularColorMap",a.specularColorTexture,en)),Promise.all(o)}}class mm{constructor(n){this.parser=n,this.name=Be.EXT_MATERIALS_BUMP}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:jt}extendMaterialParams(n,t){const i=this.parser,r=i.json.materials[n];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const o=[],a=r.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&o.push(i.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(o)}}class _m{constructor(n){this.parser=n,this.name=Be.KHR_MATERIALS_ANISOTROPY}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:jt}extendMaterialParams(n,t){const i=this.parser,r=i.json.materials[n];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const o=[],a=r.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&o.push(i.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(o)}}class gm{constructor(n){this.parser=n,this.name=Be.KHR_TEXTURE_BASISU}loadTexture(n){const t=this.parser,i=t.json,r=i.textures[n];if(!r.extensions||!r.extensions[this.name])return null;const o=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(n,o.source,a)}}class vm{constructor(n){this.parser=n,this.name=Be.EXT_TEXTURE_WEBP}loadTexture(n){const t=this.name,i=this.parser,r=i.json,o=r.textures[n];if(!o.extensions||!o.extensions[t])return null;const a=o.extensions[t],s=r.images[a.source];let c=i.textureLoader;if(s.uri){const l=i.options.manager.getHandler(s.uri);l!==null&&(c=l)}return i.loadTextureImage(n,a.source,c)}}class Sm{constructor(n){this.parser=n,this.name=Be.EXT_TEXTURE_AVIF}loadTexture(n){const t=this.name,i=this.parser,r=i.json,o=r.textures[n];if(!o.extensions||!o.extensions[t])return null;const a=o.extensions[t],s=r.images[a.source];let c=i.textureLoader;if(s.uri){const l=i.options.manager.getHandler(s.uri);l!==null&&(c=l)}return i.loadTextureImage(n,a.source,c)}}class Em{constructor(n){this.name=Be.EXT_MESHOPT_COMPRESSION,this.parser=n}loadBufferView(n){const t=this.parser.json,i=t.bufferViews[n];if(i.extensions&&i.extensions[this.name]){const r=i.extensions[this.name],o=this.parser.getDependency("buffer",r.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return o.then(function(s){const c=r.byteOffset||0,l=r.byteLength||0,d=r.count,u=r.byteStride,p=new Uint8Array(s,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(d,u,p,r.mode,r.filter).then(function(_){return _.buffer}):a.ready.then(function(){const _=new ArrayBuffer(d*u);return a.decodeGltfBuffer(new Uint8Array(_),d,u,p,r.mode,r.filter),_})})}else return null}}class Mm{constructor(n){this.name=Be.EXT_MESH_GPU_INSTANCING,this.parser=n}createNodeMesh(n){const t=this.parser.json,i=t.nodes[n];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const r=t.meshes[i.mesh];for(const l of r.primitives)if(l.mode!==Ut.TRIANGLES&&l.mode!==Ut.TRIANGLE_STRIP&&l.mode!==Ut.TRIANGLE_FAN&&l.mode!==void 0)return null;const a=i.extensions[this.name].attributes,s=[],c={};for(const l in a)s.push(this.parser.getDependency("accessor",a[l]).then(d=>(c[l]=d,c[l])));return s.length<1?null:(s.push(this.parser.createNodeMesh(n)),Promise.all(s).then(l=>{const d=l.pop(),u=d.isGroup?d.children:[d],p=l[0].count,_=[];for(const g of u){const m=new Yt,h=new re,f=new Hn,M=new re(1,1,1),S=new kt(g.geometry,g.material,p);for(let x=0;x<p;x++)c.TRANSLATION&&h.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&f.fromBufferAttribute(c.ROTATION,x),c.SCALE&&M.fromBufferAttribute(c.SCALE,x),S.setMatrixAt(x,m.compose(h,f,M));for(const x in c)if(x==="_COLOR_0"){const w=c[x];S.instanceColor=new ol(w.array,w.itemSize,w.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,c[x]);nn.prototype.copy.call(S,g),this.parser.assignFinalMaterial(S),_.push(S)}return d.isGroup?(d.clear(),d.add(..._),d):_[0]}))}}const Ss="glTF",qn=12,ha={JSON:1313821514,BIN:5130562};class xm{constructor(n){this.name=Be.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(n,0,qn),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(n.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ss)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const r=this.header.length-qn,o=new DataView(n,qn);let a=0;for(;a<r;){const s=o.getUint32(a,!0);a+=4;const c=o.getUint32(a,!0);if(a+=4,c===ha.JSON){const l=new Uint8Array(n,qn+a,s);this.content=i.decode(l)}else if(c===ha.BIN){const l=qn+a;this.body=n.slice(l,l+s)}a+=s}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Tm{constructor(n,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Be.KHR_DRACO_MESH_COMPRESSION,this.json=n,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(n,t){const i=this.json,r=this.dracoLoader,o=n.extensions[this.name].bufferView,a=n.extensions[this.name].attributes,s={},c={},l={};for(const d in a){const u=xr[d]||d.toLowerCase();s[u]=a[d]}for(const d in n.attributes){const u=xr[d]||d.toLowerCase();if(a[d]!==void 0){const p=i.accessors[n.attributes[d]],_=On[p.componentType];l[u]=_.name,c[u]=p.normalized===!0}}return t.getDependency("bufferView",o).then(function(d){return new Promise(function(u,p){r.decodeDracoFile(d,function(_){for(const g in _.attributes){const m=_.attributes[g],h=c[g];h!==void 0&&(m.normalized=h)}u(_)},s,l,Ct,p)})})}}class Rm{constructor(){this.name=Be.KHR_TEXTURE_TRANSFORM}extendTexture(n,t){return(t.texCoord===void 0||t.texCoord===n.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(n=n.clone(),t.texCoord!==void 0&&(n.channel=t.texCoord),t.offset!==void 0&&n.offset.fromArray(t.offset),t.rotation!==void 0&&(n.rotation=t.rotation),t.scale!==void 0&&n.repeat.fromArray(t.scale),n.needsUpdate=!0),n}}class Am{constructor(){this.name=Be.KHR_MESH_QUANTIZATION}}class Es extends gl{constructor(n,t,i,r){super(n,t,i,r)}copySampleValue_(n){const t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,o=n*r*3+r;for(let a=0;a!==r;a++)t[a]=i[o+a];return t}interpolate_(n,t,i,r){const o=this.resultBuffer,a=this.sampleValues,s=this.valueSize,c=s*2,l=s*3,d=r-t,u=(i-t)/d,p=u*u,_=p*u,g=n*l,m=g-l,h=-2*_+3*p,f=_-p,M=1-h,S=f-p+u;for(let x=0;x!==s;x++){const w=a[m+x+s],A=a[m+x+c]*d,C=a[g+x+s],U=a[g+x]*d;o[x]=M*w+S*A+h*C+f*U}return o}}const bm=new Hn;class wm extends Es{interpolate_(n,t,i,r){const o=super.interpolate_(n,t,i,r);return bm.fromArray(o).normalize().toArray(o),o}}const Ut={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},On={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ma={9728:xn,9729:qt,9984:wa,9985:vi,9986:Yn,9987:sn},_a={33071:ba,33648:yr,10497:un},Ji={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},xr={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},rn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Cm={CUBICSPLINE:void 0,LINEAR:Ja,STEP:ml},er={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function ym(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new ja({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Bn})),e.DefaultMaterial}function vn(e,n,t){for(const i in t.extensions)e[i]===void 0&&(n.userData.gltfExtensions=n.userData.gltfExtensions||{},n.userData.gltfExtensions[i]=t.extensions[i])}function zt(e,n){n.extras!==void 0&&(typeof n.extras=="object"?Object.assign(e.userData,n.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+n.extras))}function Lm(e,n,t){let i=!1,r=!1,o=!1;for(let l=0,d=n.length;l<d;l++){const u=n[l];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(r=!0),u.COLOR_0!==void 0&&(o=!0),i&&r&&o)break}if(!i&&!r&&!o)return Promise.resolve(e);const a=[],s=[],c=[];for(let l=0,d=n.length;l<d;l++){const u=n[l];if(i){const p=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):e.attributes.position;a.push(p)}if(r){const p=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):e.attributes.normal;s.push(p)}if(o){const p=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):e.attributes.color;c.push(p)}}return Promise.all([Promise.all(a),Promise.all(s),Promise.all(c)]).then(function(l){const d=l[0],u=l[1],p=l[2];return i&&(e.morphAttributes.position=d),r&&(e.morphAttributes.normal=u),o&&(e.morphAttributes.color=p),e.morphTargetsRelative=!0,e})}function Pm(e,n){if(e.updateMorphTargets(),n.weights!==void 0)for(let t=0,i=n.weights.length;t<i;t++)e.morphTargetInfluences[t]=n.weights[t];if(n.extras&&Array.isArray(n.extras.targetNames)){const t=n.extras.targetNames;if(e.morphTargetInfluences.length===t.length){e.morphTargetDictionary={};for(let i=0,r=t.length;i<r;i++)e.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Um(e){let n;const t=e.extensions&&e.extensions[Be.KHR_DRACO_MESH_COMPRESSION];if(t?n="draco:"+t.bufferView+":"+t.indices+":"+tr(t.attributes):n=e.indices+":"+tr(e.attributes)+":"+e.mode,e.targets!==void 0)for(let i=0,r=e.targets.length;i<r;i++)n+=":"+tr(e.targets[i]);return n}function tr(e){let n="";const t=Object.keys(e).sort();for(let i=0,r=t.length;i<r;i++)n+=t[i]+":"+e[t[i]]+";";return n}function Tr(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Dm(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?"image/jpeg":e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?"image/webp":e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Im=new Yt;class Nm{constructor(n={},t={}){this.json=n,this.extensions={},this.plugins={},this.options=t,this.cache=new im,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,r=-1,o=!1,a=-1;if(typeof navigator<"u"){const s=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(s)===!0;const c=s.match(/Version\/(\d+)/);r=i&&c?parseInt(c[1],10):-1,o=s.indexOf("Firefox")>-1,a=o?s.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&r<17||o&&a<98?this.textureLoader=new Dr(this.options.manager):this.textureLoader=new al(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ya(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(n){this.extensions=n}setPlugins(n){this.plugins=n}parse(n,t){const i=this,r=this.json,o=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){const s={scene:a[0][r.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:r.asset,parser:i,userData:{}};return vn(o,s,r),zt(s,r),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(s)})).then(function(){for(const c of s.scenes)c.updateMatrixWorld();n(s)})}).catch(t)}_markDefs(){const n=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let r=0,o=t.length;r<o;r++){const a=t[r].joints;for(let s=0,c=a.length;s<c;s++)n[a[s]].isBone=!0}for(let r=0,o=n.length;r<o;r++){const a=n[r];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(n,t){t!==void 0&&(n.refs[t]===void 0&&(n.refs[t]=n.uses[t]=0),n.refs[t]++)}_getNodeRef(n,t,i){if(n.refs[t]<=1)return i;const r=i.clone(),o=(a,s)=>{const c=this.associations.get(a);c!=null&&this.associations.set(s,c);for(const[l,d]of a.children.entries())o(d,s.children[l])};return o(i,r),r.name+="_instance_"+n.uses[t]++,r}_invokeOne(n){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const r=n(t[i]);if(r)return r}return null}_invokeAll(n){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let r=0;r<t.length;r++){const o=n(t[r]);o&&i.push(o)}return i}getDependency(n,t){const i=n+":"+t;let r=this.cache.get(i);if(!r){switch(n){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(o){return o.loadNode&&o.loadNode(t)});break;case"mesh":r=this._invokeOne(function(o){return o.loadMesh&&o.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(o){return o.loadBufferView&&o.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(o){return o.loadMaterial&&o.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(o){return o.loadTexture&&o.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(o){return o.loadAnimation&&o.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(o){return o!=this&&o.getDependency&&o.getDependency(n,t)}),!r)throw new Error("Unknown type: "+n);break}this.cache.add(i,r)}return r}getDependencies(n){let t=this.cache.get(n);if(!t){const i=this,r=this.json[n+(n==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(o,a){return i.getDependency(n,a)})),this.cache.add(n,t)}return t}loadBuffer(n){const t=this.json.buffers[n],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&n===0)return Promise.resolve(this.extensions[Be.KHR_BINARY_GLTF].body);const r=this.options;return new Promise(function(o,a){i.load(Qn.resolveURL(t.uri,r.path),o,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(n){const t=this.json.bufferViews[n];return this.getDependency("buffer",t.buffer).then(function(i){const r=t.byteLength||0,o=t.byteOffset||0;return i.slice(o,o+r)})}loadAccessor(n){const t=this,i=this.json,r=this.json.accessors[n];if(r.bufferView===void 0&&r.sparse===void 0){const a=Ji[r.type],s=On[r.componentType],c=r.normalized===!0,l=new s(r.count*a);return Promise.resolve(new fn(l,a,c))}const o=[];return r.bufferView!==void 0?o.push(this.getDependency("bufferView",r.bufferView)):o.push(null),r.sparse!==void 0&&(o.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),o.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(o).then(function(a){const s=a[0],c=Ji[r.type],l=On[r.componentType],d=l.BYTES_PER_ELEMENT,u=d*c,p=r.byteOffset||0,_=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,g=r.normalized===!0;let m,h;if(_&&_!==u){const f=Math.floor(p/_),M="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+f+":"+r.count;let S=t.cache.get(M);S||(m=new l(s,f*_,r.count*_/d),S=new sl(m,_/d),t.cache.add(M,S)),h=new _l(S,c,p%_/d,g)}else s===null?m=new l(r.count*c):m=new l(s,p,r.count*c),h=new fn(m,c,g);if(r.sparse!==void 0){const f=Ji.SCALAR,M=On[r.sparse.indices.componentType],S=r.sparse.indices.byteOffset||0,x=r.sparse.values.byteOffset||0,w=new M(a[1],S,r.sparse.count*f),A=new l(a[2],x,r.sparse.count*c);s!==null&&(h=new fn(h.array.slice(),h.itemSize,h.normalized)),h.normalized=!1;for(let C=0,U=w.length;C<U;C++){const T=w[C];if(h.setX(T,A[C*c]),c>=2&&h.setY(T,A[C*c+1]),c>=3&&h.setZ(T,A[C*c+2]),c>=4&&h.setW(T,A[C*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}h.normalized=g}return h})}loadTexture(n){const t=this.json,i=this.options,o=t.textures[n].source,a=t.images[o];let s=this.textureLoader;if(a.uri){const c=i.manager.getHandler(a.uri);c!==null&&(s=c)}return this.loadTextureImage(n,o,s)}loadTextureImage(n,t,i){const r=this,o=this.json,a=o.textures[n],s=o.images[t],c=(s.uri||s.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,i).then(function(d){d.flipY=!1,d.name=a.name||s.name||"",d.name===""&&typeof s.uri=="string"&&s.uri.startsWith("data:image/")===!1&&(d.name=s.uri);const p=(o.samplers||{})[a.sampler]||{};return d.magFilter=ma[p.magFilter]||qt,d.minFilter=ma[p.minFilter]||sn,d.wrapS=_a[p.wrapS]||un,d.wrapT=_a[p.wrapT]||un,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==xn&&d.minFilter!==qt,r.associations.set(d,{textures:n}),d}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(n,t){const i=this,r=this.json,o=this.options;if(this.sourceCache[n]!==void 0)return this.sourceCache[n].then(u=>u.clone());const a=r.images[n],s=self.URL||self.webkitURL;let c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=i.getDependency("bufferView",a.bufferView).then(function(u){l=!0;const p=new Blob([u],{type:a.mimeType});return c=s.createObjectURL(p),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+n+" is missing URI and bufferView");const d=Promise.resolve(c).then(function(u){return new Promise(function(p,_){let g=p;t.isImageBitmapLoader===!0&&(g=function(m){const h=new mr(m);h.needsUpdate=!0,p(h)}),t.load(Qn.resolveURL(u,o.path),g,void 0,_)})}).then(function(u){return l===!0&&s.revokeObjectURL(c),zt(u,a),u.userData.mimeType=a.mimeType||Dm(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[n]=d,d}assignTexture(n,t,i,r){const o=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),o.extensions[Be.KHR_TEXTURE_TRANSFORM]){const s=i.extensions!==void 0?i.extensions[Be.KHR_TEXTURE_TRANSFORM]:void 0;if(s){const c=o.associations.get(a);a=o.extensions[Be.KHR_TEXTURE_TRANSFORM].extendTexture(a,s),o.associations.set(a,c)}}return r!==void 0&&(a.colorSpace=r),n[t]=a,a})}assignFinalMaterial(n){const t=n.geometry;let i=n.material;const r=t.attributes.tangent===void 0,o=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(n.isPoints){const s="PointsMaterial:"+i.uuid;let c=this.cache.get(s);c||(c=new cl,zi.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(s,c)),i=c}else if(n.isLine){const s="LineBasicMaterial:"+i.uuid;let c=this.cache.get(s);c||(c=new ll,zi.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(s,c)),i=c}if(r||o||a){let s="ClonedMaterial:"+i.uuid+":";r&&(s+="derivative-tangents:"),o&&(s+="vertex-colors:"),a&&(s+="flat-shading:");let c=this.cache.get(s);c||(c=i.clone(),o&&(c.vertexColors=!0),a&&(c.flatShading=!0),r&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(s,c),this.associations.set(c,this.associations.get(i))),i=c}n.material=i}getMaterialType(){return ja}loadMaterial(n){const t=this,i=this.json,r=this.extensions,o=i.materials[n];let a;const s={},c=o.extensions||{},l=[];if(c[Be.KHR_MATERIALS_UNLIT]){const u=r[Be.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(s,o,t))}else{const u=o.pbrMetallicRoughness||{};if(s.color=new Oe(1,1,1),s.opacity=1,Array.isArray(u.baseColorFactor)){const p=u.baseColorFactor;s.color.setRGB(p[0],p[1],p[2],Ct),s.opacity=p[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(s,"map",u.baseColorTexture,en)),s.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,s.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(s,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(s,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(p){return p.getMaterialType&&p.getMaterialType(n)}),l.push(Promise.all(this._invokeAll(function(p){return p.extendMaterialParams&&p.extendMaterialParams(n,s)})))}o.doubleSided===!0&&(s.side=Nt);const d=o.alphaMode||er.OPAQUE;if(d===er.BLEND?(s.transparent=!0,s.depthWrite=!1):(s.transparent=!1,d===er.MASK&&(s.alphaTest=o.alphaCutoff!==void 0?o.alphaCutoff:.5)),o.normalTexture!==void 0&&a!==bt&&(l.push(t.assignTexture(s,"normalMap",o.normalTexture)),s.normalScale=new st(1,1),o.normalTexture.scale!==void 0)){const u=o.normalTexture.scale;s.normalScale.set(u,u)}if(o.occlusionTexture!==void 0&&a!==bt&&(l.push(t.assignTexture(s,"aoMap",o.occlusionTexture)),o.occlusionTexture.strength!==void 0&&(s.aoMapIntensity=o.occlusionTexture.strength)),o.emissiveFactor!==void 0&&a!==bt){const u=o.emissiveFactor;s.emissive=new Oe().setRGB(u[0],u[1],u[2],Ct)}return o.emissiveTexture!==void 0&&a!==bt&&l.push(t.assignTexture(s,"emissiveMap",o.emissiveTexture,en)),Promise.all(l).then(function(){const u=new a(s);return o.name&&(u.name=o.name),zt(u,o),t.associations.set(u,{materials:n}),o.extensions&&vn(r,u,o),u})}createUniqueName(n){const t=fl.sanitizeNodeName(n||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(n){const t=this,i=this.extensions,r=this.primitiveCache;function o(s){return i[Be.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(s,t).then(function(c){return ga(c,s,t)})}const a=[];for(let s=0,c=n.length;s<c;s++){const l=n[s],d=Um(l),u=r[d];if(u)a.push(u.promise);else{let p;l.extensions&&l.extensions[Be.KHR_DRACO_MESH_COMPRESSION]?p=o(l):p=ga(new kn,l,t),r[d]={primitive:l,promise:p},a.push(p)}}return Promise.all(a)}loadMesh(n){const t=this,i=this.json,r=this.extensions,o=i.meshes[n],a=o.primitives,s=[];for(let c=0,l=a.length;c<l;c++){const d=a[c].material===void 0?ym(this.cache):this.getDependency("material",a[c].material);s.push(d)}return s.push(t.loadGeometries(a)),Promise.all(s).then(function(c){const l=c.slice(0,c.length-1),d=c[c.length-1],u=[];for(let _=0,g=d.length;_<g;_++){const m=d[_],h=a[_];let f;const M=l[_];if(h.mode===Ut.TRIANGLES||h.mode===Ut.TRIANGLE_STRIP||h.mode===Ut.TRIANGLE_FAN||h.mode===void 0)f=o.isSkinnedMesh===!0?new $a(m,M):new ut(m,M),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),h.mode===Ut.TRIANGLE_STRIP?f.geometry=da(f.geometry,Wa):h.mode===Ut.TRIANGLE_FAN&&(f.geometry=da(f.geometry,_r));else if(h.mode===Ut.LINES)f=new Za(m,M);else if(h.mode===Ut.LINE_STRIP)f=new ul(m,M);else if(h.mode===Ut.LINE_LOOP)f=new dl(m,M);else if(h.mode===Ut.POINTS)f=new pl(m,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+h.mode);Object.keys(f.geometry.morphAttributes).length>0&&Pm(f,o),f.name=t.createUniqueName(o.name||"mesh_"+n),zt(f,o),h.extensions&&vn(r,f,h),t.assignFinalMaterial(f),u.push(f)}for(let _=0,g=u.length;_<g;_++)t.associations.set(u[_],{meshes:n,primitives:_});if(u.length===1)return o.extensions&&vn(r,u[0],o),u[0];const p=new Ot;o.extensions&&vn(r,p,o),t.associations.set(p,{meshes:n});for(let _=0,g=u.length;_<g;_++)p.add(u[_]);return p})}loadCamera(n){let t;const i=this.json.cameras[n],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new ln(yi.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(t=new Va(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),zt(t,i),Promise.resolve(t)}loadSkin(n){const t=this.json.skins[n],i=[];for(let r=0,o=t.joints.length;r<o;r++)i.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){const o=r.pop(),a=r,s=[],c=[];for(let l=0,d=a.length;l<d;l++){const u=a[l];if(u){s.push(u);const p=new Yt;o!==null&&p.fromArray(o.array,l*16),c.push(p)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Qa(s,c)})}loadAnimation(n){const t=this.json,i=this,r=t.animations[n],o=r.name?r.name:"animation_"+n,a=[],s=[],c=[],l=[],d=[];for(let u=0,p=r.channels.length;u<p;u++){const _=r.channels[u],g=r.samplers[_.sampler],m=_.target,h=m.node,f=r.parameters!==void 0?r.parameters[g.input]:g.input,M=r.parameters!==void 0?r.parameters[g.output]:g.output;m.node!==void 0&&(a.push(this.getDependency("node",h)),s.push(this.getDependency("accessor",f)),c.push(this.getDependency("accessor",M)),l.push(g),d.push(m))}return Promise.all([Promise.all(a),Promise.all(s),Promise.all(c),Promise.all(l),Promise.all(d)]).then(function(u){const p=u[0],_=u[1],g=u[2],m=u[3],h=u[4],f=[];for(let S=0,x=p.length;S<x;S++){const w=p[S],A=_[S],C=g[S],U=m[S],T=h[S];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();const R=i._createAnimationTracks(w,A,C,U,T);if(R)for(let L=0;L<R.length;L++)f.push(R[L])}const M=new hl(o,void 0,f);return zt(M,r),M})}createNodeMesh(n){const t=this.json,i=this,r=t.nodes[n];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(o){const a=i._getNodeRef(i.meshCache,r.mesh,o);return r.weights!==void 0&&a.traverse(function(s){if(s.isMesh)for(let c=0,l=r.weights.length;c<l;c++)s.morphTargetInfluences[c]=r.weights[c]}),a})}loadNode(n){const t=this.json,i=this,r=t.nodes[n],o=i._loadNodeShallow(n),a=[],s=r.children||[];for(let l=0,d=s.length;l<d;l++)a.push(i.getDependency("node",s[l]));const c=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([o,Promise.all(a),c]).then(function(l){const d=l[0],u=l[1],p=l[2];p!==null&&d.traverse(function(_){_.isSkinnedMesh&&_.bind(p,Im)});for(let _=0,g=u.length;_<g;_++)d.add(u[_]);return d})}_loadNodeShallow(n){const t=this.json,i=this.extensions,r=this;if(this.nodeCache[n]!==void 0)return this.nodeCache[n];const o=t.nodes[n],a=o.name?r.createUniqueName(o.name):"",s=[],c=r._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(n)});return c&&s.push(c),o.camera!==void 0&&s.push(r.getDependency("camera",o.camera).then(function(l){return r._getNodeRef(r.cameraCache,o.camera,l)})),r._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(n)}).forEach(function(l){s.push(l)}),this.nodeCache[n]=Promise.all(s).then(function(l){let d;if(o.isBone===!0?d=new Sr:l.length>1?d=new Ot:l.length===1?d=l[0]:d=new nn,d!==l[0])for(let u=0,p=l.length;u<p;u++)d.add(l[u]);if(o.name&&(d.userData.name=o.name,d.name=a),zt(d,o),o.extensions&&vn(i,d,o),o.matrix!==void 0){const u=new Yt;u.fromArray(o.matrix),d.applyMatrix4(u)}else o.translation!==void 0&&d.position.fromArray(o.translation),o.rotation!==void 0&&d.quaternion.fromArray(o.rotation),o.scale!==void 0&&d.scale.fromArray(o.scale);if(!r.associations.has(d))r.associations.set(d,{});else if(o.mesh!==void 0&&r.meshCache.refs[o.mesh]>1){const u=r.associations.get(d);r.associations.set(d,{...u})}return r.associations.get(d).nodes=n,d}),this.nodeCache[n]}loadScene(n){const t=this.extensions,i=this.json.scenes[n],r=this,o=new Ot;i.name&&(o.name=r.createUniqueName(i.name)),zt(o,i),i.extensions&&vn(t,o,i);const a=i.nodes||[],s=[];for(let c=0,l=a.length;c<l;c++)s.push(r.getDependency("node",a[c]));return Promise.all(s).then(function(c){for(let d=0,u=c.length;d<u;d++)o.add(c[d]);const l=d=>{const u=new Map;for(const[p,_]of r.associations)(p instanceof zi||p instanceof mr)&&u.set(p,_);return d.traverse(p=>{const _=r.associations.get(p);_!=null&&u.set(p,_)}),u};return r.associations=l(o),o})}_createAnimationTracks(n,t,i,r,o){const a=[],s=n.name?n.name:n.uuid,c=[];rn[o.path]===rn.weights?n.traverse(function(p){p.morphTargetInfluences&&c.push(p.name?p.name:p.uuid)}):c.push(s);let l;switch(rn[o.path]){case rn.weights:l=Do;break;case rn.rotation:l=Io;break;case rn.translation:case rn.scale:l=Uo;break;default:i.itemSize===1?l=Do:l=Uo;break}const d=r.interpolation!==void 0?Cm[r.interpolation]:Ja,u=this._getArrayFromAccessor(i);for(let p=0,_=c.length;p<_;p++){const g=new l(c[p]+"."+rn[o.path],t.array,u,d);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(n){let t=n.array;if(n.normalized){const i=Tr(t.constructor),r=new Float32Array(t.length);for(let o=0,a=t.length;o<a;o++)r[o]=t[o]*i;t=r}return t}_createCubicSplineTrackInterpolant(n){n.createInterpolant=function(i){const r=this instanceof Io?wm:Es;return new r(this.times,this.values,this.getValueSize()/3,i)},n.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Om(e,n,t){const i=n.attributes,r=new vl;if(i.POSITION!==void 0){const s=t.json.accessors[i.POSITION],c=s.min,l=s.max;if(c!==void 0&&l!==void 0){if(r.set(new re(c[0],c[1],c[2]),new re(l[0],l[1],l[2])),s.normalized){const d=Tr(On[s.componentType]);r.min.multiplyScalar(d),r.max.multiplyScalar(d)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const o=n.targets;if(o!==void 0){const s=new re,c=new re;for(let l=0,d=o.length;l<d;l++){const u=o[l];if(u.POSITION!==void 0){const p=t.json.accessors[u.POSITION],_=p.min,g=p.max;if(_!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(_[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(_[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(_[2]),Math.abs(g[2]))),p.normalized){const m=Tr(On[p.componentType]);c.multiplyScalar(m)}s.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(s)}e.boundingBox=r;const a=new Sl;r.getCenter(a.center),a.radius=r.min.distanceTo(r.max)/2,e.boundingSphere=a}function ga(e,n,t){const i=n.attributes,r=[];function o(a,s){return t.getDependency("accessor",a).then(function(c){e.setAttribute(s,c)})}for(const a in i){const s=xr[a]||a.toLowerCase();s in e.attributes||r.push(o(i[a],s))}if(n.indices!==void 0&&!e.index){const a=t.getDependency("accessor",n.indices).then(function(s){e.setIndex(s)});r.push(a)}return rt.workingColorSpace!==Ct&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${rt.workingColorSpace}" not supported.`),zt(e,n),Om(e,n,t),Promise.all(r).then(function(){return n.targets!==void 0?Lm(e,n.targets,t):e})}const Fm=""+new URL("boxer-BBr-8-79.glb",import.meta.url).href,nr=new re(1,0,0),Fn=new re(0,1,0),$n=new re(0,0,1),va=new re(0,0,-1),Ms=Math.atan(.35),xs=new re(0,-.014,-.069),Bm=new re(-.022,.014,-.105),Ts=55,Rr=.303,Sa=Math.tan(Ts*Math.PI/360),Dt=(e,n)=>new Hn().setFromAxisAngle(e,n);function Rs(e){const n=Dt(Fn,-Ms).multiply(Dt($n,Math.PI/2));return e==="axe"&&n.multiply(Dt(Fn,-Math.PI/2)),{rotation:n,scale:e==="lid"?.6:.68}}function Wt(e,n,t){const i=gt((t-e)/(n-e),0,1);return i*i*(3-2*i)}function Ea(e){if(!e||e.age<0||!(e.contact>0&&e.end>e.contact)||!(e.age<e.end))return{drive:0,load:0,carry:0,kick:0,turn:0,returning:0};const n=Math.min(1,e.age/e.contact),t=Math.max(0,(e.age-e.contact-(e.hit?oi:0))/(e.end-e.contact)),i=e.weapon==="bat"||e.weapon==="axe",r=e.hand===-1,o=Wt(i?.26:.11,.94,t),a=i?.39:r?.07:.2,s=Math.max(0,(n-a)/(1-a))**(i?1.65:1.54)*(1-o),c=Wt(0,a+.09,n)*(1-Wt(a+.09,.94,n)),l=e.weapon==="bat"?.57:e.weapon==="axe"?.34:0,d=Wt(0,i?.29:.2,t)*(1-o)*(e.hit?l:1),u=e.hit?Wt(0,.14,t)*(1-Wt(.14,.46,t)):0,p=Wt(.02,.96,n)*(1-Wt(.17,.9,t));return{drive:s,load:c,carry:d,kick:u,turn:p,returning:Math.sin(o*Math.PI)}}function Gm(e,n,t,i){const r=e.attack,o=t===1&&i!=="bat",a=new re(-.05,o?.16:-.085,-1);if(r?.hand!==t)return{ray:a,range:1.8};const s=r.age<r.contact&&i?e.targets(i).at(-1):void 0,c=s?{x:s.x,y:o?1.59:1.19,z:s.z}:r.aim;if(!c)return{ray:a,range:1.8};const l=new re(c.x,c.y,c.z).project(n);return!Number.isFinite(l.x+l.y+l.z)||l.z>1||l.z<-1?{ray:a,range:1.8}:{ray:new re(gt(t*l.x*n.aspect*Sa,-.48,.53),gt(l.y*Sa,-.29,.34),-1),range:Math.hypot(c.x-e.player.x,c.z-e.player.z)}}function Ma(e,n,t,i){const r=n.clone().sub(e),o=r.length();r.normalize();const a=.323,s=Rr,c=(a**2-s**2+o*o)/(2*o),l=Math.sqrt(Math.max(0,a**2-c**2)),d=new re(t,-1+i,.12);return d.addScaledVector(r,-d.dot(r)).normalize(),e.clone().addScaledVector(r,c).addScaledVector(d,l)}function Ar(e,n){const t=n.clone().addScaledVector(e,-n.dot(e)).normalize().negate(),i=e.clone().negate(),r=new re().crossVectors(t,i);return new Hn().setFromRotationMatrix(new Yt().makeBasis(i,r,t)).multiply(Dt(Fn,Ms))}function Hm(e,n,t){const i=e==="axe",r=i?Math.atan2(.286,.67):0,o=(i?Math.hypot(.286,.67):.758)*Rs(e).scale,a=n.clone().normalize(),s=t.dot(a),c=s+Math.sqrt(Math.max(0,o**2-t.lengthSq()+s**2)),l=a.multiplyScalar(c).sub(t).normalize(),d=i?new re(-.68,-1,-.21):new re(-1,.27,-.14);d.addScaledVector(l,-l.dot(d)).normalize();const u=l.clone().multiplyScalar(Math.cos(r)).addScaledVector(d,-Math.sin(r));return Ar(u,d)}function km(){let e,n=0,t=0;return i=>(e!==i||i.time<n?t=Number(i.guard):t=gt(t+(i.guard?13:-10)*(i.time-n),0,1),e=i,n=i.time,Wt(0,1,t))}function Vm(e,n,t,i,r){const o=t===1,a=o?e.right:e.shield?"lid":null,s=e.attack,c=Ea(s),l=s?.hand===t,{drive:d,load:u,kick:p,carry:_,returning:g}=l?c:Ea(null),m=l?0:c.turn,h=l?c.turn:0,{ray:f,range:M}=Gm(e,n,t,a),S=Math.sin(i*2.85+.53*t),x=e.player.walk,w=Math.sin(e.slip/.32*Math.PI),A=Math.sin(x)*t*.013+S*.004-w*e.side*t*.043,C=e.guard?Math.max(0,...e.bursts.map($=>$.kind==="spark"?1-Wt(0,.15,$.age):0)):0,U=-.018*C+Math.sin(2*x)*.009+Math.cos(i*2.85)*.006-e.damage*.12+w*.033,T=new re(.224-.055*h+.04*u,-.178+.068*h+.02*m,.035-.046*h+.036*m),R=new re((o?.247:.227)+A-.123*r-.028*m,(o?-.165:-.145)+U+.111*r+.034*m,(o?-.422:-.459)+.03*r+.018*m);t===-1&&s?.weapon==="bat"&&(R.y-=.088*m);const L=-.09+.043*S+h*.37-.39*r-.19*m+.17*g;let O,G=.53+.59*h+.15*g,W=0;if(a)if(a==="lid")R.set(.295+A-.077*r,-.242+U+.075*r-.055*m,-.407-.066*r),R.lerp(f.multiplyScalar(.523).add(new re(.104,-.041,.028)),d),R.z+=.029*u-.043*_+.051*p,O=Dt(Fn,-.36+.33*r+.53*d).multiply(Dt(nr,.33-.24*r+.24*d)).multiply(Dt($n,-1.06)),G=.1;else{const $=a==="axe",le=new re(.281+A-.059*r,-.147+U+.054*r+.024*m,-.467+.012*m),Te=new re($?.158:.166,$?.009:-.078,$?-.423:-.387);Te.x+=.23*f.x,Te.y+=.23*f.y;const Fe=Hm(a,f,Te),ze=new re($?.16:.09,.85,$?-.588:-.655).normalize();O=Ar(ze,new re(-.51,.19,-1));const Ye=Ar($?new re(.16,.88,.47).normalize():new re(.87,.44,-.21).normalize(),new re(-.44,0,-1));O.slerp(Ye,u).slerp(Fe,d),O.premultiply(Dt($?nr:Fn,($?-1:1)*(($?.76:.6)*_-.105*p))),le.lerp(Te,d),le.addScaledVector($?new re(.016,.248,.041):new re(.066,.077,.022),u),le.addScaledVector($?new re(-.068,-.251,.08):new re(-.215,.102,.034),_),le.y+=.023*p-.089*g,le.z+=.025*p+.022*g,R.copy(le).sub(xs.clone().applyQuaternion(O)),G=1.28+h,W=$?2.3*h+.93*u:.96*h}else{const $=gt(.46+.089*M,.55,.657),le=f.normalize().multiplyScalar($).add(new re(.016,.006,0)),Te=Ma(T,le.clone().addScaledVector($n,.089),G,0),Fe=le.clone().sub(Te).normalize(),ze=new Hn().setFromUnitVectors(va,Fe).multiply(Dt($n,L));le.sub(Bm.clone().applyQuaternion(ze)),R.lerp(le,d),R.x+=u*(o?.048:.017)+.041*g-.028*_,R.y+=u*(o?-.017:.006)+.013*p-.021*g+.012*_,R.z+=u*(o?.044:.014)+.042*p-.032*_+.016*g}R.z+=.029*C;const K=R.distanceTo(T);K>.615&&R.lerp(T,1-.615/K);const V=Ma(T,R,G,W),J=R.clone().sub(V).normalize(),H=new Hn().setFromUnitVectors(va,J).multiply(Dt($n,a?-1.18:L));return O||(O=H.clone().multiply(Dt(nr,-.09*(1-d))).multiply(Dt(Fn,.035*(1-d)))),{item:a,rotation:O,arm:H,elbow:V,shoulder:T,wrist:R}}function ir(e){const n=e==="linen",t=dt(n?400:919),i=768,r=Bt(i,i,o=>{o.fillStyle=n?"#c7bcac":e==="skin"?"#c07a59":"#b26a4b",o.fillRect(0,0,i,i);for(let a=0;a<1800;a++){const s=t()*i,c=t()*i,l=t()**3*69+3,d=o.createRadialGradient(s,c,0,s,c,l);d.addColorStop(0,["#1b08051d","#ffbc831f","#73101822","#5444311e"][a%4]),d.addColorStop(1,"#3a0c0900"),o.fillStyle=d,o.fillRect(s-l,c-l,2*l,2*l)}for(let a=0;a<6e3;a++){const s=t()*i,c=t()*i;o.fillStyle=a%2?"#fcebdb44":"#3f0b0661",o.fillRect(s,c,t()*2,t()*2)}if(n)for(let a=0;a<i;a+=3){o.fillStyle=a%2?"#20131563":"#20131541",o.fillRect(a,0,1,i),o.fillRect(0,a,i,1),o.fillStyle="#fffffc5f",o.fillRect(0,a+1,i,1);for(let s=0;s<i;s+=6)o.fillRect(s+a%2*3,a,1.6,2)}for(let a=0;a<(n?4200:e==="skin"?1e3:4900);a++){const s=t()*i,c=t()*i,l=3+27*t()**2;o.strokeStyle=n?a%2?"#31190c41":"#ffebcf60":"#240f0b55",o.lineWidth=t()*1.24+.4,o.beginPath(),o.moveTo(s,c),n?o.lineTo(s+l,c+t()*3-1.5):o.quadraticCurveTo(s+t()*9,c+2,s+l*.35,c+l*(e==="skin"?.26:1)),o.stroke()}for(let a=0;a<(n?73:24);a++){const s=t()*i,c=t()*i,l=t()**2*(n?13:4);o.fillStyle=a%3?"#30161389":"#661012a4";for(let d=0;d<52;d++)o.beginPath(),o.arc(s+t()**2*62,c+t()**2*41,t()**5*l+.6,0,6.29),o.fill()}Pi(o,n?71:58)});return r.wrapS=r.wrapT=un,new ht({vertexColors:!0,map:r,bumpMap:r,bumpScale:n?1.28:1.83,specularMap:r,specular:n?12103329:11374991,shininess:n?23:53})}function zm(){return{cuff:ir("linen"),forearm:ir("forearm"),skin:ir("skin"),nail:new ht({vertexColors:!0,color:12288107,shininess:28}),rain:new ht({color:10247750,specular:16777215,shininess:11})}}function rr(e,n,t){const i=dt(t),r=e.geometry.getAttribute("position"),o=e.geometry.getAttribute("normal"),a=Array.from({length:r.count},(u,p)=>p).filter(u=>r.getZ(u)<.237),s=new kt(new qa(1),n,t===313?320:158),c=new nn,l=new re,d=new re(0,0,1);for(let u=0;u<s.count;u++){const p=a[Math.floor(i()*a.length)],_=53e-5+.00154*i()**3;l.fromBufferAttribute(o,p),c.position.fromBufferAttribute(r,p),c.quaternion.setFromUnitVectors(d,l),c.scale.set(_,_*(1+i()*.5),_*.64),c.updateMatrix(),s.setMatrixAt(u,c.matrix)}e.add(s)}const Wm=new re(0,0,1);function Xm(e){const n=e.geometry;if(!n.hasAttribute("skinWeight")){const o=n.getAttribute("position"),a=[],s=[];for(let c=0;c<o.count;c++){const l=o.getZ(c)-Rr,d=yi.smoothstep(l,-.065,.065);a.push(0,1,0,0),s.push(1-d,d,0,0)}n.setAttribute("skinIndex",new za(a,4)),n.setAttribute("skinWeight",new Nn(s,4))}const t=new $a(n,e.material),i=new Sr,r=new Sr;return r.position.z=Rr,i.add(r),t.add(i),t.bind(new Qa([i,r])),t.frustumCulled=!1,{forearm:t,upper:r}}function xa(e,n,t,i,r){function o(m,h){const f=n.getObjectByName(m);if(!f?.isMesh||!f.geometry.hasAttribute("color"))throw Error(`Модель рук — ${m}`);const M=f.clone();return M.material=h,M}const a=new Ot,s=new Ot,{forearm:c,upper:l}=Xm(o("Forearm",i.forearm));c.add(o("Cuff",i.cuff));const d=o("Fist",i.skin),u=o("Grip",i.skin);d.add(o("FistNail",i.nail)),u.add(o("GripNail",i.nail)),rr(c,i.rain,313),rr(d,i.rain,723),rr(u,i.rain,673),s.add(d,u,o("Strap",i.cuff));const p=r===1?["bat","axe"]:["lid"];for(const m of p){const h=t[m],{scale:f,rotation:M}=Rs(m);h.scale.setScalar(f),h.position.copy(xs),h.quaternion.copy(M),s.add(h)}a.scale.x=r,a.add(c,s),e.add(a);let _,g=0;return(m,h,f,M)=>{const S=Vm(h,m,r,f,M);for(const C of p)t[C].visible=C===S.item;u.visible=!!S.item,d.visible=!S.item;const x=h.time-g,w=h.attack?.hand===r&&h.attack.age>=h.attack.contact;if(_===h&&!w&&!x&&h.time>0)return;if(_===h&&x>0&&!w){const C=S.wrist.distanceTo(s.position),U=s.quaternion.angleTo(S.rotation),T=Math.max(C/(x*7.6),U/(x*27));T>1&&(S.wrist.lerp(s.position,1-1/T),S.rotation.slerp(s.quaternion,1-1/T),S.arm.slerp(c.quaternion,1-1/T))}g=h.time,_=h;const A=S.shoulder.clone().sub(S.elbow).normalize().applyQuaternion(S.arm.clone().invert());l.quaternion.setFromUnitVectors(Wm,A),s.position.copy(S.wrist),c.position.copy(S.wrist),c.quaternion.copy(S.arm),s.quaternion.copy(S.rotation)}}async function Km(){const{scene:e}=await new nm().loadAsync(Fm),n=new es,t=new ln(Ts,16/9,.018,3),i=gs(),r=zm(),o=xa(n,e,i,r,-1),a=xa(n,e,i,r,1);n.add(new Ka(16770773,9008527,.91));function s(d,u,p,_,g){const m=new Lr(_,g);return m.position.set(d,u,p),n.add(m),m}s(-2,3,-5,10668799,7.3),s(3,2,1,16764083,1.23),s(-.5,2,4,16766404,.69),s(-4,2,-1,8694015,1.57);const c=s(4,1,-5,16724770,3.8),l=km();return(d,u,p,_)=>{c.intensity=3.8+1.16*Math.sin(_*8),t.aspect=u.aspect,t.updateProjectionMatrix();const g=l(p);o(u,p,_,g),a(u,p,_,g),d.autoClear=!1,d.clearDepth(),d.render(n,t),d.autoClear=!0}}const qm=""+new URL("yard-school-DNOmioU4.webp",import.meta.url).href,Ym=""+new URL("yard-sedan-DH-Pz2Bp.webp",import.meta.url).href,jm=""+new URL("yard-doors-CfCQXFoo.webp",import.meta.url).href,$m=""+new URL("yard-block-CZTTr2MM.webp",import.meta.url).href,Zm=""+new URL("yard-road-DD02PCKi.webp",import.meta.url).href,Qm=""+new URL("yard-weeds-KsKUibDK.webp",import.meta.url).href,Jm=""+new URL("yard-elm-DWqyhbZk.webp",import.meta.url).href,e0=""+new URL("yard-garage-DttUdZia.webp",import.meta.url).href;class Ft{positions=[];uv=[];colors=[];indices=[];quad(n,t,i,r,o=0,a=0,s=1,c=1,l=[1,1,1],d=o,u=s){const p=this.positions.length/3;this.positions.push(...n,...t,...i,...r),this.uv.push(o,1-a,s,1-a,u,1-c,d,1-c);for(let _=0;_<4;_++)this.colors.push(...l);this.indices.push(p,p+1,p+2,p,p+2,p+3)}add(n,t,i={}){const r=new kn;r.setIndex(this.indices),r.setAttribute("position",new Nn(this.positions,3)),r.setAttribute("uv",new Nn(this.uv,2)),r.setAttribute("color",new Nn(this.colors,3));const o=new bt({map:t,vertexColors:!0,side:Nt,forceSinglePass:!0,...i}),a=new ut(r,o);return n.add(a),a}}function t0(e,n){const t=new dn,i=new on(.5,.5,1,8),r=new Map,o=new nn,a=new re(0,1,0);function s(p,_){o.updateMatrix(),r.has(p)||r.set(p,[]),r.get(p)?.push({matrix:o.matrix.clone(),color:new Oe(_)})}function c(p,_,g,m,h,f,M,S=0){o.position.set(p,_,g),o.scale.set(m,h,f),o.rotation.set(0,S,0),s(t,M)}function l(p,_,g,m){const h=new re(..._).sub(new re(...p));o.position.set(...p).addScaledVector(h,.5),o.scale.set(g,h.length(),g),o.quaternion.setFromUnitVectors(a,h.normalize()),s(i,m)}function d(p,_,g,m,h,f){l([p,g,_],[p,m,_],h,f)}function u(){const p=new Ht({uniforms:{grain:{value:n},...Ba.clone(oe.fog)},fog:!0,vertexShader:`
        #include <fog_pars_vertex>
        varying float sheen;
        varying vec3 pos, n, tint;
        void main(){
          pos=(instanceMatrix*vec4(position,1.)).xyz;
          n=normalize(mat3(instanceMatrix)*normal);
          tint=instanceColor;
          sheen=1.-smoothstep(.15,.55,min(length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz)));
          vec4 mvPosition=viewMatrix*vec4(pos,1.);
          gl_Position=projectionMatrix*mvPosition;
          #include <fog_vertex>
        }`,fragmentShader:`
        #include <fog_pars_fragment>
        varying float sheen;
        varying vec3 pos, n, tint;
        uniform sampler2D grain;
        void main(){
          vec3 N=normalize(n);
          vec3 eye=normalize(cameraPosition-pos);
          vec2 uv=vec2(pos.x+pos.z*.78,pos.y+.41*pos.z);
          float grit=texture2D(grain,uv*.63).r;
          vec3 metal=mix(tint,vec3(.11,.038,.023),.87*(1.-smoothstep(.145,.213,grit)));
          vec3 L=normalize(vec3(-10.,9.,-14.)-pos);
          float exposure=.28+.64*max(dot(N,L),0.)+.24*N.y;
          float rim=pow(1.-abs(dot(N,eye)),4.);
          float spec=pow(max(dot(N,normalize(L+eye)),0.),36.);
          vec3 result=metal*exposure*(.37+2.35*grit)+vec3(.55,.73,1.)*(spec*(.018+.52*sheen)+rim*.031)*grit*3.;
          float porch=exp(-length((pos-vec3(13.18,3.,-9.32))*vec3(1.,.51,.73)));
          result+=vec3(.39,.14,.037)*porch*(.35+grit*3.);
          result*=.36+.64*smoothstep(0.,.71,pos.y);
          gl_FragColor=vec4(result,1.);
          #include <colorspace_fragment>
          #include <fog_fragment>
        }`});for(const[_,g]of r){const m=new kt(_,p,g.length);g.forEach(({matrix:h,color:f},M)=>{m.setMatrixAt(M,h),m.setColorAt(M,f)}),e.add(m)}}return{box:c,tube:l,post:d,finish:u}}function n0(e,{box:n,tube:t,post:i},r,o){const a=new Ft,s=14.9,c=-21.8,l=3.12,d=.62,u=[0,1,2,3,4,5,6,7,0,1],p=10.6,_=.23,g=p-2*(p-d)/3;n(s+5.25,(p+g)/2,-6.36,9.96,p-g,30.88,4339002);for(const[S,x]of[[-12.44,18.72],[6.12,5.92]])n(s+5.25,g/2,S,9.96,g,x,2368299),n(s+5,d/2,S,10.03,d,x,4670027);n(s+5,g-.26,.04,10.06,.53,6.32,2630964);for(const S of[-1,1]){const x=.04+S*2.85;n(s+5,1.72,x,10,.5,.47,4798516),n(s+5,1.62,x,10,3.38,.46,2433323);for(const w of[15.15,19.5,23.54])i(w,x-S*.38,0,1.12,.106,6504252),i(w,x-S*.38,.87,1.04,.121,13745043)}for(const[S,x,w]of[[c,10,!1],[9.4,3,!0]])for(let A=0;A<x;A++){const C=S+A*l,U=(L,O,G=0)=>w?[s+l*A+L*l,O,S-G]:[s+G,O,C+L*l],T=u[A],R=L=>(15+(T+L)*245.7)/1983;for(let L=0;L<3;L++){if(!w&&(A===6||A===7)&&L===2)continue;const O=$=>(L+$)/3,G=$=>p-(p-d)*O($),W=($,le,Te,Fe,ze,Ye)=>{a.quad(U($,G(Te),ze),U(le,G(Te),ze),U(le,G(Fe),ze),U($,G(Fe),ze),R($),O(Te),R(le),O(Fe),Ye)},K=L===2?[.29,.29,.38]:[.39,.38,.47],V=[.15,.16,.17][L],J=[.83,.84,.85][L];W(0,1,0,V,0,K),W(0,1,J,1,0,K),W(0,.1,V,J,0,K),W(.91,1,V,J,0,K);const H=w?.65:A===9?.42:1;W(.1,.91,V,J,_,[1.45*H,1.08*H,.95*H]);for(const $ of[.1,.91]){const le=$===.1?.063:.95;a.quad(U($,G(V)),U($,G(V),_),U($,G(J),_),U($,G(J)),R(le),O(V),R($),O(J),[.16,.14,.15])}for(const $ of[V,J])a.quad(U(.1,G($)),U(.91,G($)),U(.91,G($),_),U(.1,G($),_),R(.1),O($-.03),R(.91),O($),[.2,.18,.18]);n(...U(.505,G(J)-.022,.045),w?2.67:.45,.074,w?.45:2.67,9994869)}}a.add(e,r);for(const S of[-21.55,-15.56,-6.18,3.13,9.16]){i(s-.15,S,.44,p,.143,5589325),t([s-.15,.44,S],[s-.4,.19,S],.15,6443866);for(let x=0;x<7;x++)i(s-.15,S,.56+1.55*x,.62+1.55*x,.174,9995641)}n(s+5,p,-6.2,10.55,.18,31.65,3222581),n(s+5,p+.128,-6.2,10.61,.08,31.69,8813427);for(const S of[-18,-11,-7.2,4.2])n(17,11,S,1.12,1.3,1.51,4141876);const m=-9.32;for(let S=0;S<6;S++){const x=11.26+S*.267,w=.14*(S+1);n((x+s)/2,w/2,m,s-x,w,5.77,6641492),n(x,w-.018,m,.081,.035,5.81,10717555)}n(14.55,2.4,m,.72,3.2,6.21,4470584);const h=new Ft;h.quad([14.18,3.94,m-3.1],[14.18,3.94,m+3.1],[14.18,.83,m+3.1],[14.18,.83,m-3.1]),h.add(e,o),n(13.13,4.02,m,3.79,.31,6.74,4997184),n(13.08,4.19,m,3.99,.076,6.93,6640720);const f=Bt(768,96,S=>{S.fillStyle="#192127",S.fillRect(0,0,768,96),S.font="bold 68px Arial",S.fillStyle="#c9b69a",S.textAlign="center",S.fillText("Ш К О Л А   №  1 7",384,72),Pi(S,43)}),M=new Ft;M.quad([11.2,4.2,m-1.92],[11.2,4.2,m+1.92],[11.2,3.72,m+1.92],[11.2,3.72,m-1.92]),M.add(e,f);for(const S of[-1,1]){const x=m+S*2.7;i(12.88,x,.84,3.87,.21,7626838);for(let w=0;w<6;w++)i(11.37+w*.262,x,.14*(w+1),1.04+w*.14,.041,8812663);t([11.34,1.04,x],[12.88,1.86,x],.06,11509913)}}function i0(e,{box:n,post:t,tube:i},r,o){const a=new Ft,s=new Ft,c=dt(3214);for(const[d,u,p,_,g]of[[-18,-44,14.2,.19,30],[10,-49,17.4,-.17,29],[-35,-12,21,1.47,30],[-43,17,14.4,1.96,25],[-9,40,17.4,3.29,33],[20,35,22,2.9,25],[40,4,13,-1.47,29]]){const m=Math.cos(_),h=Math.sin(_),f=(A,C,U=0)=>[d+(A-.5)*g*m+U*h,C,u-(A-.5)*g*h+U*m];n(...f(.5,p*.5,-4.06),g,p,8,2041653,_);const M=[.59,.57,.6],S=Math.min(1,Math.round(p/3)/7),x=c()<.5?1-S:0,w=[0,.167,.262,.59,.682,1];for(let A=0;A<5;A++){const C=w[A],U=w[A+1],T=A%2===0?0:1;if(a.quad(f(C,p,T),f(U,p,T),f(U,0,T),f(C,0,T),C,x,U,x+S,M),T)for(const R of[C,U])n(...f(R,p/2,.45),.072,p,1.14,2437448,_)}for(const A of[-.001,1.001])a.quad(f(A,p,0),f(A,p,-8),f(A,0,-8),f(A,0,0),.7,x,1,x+S,[.21,.24,.31]);n(...f(.5,p,-3.96),g+.21,.21,8.5,1581101,_);for(let A=0;A<7;A++){const C=(A+c()*.5)/7;if(n(...f(C,p+.35,-1.6),.61,.88,1.2,1580585,_),c()<.7){const[U,,T]=f(C,0,-2),R=p+1.64+c()*1.14;t(U,T,p,R,.066,1054755);for(const L of[R,R-.48])i([U-.6,L,T],[U+.6,L,T],.059,1185574)}}}const l=a.add(e,r);l.material.onBeforeCompile=d=>{d.fragmentShader=d.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float lit=smoothstep(.04,.31,diffuseColor.r);
      diffuseColor.rgb*=mix(vec3(.48,.52,.57),vec3(3.1,2.4,1.8),lit);
    `)};for(const[d,u,p,_]of[[-18,-9.6,1.43,14.1],[.5,23,3.29,8],[10,-29,-.2,11.3]]){const g=(h,f,M=0)=>[d+Math.cos(p)*h*_+Math.sin(p)*M,f,u-Math.sin(p)*h*_+Math.cos(p)*M];n(...g(0,1.56,-2.36),_,3.12,4.68,3224388,p),n(...g(0,3.14,-2.36),_+.25,.13,5.08,4409697,p),s.quad(g(-.5,3.1),g(.5,3.1),g(.5,0),g(-.5,0),0,0,u>0?.6:1,1,[.71,.76,.9]);const m=u>0?3:5;for(let h=0;h<=m;h++){const[f,,M]=g(h/m-.5,0);t(f,M,0,3.1,.088,4405569)}}s.add(e,o)}const Ta=10.63,bi=11.57,r0=[[-6.3,-10.7],[6.3,-10.7],[-5.6,10.5],[5.6,10.5],[-9.6,0],[9.6,0]],mi=1.58;function Br(){const e=[];for(const n of[-1,1])for(const t of[!1,!0]){const i=(s,c=0)=>t?[n*(Ta+c),s]:[s,n*(bi+c)],r=t?bi:Ta,o=r0.filter(([s,c])=>t?c===0&&s*n>0:c*n>0).map(([s,c])=>t?c:s);let a=-r;for(const s of[...o,r+mi]){const c=s-mi,l=Math.ceil((c-a)/3.45);for(let d=0;d<l;d++)e.push({a:i(a+(c-a)*d/l),b:i(a+(c-a)*(d+1)/l),gate:!1});if(s<r){const d=s+Math.sign(s||n)*mi;e.push({a:i(d),b:i(d+Math.sign(s||n)*.6,1.97),gate:!0})}a=s+mi}}return e}function Ra(e){const n=Bt(128,128,t=>{t.lineCap="round";for(const[i,r]of[[e?6:8,e?"#997b68":"#171621"],[e?3:2,e?"#fff3cd":"#d99b69"]]){t.strokeStyle=r,t.lineWidth=i,t.beginPath();for(let o=0;o<=2;o++)t.moveTo(o*64,0),t.lineTo(o*64,128),t.moveTo(0,o*64),t.lineTo(128,o*64);t.stroke()}});return n.wrapS=n.wrapT=un,n}function o0(e,{box:n,tube:t,post:i}){const o=new Ft,a=new Ft,s=dt(9947),c=new Map;for(const{a:p,b:_,gate:g}of Br()){const[m,h]=p,[f,M]=_,S=Math.hypot(m-f,h-M);c.set(String(p),p),g||c.set(String(_),_);const x=h===-bi&&m>-4.9&&m<1&&!g,w=g?1.98:x?.88:2.07,A=(C,U)=>[m+(f-m)*C,U-.17*Math.sin(C*Math.PI)*(x?1:.22),h+(M-h)*C];for(let C=0;C<4;C++){const U=C/4,T=U+.25,R=G=>w+(x?.09*(m+G*(f-m)):0),L=A(U,R(U)),O=A(T,R(T));o.quad(L,O,A(T,.19),A(U,.19),U*S*4.9,0,T*S*4.9,w*4.9),t(L,O,.055,7227712)}if(t(A(0,.14),A(1,.14),.045,3487289),g){t(A(1,.11),A(1,w+.03),.058,7227712),t(A(0,.17),A(1,w),.038,8475461);for(const C of[.37,1.71])i(m,h,C,C+.16,.126,12425327)}}const l=Ra(!1);l.rotation=Math.PI/4;const d=o.add(e,l,{transparent:!0,opacity:.83,depthWrite:!1});d.renderOrder=-5;for(const[p,_]of c.values()){const g=_===-bi&&p>-2&&p<0?1.01:2.19;i(p,_,0,g,.087,3753296),i(p,_,g-.19,g-.079,.094,9851192),i(p,_,g,g+.03,.117,11182491),n(p,.092,_,.24,.184,.24,5524809)}for(const p of[-1,1]){const _=-8.55*p,g=-4.5*p,m=(f,M)=>[_-p*(.86*M+.22*Math.sin(f*Math.PI)*Math.sin(M*Math.PI)),2.4*(1-M)-(.48+.19*Math.sin(f*19))*Math.sin(f*Math.PI)*(1-M)*Math.sin(M*Math.PI),g+5.2*(f-.5)+.158*Math.sin(f*6.28)*Math.sin(M*4)];for(let f=0;f<10;f++)for(let M=0;M<4;M++){const S=f/10,x=(f+1)/10,w=M/4,A=(M+1)/4;a.quad(m(S,w),m(x,w),m(x,A),m(S,A),S*19,w*10,x*19,A*10)}for(const f of[0,1]){const M=g+5.2*(f-.5);t([_,0,M],[_,2.45,M],.115,13946307),t([_,.07,M],m(f,1),.115,7623238),t(m(f,1),m(f,0),.048,9669247);const S=[_,0,M];a.quad(m(f,0),m(f,0),m(f,1),S,0,0,3.8,10)}t(m(0,0),m(1,0),.116,13946307);for(let f=0;f<36;f++){const M=.16+s()*2.2,S=g+(f%2?2.6:-2.6),x=s()*2.62,w=p*.052*Math.sin(x),A=.052*Math.cos(x);t([_+w,M,S+A],[_+w,M+.015+s()*.086,S+A],.013+s()*.019,8669745)}const h=p*8.9;for(let f=0;f<4;f++){const M=-4.8*p+(f-1.5)*1.46,S=1.6+f*.35;i(h,M,0,S,.097,3302498),i(h,M,S-.075,S,.104,12559767),f<3&&t([h,S-.11,M],[h,S-.11,M+1.46],.059,10905159),n(h,.064,M,.272,.128,.281,5590858)}}const u=a.add(e,Ra(!0),{transparent:!0,depthWrite:!1,opacity:.79});u.renderOrder=-4}const Gr=[[-9.4,8.66,-15.65],[9.6,9.2,12.27],[-12.6,7.8,11.8]],Kt=.54,a0=-3.89,s0=-16.35;function pt(e,n,t){return[a0+e*Math.cos(Kt)+t*Math.sin(Kt),n,s0+t*Math.cos(Kt)-e*Math.sin(Kt)]}const As=[pt(-.47,1.68,.209),pt(.47,1.68,.209)],bs=[pt(-.675,.673,2.25),pt(.675,.673,2.25)],ws=[13.98,3.69,-9.32];function c0(e,{box:n,post:t,tube:i},r){const o=new Ft,a=[[.24,.836,2.065,635,1143,1193],[.38,.91,2.21,564,1102,1232],[.81,.875,2.14,371,978,1213],[.94,.794,1.16,274,935,914],[1.435,.63,.625,54,803,776],[1.478,.555,.38,26,786,707]];for(let s=1;s<a.length;s++){const[c,l,d,u,p,_]=a[s-1],[g,m,h,f,M,S]=a[s],x=C=>pt(C*m,g,h),w=C=>pt(C*l,c,d),A=[43,25,38,235,332,396];o.quad(x(-1),x(1),w(1),w(-1),(627-m*464)/1254,f/1254,(627+m*464)/1254,u/1254,[1,1,1],(627-l*464)/1254,(627+l*464)/1254);for(const C of[-1,1]){const U=T=>pt(C*a[T][1],a[T][0],[-2.08,-2.16,-2.1,-1.34,-.99,-.75][T]);o.quad(U(s),x(C),w(C),U(s-1),A[s]/1254,M/1254,S/1254,p/1254,[.6,.68,.92],A[s-1]/1254,_/1254)}}n(...pt(0,.35,0),1.63,.32,4.07,1382179,Kt),n(...pt(0,1.465,-.19),1.14,.043,1.16,8753061,Kt);for(const s of[-1,1]){for(const d of[-1.17,1.45]){const u=s*.81;i(pt(u-.117,.32,d),pt(u+.117,.32,d),.642,1184794);const p=d>0?1052:305;for(let _=0;_<12;_++){const g=_*Math.PI/12,m=(_+1)*Math.PI/12,h=(S,x)=>pt(s*.932,.32+.294*Math.cos(S),d+x*.294*Math.sin(S)),f=(S,x)=>(p+x*94*Math.sin(S))/1254,M=S=>(1152-94*Math.cos(S))/1254;o.quad(h(g,-1),h(g,1),h(m,1),h(m,-1),f(g,-1),M(g),f(g,1),M(m),[.48,.55,.72],f(m,-1),f(m,1))}}const[c,,l]=pt(s*.83,0,1.07);t(c,l,.87,1.02,.049,10067889),n(...pt(s*.943,1.03,1.07),.18,.109,.13,5002340,Kt),n(...pt(s*.44,1.528,.04),.11,.12,.17,1975088,Kt),n(...pt(s*.388,1.641,.04),.679,.144,.21,s===-1?2320621:16394551,Kt)}o.add(e,r),n(...pt(0,1.56,.04),1.47,.05,.22,1514278,Kt)}function l0(e,n,t){const{box:i,post:r,tube:o}=n,a=Nr();function s(d,u,p,_){const g=new Ur({map:a,color:p,opacity:_,transparent:!0,blending:wn,depthWrite:!1,fog:!1}),m=new Pr(g);return m.position.set(...d),m.scale.setScalar(u),e.add(m),g}const c=new Ft;for(const[d,u,p]of Gr){const _=Math.atan2(-d,-p),g=(m,h,f)=>[d+Math.cos(_)*m+Math.sin(_)*f,h,p-Math.sin(_)*m+Math.cos(_)*f];for(const m of[-1,1]){const[h,,f]=g(.21*m,0,0);r(h,f,0,u,.099,4475991);for(let M=0;M<10;M++)o(g(m*.203,M*.77,0),g(-m*.203,(M+1)*.77,0),.032,6512483)}i(d,.34,p,.87,.68,.85,5590864,_),i(d,u-.63,p,1.97,.087,.6,2633274,_);for(const m of[-.61,0,.61])for(const h of[u-.28,u+.28])i(...g(m,h,.07),.55,.47,.316,2238772,_),c.quad(g(m-.238,h+.201,.298),g(m+.238,h+.201,.298),g(m+.238,h-.2,.24),g(m-.238,h-.2,.24));s(g(0,u,.75),17.5,10009343,.72),s(g(0,u,.64),4.25,12836607,.71)}c.quad([16.2,3.32,-.28],[16.4,3.32,-.28],[16.4,3.32,.28],[16.2,3.32,.28]),s([16.32,3.24,0],2.65,16750135,.64),c.add(e,a,{color:16121087}),s(ws,4.65,16750135,.81);for(const[d,u]of[[5.3,-17],[8.6,-11],[5.3,-4.55],[5,4.6]])s([14.51,d,u],5.32,16746809,.205);c0(e,n,t),s([-7.8,6.6,-14],12.2,8890860,.18);for(const d of bs)s(d,2.25,16756817,.94);const l=As.map((d,u)=>[s(d,6.35,u?16717612:1473279,.9),s(d,1.92,u?16743526:6606591,1)]);return d=>{for(let u=0;u<2;u++){const p=u?1-d:d;l[u][0].opacity=.32+p*.94,l[u][1].opacity=.62+p*1.35}}}function f0(){const e=Bt(1536,1536,n=>{n.fillStyle="white",n.fillRect(0,0,1536,1536),n.translate(768,768),n.scale(38.4,38.4);function t(i,r,o,a,s,c=0){n.save(),n.translate(i,r),n.rotate(c),n.scale(o,a);const l=n.createRadialGradient(0,0,.15,0,0,1);l.addColorStop(0,"black"),l.addColorStop(.5,"#0009"),l.addColorStop(1,"#0000"),n.fillStyle=l,n.globalAlpha=s,n.fillRect(-1,-1,2,2),n.restore()}for(const{x:i,z:r}of Ui){t(i,r,2.1,1.14,.91),t(i+.19,r+.34,1.89,.9,.59);for(const o of[-1,1])for(const a of[-.36,0,.36])t(i+.85*o,r+a,.18,.26,.96)}for(const{a:[i,r],b:[o,a]}of Br())t(i,r,.44,.47,.85),t((i+o)/2,(r+a)/2,Math.hypot(o-i,a-r)*.88,.27,.54,Math.atan2(a-r,o-i));for(const i of[-1,1]){for(let r=0;r<4;r++)t(8.9*i,-4.8*i+(r-1.5)*1.46,.39,.45,.96);for(const r of[-2.6,2.6])t(-8.96*i,r-4.5*i,.95,.28,.97)}t(-3.89,-16.35,2.09,3.8,1,-.54),t(18,0,6.6,3.9,.98);for(const[i,r]of[[-12.1,-8.51],[-15,-18],[12.4,-17],[1,16]])t(i,r,1.66,1.74,.94);t(12.54,-9.32,2.54,5.3,1),t(14.98,-6.2,1.6,32,1);for(const[i,,r]of Gr)t(i,r,1.4,1.36,1)});return e.colorSpace=an,e}function u0(){const n=dt(2912),t=new Uint8Array(4*512*512),i=new Float32Array(512*512);for(const[a,s]of[[4,135],[8,89],[16,57],[32,46],[64,32],[128,23],[256,18]]){const c=Float32Array.from({length:a*a},()=>n()-.5),l=(d,u)=>c[d%a+u%a*a];for(let d=0;d<512*512;d++){const u=d%512*a/512,p=Math.floor(d/512)*a/512,_=Math.floor(u),g=Math.floor(p),m=u-_,h=p-g;i[d]+=s*((l(_,g)*(1-m)+l(_+1,g)*m)*(1-h)+(l(_,g+1)*(1-m)+l(_+1,g+1)*m)*h)}}const r=a=>yi.clamp(Math.round(a),0,255);for(let a=0;a<512*512;a++){const s=i[a-a%512+(a+1)%512]-i[a],c=i[(a+512)%(512*512)]-i[a],l=4*a;t[l]=r(i[a]+127),t[l+1]=r(128+s*3+n()*39-19),t[l+2]=r(128+c*3+n()*39-19),t[l+3]=n()*255}const o=new El(t,512,512);return o.wrapS=o.wrapT=un,o.magFilter=qt,o.minFilter=sn,o.generateMipmaps=!0,o.needsUpdate=!0,o}const d0=`
  uniform sampler2D pool,road,noise,shadow,depthMap;
  uniform float nearPlane;
  uniform vec3 lamps[8];
  uniform float t,pulse;
  varying vec3 pos;
  varying vec4 proj;

  float marking(float dist,float width){
    float edge=max(.002,.65*fwidth(dist));
    return 1.-smoothstep(width-edge,width+edge,abs(dist));
  }
  vec2 splash(vec2 cell){
    vec2 h=fract(floor(cell)*vec2(.381,.723)+floor(cell.yx)*vec2(.739,.537));
    vec2 delta=fract(cell)-(.25+.5*fract(h*26.7));
    float phase=fract(t*(1.9+h.y)+fract(h.x*129.42+h.y*68.2)*.94);
    float d=length(delta)-phase*.245;
    return delta*(1.-smoothstep(.0,.026,abs(d)))*(1.-phase)*21.;
  }
  float streak(vec3 lamp,vec3 ray,vec2 warp,float spread){
    vec3 light=normalize(lamp-pos);
    float side=light.x*ray.z-light.z*ray.x;
    float tilt=(light.y-ray.y)*.52;
    vec2 lobe=vec2(side*spread,tilt*2.35)+warp;
    float l=max(0.,dot(ray,light));
    return l*l*l/(1.+85.*dot(lobe,lobe));
  }
  void main(){
    vec2 p=pos.xz;
    vec3 v=cameraPosition-pos;
    float dist=length(v);
    vec3 eye=v/dist;
    vec3 ray=vec3(-eye.x,eye.y,-eye.z);
    vec4 depth=texture2D(noise,p*vec2(.084,.117)+vec2(.3,.17));
    vec4 pebble=texture2D(noise,p*.49);
    float stone=texture2D(road,p*.211).r;
    float grain=texture2D(road,p*.57,-.72).r;
    float coarse=texture2D(road,p.yx*.073).r;
    float track=length(vec2(p.x-5.8,max(0.,abs(p.y)-4.5)));
    float lane=1.-smoothstep(2.6,2.63,abs(track-5.8)+.065*(coarse-.26));
    float strips=marking(fract((track-3.2)/1.04+.5)-.5,.033)*lane;
    float arc=marking(length(p)-3.,.043);
    float field=max(arc,marking(p.y,.037))*(1.-lane*.92);
    float paint=max(strips,field)*smoothstep(.12,.35,stone+depth.r*.17-.08);
    float outer=smoothstep(.0,1.8,max(abs(p.x)-9.8,abs(p.y)-10.7));
    vec3 albedo=mix(vec3(.021,.028,.043),vec3(.069,.018,.022),lane);
    albedo=mix(albedo,vec3(.255,.212,.172),paint*.91);
    albedo=mix(albedo,vec3(.023,.021,.027),outer*.86);
    float grit=mix(stone,pebble.a*.32+.088,lane*.67);
    float water=smoothstep(.425,.535,depth.r+.47*(pebble.r-.5)-.38*(grit-.26)-.065*lane-.09*outer);
    float rough=(1.-water)*(.54+.24*lane)+.075;
    float occlusion=texture2D(shadow,.5+vec2(p.x,-p.y)*.025).r;
    vec2 ring=splash(p*3.71)*(1.-smoothstep(3.,11.,dist))*water;
    vec2 slope=(depth.gb-.5)*.8+(pebble.gb-.5)*.62+vec2(grit-.25,coarse-.25)*.36;
    vec2 wave=slope*(rough+.102)+.026*ring+(pebble.ag-.5)*vec2(.078,.127);
    vec2 uv=proj.xy/proj.w*vec2(.5,-.5)+.5;
    vec2 spread=vec2(.0018,.0028);
    float hit=max(texture2D(depthMap,uv-spread).r,texture2D(depthMap,uv+spread).r);
    float clearance=(hit-(proj.z/proj.w*.5+.5))*proj.w*cameraPosition.y/nearPlane;
    float contact=smoothstep(.0,.5,clearance);
    occlusion*=.33+.67*contact;
    vec2 blur=vec2(.001,.006)*rough;
    uv+=vec2(.066,.295)*wave*mix(.17,1.,contact);
    vec3 reflection=texture2D(pool,uv).rgb*.56+.22*(texture2D(pool,uv+blur).rgb+texture2D(pool,uv-blur).rgb);
    float fresnel=pow(1.-eye.y,3.);
    vec3 color=albedo*(.33+2.1*grit)*(.52+1.6*coarse)*(.81+.6*depth.r)*(.81-.52*water);
    color+=reflection*(.073+.26*fresnel+.38*water)*(.18+1.58*pebble.a);
    vec2 warp=wave*vec2(1.53,3.75)+vec2(.41,2.19)*(grain-.265);
    float cold=streak(lamps[0],ray,warp,4.2)+streak(lamps[1],ray,warp,4.)+streak(lamps[2],ray,warp,4.);
    float warm=streak(lamps[3],ray,warp,6.)+streak(lamps[4],ray,warp,8.)+streak(lamps[5],ray,warp,8.);
    float blue=streak(lamps[6],ray,warp,9.)*(.23+pulse);
    float red=streak(lamps[7],ray,warp,9.)*(1.23-pulse);
    vec3 lights=vec3(.49,.69,1.)*cold+vec3(1.,.51,.19)*warm+vec3(.025,.16,1.)*blue+vec3(1.,.025,.043)*red;
    color+=lights*(.17+water*1.03+pebble.a*pebble.a*1.48);
    color+=pow(max(.0,grain*1.98+pebble.a*.42-.255),12.)*vec3(.19,.178,.217)*(1.-water);
    color*=1.-outer*.56;
    color+=vec3(.046,.06,.085)*(.12+.68*pebble.a)*dot(ring,ring)*(.14+cold+warm);
    color+=vec3(.02,.031,.066)*exp(-length(p-lamps[0].xz)*.155)*grit*4.;
    color+=vec3(.084,.029,.008)*exp(-length(p-lamps[3].xz)*.31)*grit*4.;
    color*=.09+.91*occlusion;
    color=mix(color,vec3(.022,.035,.063),smoothstep(18.,46.,dist));
    gl_FragColor=vec4(color,1.);
    #include <colorspace_fragment>
  }`;function p0(e,n,t,i){const r=new An(1,1,{depthTexture:new Cr(1,1)}),o={pool:{value:r.texture},depthMap:{value:r.depthTexture},nearPlane:{value:0},road:{value:n},noise:{value:i},shadow:{value:f0()},lamps:{value:[...Gr,ws,...bs,...As].map(c=>new re(...c))},t:{value:0},pulse:{value:0}},a=new ut(new tn(104,104),new Ht({uniforms:o,vertexShader:`
      varying vec3 pos;
      varying vec4 proj;
      void main(){
        pos=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
        proj=gl_Position;
      }`,fragmentShader:d0}));a.rotation.x=-Math.PI*.5,e.add(a);const s=h0(e,a,t,r);return(c,l,d,u)=>{o.t.value=d,o.pulse.value=u,o.nearPlane.value=l.near,s(c,l)}}function h0(e,n,t,i){const r=new st,o=new ln;return(a,s)=>{a.getDrawingBufferSize(r);const c=Math.min(.56,640/r.x,400/r.y);i.setSize(Math.max(1,Math.round(r.x*c)),Math.max(1,Math.round(r.y*c))),o.copy(s,!1),o.position.y*=-1,o.quaternion.x*=-1,o.quaternion.z*=-1;const l=a.getRenderTarget(),d=t.visible,u=n.visible;n.visible=t.visible=!1;try{a.setRenderTarget(i),a.render(e,o)}finally{a.setRenderTarget(l),n.visible=u,t.visible=d}}}function m0(e,n){const t=new ut(new Zn(64,44,24,0,Math.PI*2,0,1.66),new Ht({uniforms:{clouds:{value:n}},side:wt,depthWrite:!1,vertexShader:`
        varying vec3 ray;
        void main(){
          ray=position-cameraPosition;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec3 ray;
        uniform sampler2D clouds;
        void main(){
          vec3 d=normalize(ray);
          vec2 uv=d.xz/(1.9+3.4*d.y);
          float mass=texture2D(clouds,uv).r+texture2D(clouds,uv*2.85).r*.29;
          float cloud=smoothstep(.35,.96,mass);
          vec3 night=mix(vec3(.002,.005,.017),vec3(.039,.061,.099),exp(-5.1*max(.0,d.y)));
          gl_FragColor=vec4(night*(.63+.77*cloud),1.);
          #include <colorspace_fragment>
        }`}));t.renderOrder=1,e.add(t)}function _0(e,n,t,{box:i}){const r=dt(107),o=new Ft,a=new Ft;function s(u,p,_,g,m){const h=(S,x)=>[u+Math.cos(g)*S*m,x,p-Math.sin(g)*S*m],f=[.46,.57,.76],M=_-(_+.12)*.72;o.quad(h(-.22,_),h(.78,_),h(.78,M),h(-.22,M),0,0,1,.72,f),o.quad(h(-.08,M),h(.17,M),h(.17,-.12),h(-.08,-.12),.14,.72,.39,1,f)}for(const[u,p,_,g,m]of[[-12.1,-8.51,13.8,.46,7.17],[-15,-18,10,.63,-6],[-13.4,8.5,15,2.1,14],[12,14.4,13,3.98,-12],[12.4,-17,9,-.74,6],[1,16,9,2.91,6],[1.6,-21,8.52,-.26,5.6],[11.3,-22,14.2,-.26,8]])s(u,p,_,g,m);for(let u=0;u<25;u++){const p=2*Math.PI*u/25,_=Math.sin(p)*(23+7*r()),g=Math.cos(p)*(26+9*r());_>11&&g<14&&g>-25||Math.abs(_)<10&&g<0||s(_,g,5+8*r(),p+Math.PI,(u%2?1:-1)*(4+3.4*r()))}o.add(e,n,{alphaTest:.38});const c=new Ft;function l(u,p,_,g,m,h){const f=Math.cos(_)*g*.5,M=Math.sin(_)*g*.5;c.quad([u-f,m,p-M],[u+f,m,p+M],[u+f,-.036,p+M],[u-f,-.036,p-M],0,0,1,1,[h,h,h*1.29])}for(const{a:[u,p],b:[_,g],gate:m}of Br()){if(m)continue;const h=Math.atan2(g-p,_-u),f=Math.hypot(_-u,g-p),M=g===p?0:Math.sign(u),S=g===p?Math.sign(p):0;i((u+_)/2+M*.13,.066,(p+g)/2+S*.13,f-.033,.132,.24,6576468,-h);for(let x=0;x<6;x++){const w=r(),A=x%2?.33:-.13;l(u+w*(_-u)+M*A,p+w*(g-p)+S*A,h+.61*r()-.3,.5+r()*.77,.14+r()**2*.37,.38+r()*.69)}}for(let u=0;u<136;u++){const p=u/136*Math.PI*2,_=Math.sin(p)*(14+r()*7),g=Math.cos(p)*(15+r()*8),m=.73*r()+.29,h=.21+r()*.23;_>10&&g<12||g<0&&_>-9&&_<0||g<-12&&Math.abs(_-6.3)<2.8||_<-10&&Math.abs(g)<2.5||g>12&&Math.abs(Math.abs(_)-5.6)<2||l(_,g,-p,3.3,m,h)}for(let u=0;u<86;u++){const p=u/86*Math.PI*2;l(Math.sin(p)*30,Math.cos(p)*32,-p,5.91,1.21+r(),.14)}c.add(e,t,{alphaTest:.38});const d=Bt(128,128,u=>{const p=new Path2D("M64 99 L26 105 L31 91 L4 65 L18 60 L15 38 L39 48 L47 77 L39 24 L55 34 L64 3 L75 35 L87 25 L82 67 L97 45 L114 47 L109 64 L124 69 L95 90 L98 105 Z"),_=u.createLinearGradient(28,11,101,108);_.addColorStop(0,"#efbb69"),_.addColorStop(.42,"#9b5126"),_.addColorStop(.71,"#683819"),_.addColorStop(1,"#bb7432"),u.fillStyle=_,u.fill(p),u.strokeStyle="#ffcb7a",u.lineWidth=2,u.stroke(p),u.stroke(new Path2D("M66 126 L64 25 M64 95 L24 59 M65 94 L104 64"))});for(let u=0;u<980;u++){const p=r()*6.28,_=u%3!==0,g=r()<.5?1:-1;let m=20.8*r()-10.4,h=22.8*r()-11.4;_&&(r()<.5?m=g*(10.3-2.4*r()**3):h=g*(11.17-2.3*r()**3));const f=.024+.053*r(),M=Math.sin(p)*f,S=Math.cos(p)*f,x=(A,C)=>[m+A*M+C*S,.006+.004*A-.002*C,h+A*S-C*M],w=r()*.74+.15;a.quad(x(-1,-1),x(1,-1),x(1,1),x(-1,1),0,0,1,1,[w,w,w])}a.add(e,d,{alphaTest:.35})}function g0(e){const n=dt(1023),t=new kn,i=[];for(let a=0;a<3350;a++){const s=27*n()-13.5,c=29*n()-14.5,l=13*n(),d=.08+.156*n();i.push(s,l,c,s+.16*d,l,c)}t.setAttribute("position",new Nn(i,3));const r={value:0},o=new Za(t,new Ht({uniforms:{time:r},transparent:!0,blending:wn,depthWrite:!1,vertexShader:`
      uniform float time;
      varying float strength;
      void main(){
        vec3 p=position;
        float offset=mod(float(gl_VertexID),2.);
        float d=.09+.13*fract(sin(p.z*31.)*417.73);
        p.y=mod(p.y-time*(7.2+11.7*d),13.)-offset*d;
        p.x+=.12*sin(p.z)-.079*p.y;
        float light=1.-smoothstep(1.,13.,distance(p.xz,vec2(-10.,-14.)));
        strength=(.044+.104*offset+.157*light)*smoothstep(.85,3.2,distance(p,cameraPosition))*smoothstep(-.05,.16,p.y);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      varying float strength;
      void main(){
        gl_FragColor=vec4(.7,.82,1.,strength);
      }`}));return e.add(o),{drops:o,time:r}}async function v0(e){const n=new Dr,[t,i,r,o,a,s,c,l]=await Promise.all([qm,Ym,jm,$m,Zm,Jm,e0,Qm].map(async m=>{const h=await n.loadAsync(m);return h.colorSpace=en,h}));t.anisotropy=i.anisotropy=4,a.wrapS=a.wrapT=yr,a.anisotropy=2,a.colorSpace=an,e.background=new Oe(2504018),e.fog=new Ml(3623267,.017);const d=u0();m0(e,d);const u=t0(e,a);n0(e,u,t,r),i0(e,u,o,c),o0(e,u);const p=l0(e,u,i);_0(e,s,l,u),u.finish();const _=g0(e),g=p0(e,a,_.drops,d);return(m,h,f)=>{const M=.5+.5*Math.sin(f*8);p(M),_.time.value=f,g(m,h,f,M)}}async function S0(){const e=Object.assign({"../assets/cast/kaban-actions.png":mh,"../assets/cast/kaban-down.png":_h,"../assets/cast/kaban-run.png":gh,"../assets/cast/red-contact.png":vh,"../assets/cast/red-down.png":Sh,"../assets/cast/red-hit.png":Eh,"../assets/cast/red-run.png":Mh,"../assets/cast/red-wind.png":xh,"../assets/cast/zina-actions.png":Th,"../assets/cast/zina-run.png":Rh}),n=new Dr;async function t(g){const m=await n.loadAsync(g);return m.colorSpace=en,m}const[i,r,o]=await Promise.all([t(Ph),t(Uh),Promise.all(Object.entries(e).map(async([g,m])=>[g.split("/").pop(),await t(m)]))]),a=new Map(o),s={map:i,geo:pa("stance")},c={map:r,geo:pa("follow")},l=Rn.map(g=>{const m={};for(const h of Object.keys(g)){const f=g[h],M=a.get(f.file);if(!M)throw Error(`Отсутствует лист ${f.file}`);const{width:S,height:x}=M.image;m[h]={map:M,geo:us(f,S,x)}}return m}),d={geo:new tn(It.width,It.height),map:Bt(It.width*It.density,It.height*It.density*Rn.length,g=>{for(const[m,{down:h}]of Rn.entries()){const[f,M,S,x]=h.rect,[w,A,C,U]=Bh(h,m);g.drawImage(l[m].down.map.image,f,M,S,x,w,A,C,U)}})},u=new Oe(ds),p=Bt(128,128,g=>{const m=g.createRadialGradient(64,64,6,64,64,64);m.addColorStop(0,"#000008ef"),m.addColorStop(1,"#00000000"),g.fillStyle=m,g.fillRect(0,0,128,128)});function _(g){const m=new bt({map:s.map,transparent:!0,alphaTest:.3,side:Nt,forceSinglePass:!0}),h=new ut(s.geo,m),f=Ah(m),M=new ut(new tn(2.42,1.3),new bt({map:p,transparent:!0,depthWrite:!1}));return M.rotation.x=-Math.PI*.5,M.renderOrder=-2,g.add(h,M),(S,x,w)=>{if(h.visible=M.visible=!!S,!S)return;const A=S.phase==="down"?kh(S):void 0,C=Fh(S,A?.grounded),U=C==="stance"?s:C==="follow"?c:l[S.role][C],T=gt(S.flinch/.2,0,1);h.geometry=U.geo,h.material.map=U.map,h.material.color.setRGB(1+.18*T,1-.31*T,1-.34*T).lerp(u,A?.turn??0),h.position.set(A?.x??S.x,A?.y??.018,A?.z??S.z),h.rotation.set(A?.pitch??0,A?-S.angle:Math.atan2(x.x-S.x,x.z-S.z),A?.roll??.109*T,"YXZ"),f(S,h.rotation.y,w,A?.turn??0),h.scale.y=A||S.walk>0?1:1+.007*Math.sin(w*5+S.role),M.position.set(S.x,.014,S.z),M.material.opacity=A?gt(1.1-A.y*.62,.23,1):1}}return{actor:_,landed:d}}async function E0(e){const n=new rh({canvas:e,antialias:!1,alpha:!1}),t=new es,i=new ln(64,16/9,.06,88);function r(){i.aspect=innerWidth/innerHeight,i.updateProjectionMatrix(),n.setSize(innerWidth,innerHeight,!1)}r(),window.addEventListener("resize",r);const[{actor:o,landed:a},s,c]=await Promise.all([S0(),v0(t),Km()]),l=[o(t)],d=tm(t),u=em(t,a.geo,a.map);return(p,_)=>{const g=p.player,m=p.damage*.12+Math.max(0,p.freeze)*.23,h=bh(p.bursts);i.fov=64+4.8*h,i.updateProjectionMatrix();const f=Math.sin(p.slip/.32*Math.PI);for(i.position.set(g.x,1.49+Math.sin(g.walk*2)*.018-.283*f,g.z),i.rotation.set(g.pitch+m+h*.047,-g.yaw,-.043*h-m*.4-p.side*.135*f,"YXZ");l.length<p.enemies.length;)l.push(o(t));for(const[M,S]of l.entries())S(p.enemies[M],g,_);d(p),u(p),s(n,i,_),n.render(t,i),c(n,i,p,_)}}function mt(e){const n=document.querySelector(e);if(!n)throw Error(e);return n}const Cn=mt("canvas"),Di=mt("#menu"),pn=mt("button"),Ii=mt("#hud"),Cs=mt("h1"),Hr=mt("h2"),M0=mt("#health strong"),x0=mt("#health"),T0=mt("#score"),R0=mt("aside"),A0=mt("#hurt"),ys=ah(mt("#lens")),ti=sh(),b0=mt("#record"),w0=mt("#wave strong"),C0=mt("#between"),y0=mt("#gear"),_i=mt("#warning");let Ni=!1;function kr(){const{waves:e,score:n}=ti.value;b0.textContent=ti.exists?`${Ni?"НОВЫЙ ":""}РЕКОРД   •   ВОЛН ${e}   /   ОЧКОВ ${n}${ti.saved?"":"   •   ДО ПЕРЕЗАГРУЗКИ"}`:"БЕСКОНЕЧНЫЕ ВОЛНЫ    /    P — ПАУЗА"}kr();let xi=0,we=new ls;we.enemies=[Jn(-.15,.31),Jn(-1.55,-1.44,1),Jn(.85,-.78,2)];we.enemies[0].phase="wind";we.player.yaw=-.42;we.player.z=2.77;we.player.pitch=-.19;let at="start",In,br;const Jt=new Set,yn=dh();let gi=!1;function Vr(){at==="play"&&(at="pause",Di.hidden=!1,Ii.hidden=!0,Jt.clear(),we.block(!1),kr(),Cs.textContent="ПАУЗА",Hr.textContent="Бой приостановлен",pn.textContent="ПРОДОЛЖИТЬ",document.pointerLockElement&&document.exitPointerLock(),In?.suspend())}function Ls(e){if(!(at==="play"||pn.disabled)){at!=="pause"&&(we=new ls,xi=0,Ni=!1),at="play",Di.hidden=!0,Ii.hidden=!1,Jt.clear();try{In||(In=new AudioContext,br=ph(In)),In.resume()}catch{br=void 0}Ps(e)}}function Ps(e){document.pointerLockElement||!Cn.requestPointerLock||(yn.button(e),Cn.requestPointerLock()?.catch(()=>yn.button()))}pn.onclick=Ls;document.addEventListener("pointerlockerror",()=>yn.button());document.addEventListener("pointerlockchange",()=>{const e=gi;gi=!!document.pointerLockElement,gi||yn.button(),e&&!gi&&Vr()});window.addEventListener("blur",Vr);window.addEventListener("keydown",e=>{if(!e.repeat){if(e.code==="Escape"||e.code==="KeyP"){Vr();return}if(at!=="play"){(e.code==="Enter"||at==="end"&&e.code==="KeyR")&&(e.preventDefault(),Ls());return}Jt.add(e.code),(e.code==="ShiftLeft"||e.code==="ShiftRight")&&we.block(!0),e.code==="Space"&&(e.preventDefault(),we.dodge(Jt.has("KeyA")?-1:1)),e.code==="KeyE"&&we.pickup(),(e.code==="KeyQ"||e.code==="KeyF")&&we.discard(e.code==="KeyF")}});window.addEventListener("keyup",e=>{Jt.delete(e.code),e.code.startsWith("Shift")&&!Jt.has("ShiftLeft")&&!Jt.has("ShiftRight")&&we.block(!1)});window.addEventListener("contextmenu",e=>e.preventDefault());window.addEventListener("mousedown",e=>{at==="play"&&(e.button===0||e.button===2)&&(document.pointerLockElement===Cn?yn.edge():Ps(e),we.punch(e.button===0?-1:1))});window.addEventListener("mouseup",()=>{at==="play"&&document.pointerLockElement===Cn&&yn.edge()});window.addEventListener("mousemove",e=>{at==="play"&&yn.move(we.player,e,document.pointerLockElement===Cn)});function L0(){ys([]),at="end",Ii.hidden=!0,Di.hidden=!1,Cs.textContent="НОКАУТ",Hr.textContent=`Пройдено волн   ${we.cleared}     /     Очки   ${we.score}`,ti.update(we.cleared,we.score)&&(Ni=!0),kr(),pn.textContent="ЕЩЁ РАЗ  [R]",document.pointerLockElement&&document.exitPointerLock()}const Un=e=>Number(Jt.has(e));function P0(){const e=we.player;e.yaw+=(Un("ArrowRight")-Un("ArrowLeft"))*2.35*oi,we.tick(oi,Un("KeyD")-Un("KeyA"),Un("KeyW")-Un("KeyS"));for(const n of we.events){const t=(n.x-e.x)*Math.cos(e.yaw)+(n.z-e.z)*Math.sin(e.yaw);n.cue==="win"&&ti.update(we.cleared,we.score)&&(Ni=!0),br?.(n.cue,t*.46)}we.events.length=0,we.state!=="play"&&L0()}function U0(){M0.textContent=String(we.player.hp),x0.style.setProperty("--hp",`${we.player.hp}%`),ys(we.bursts),A0.style.opacity=String(we.damage*1.52),T0.textContent=String(we.score).padStart(6,"0"),w0.textContent=String(we.wave).padStart(2,"0"),C0.textContent=we.nextWave?`ВОЛНА ${we.wave} ПРОЙДЕНА`:"",y0.textContent=[we.right==="bat"?"БИТА   /   Q":we.right==="axe"?"ТОПОР   /   Q":"",we.shield?"ЩИТ   /   F":""].filter(Boolean).join(`
`);const e=we.enemies.filter(r=>r.phase==="wind").sort((r,o)=>r.timer-o.timer)[0];if(e){const r=we.player,o=Math.atan2(e.x-r.x,r.z-e.z)-r.yaw;_i.textContent=" ",_i.style.transform=`translate(-50%,-50%) rotate(${o}rad) translateY(-${7+e.timer*8}vh)`,_i.style.background=e.timer<=.19?"#ff3321":"#ffc163"}else _i.textContent="";const n=we.nearest(),t={bat:"биту",lid:"щит",axe:"топор"};let i="";we.wave===1&&!we.nextWave&&(i=e?"На красном   •   SHIFT или ПРОБЕЛ":"Двойка   •   ЛКМ  →  ПКМ"),we.guard&&(i=we.shield?"ЩИТ":"БЛОК"),n&&!e&&(i=`E   •   Взять ${t[n.item]}`),we.until>we.time&&(i=we.feedback),R0.textContent=i}async function D0(){const e=await E0(Cn);let n=performance.now(),t=0,i=!1;function r(o){const a=gt((o-n)/1e3,0,.2);if(n=o,at==="play"){for(xi+=a;xi>=oi&&at==="play";)P0(),xi-=oi;U0()}at==="start"&&(t+=a),(at==="play"||at==="start"||at==="end"&&i)&&e(we,at==="start"?t:we.time),i=at==="play",requestAnimationFrame(r)}at!=="error"&&(r(n),pn.disabled=!1,pn.textContent="НАЧАТЬ БОЙ")}function Us(){at="error",Jt.clear(),In?.suspend(),document.pointerLockElement&&document.exitPointerLock(),Hr.textContent="Проверьте WebGL 2 и загрузку файлов игры",pn.disabled=!0,pn.textContent="АРЕНА НЕДОСТУПНА",Di.hidden=!1,Ii.hidden=!0}Cn.addEventListener("webglcontextlost",Us);D0().catch(e=>{console.error(e),Us()});
