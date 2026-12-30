import{c as Cc,N as mn,S as ln,C as De,R as Lc,V as wt,w as Ar,M as Wt,F as ds,W as Ro,a as On,b as st,L as hn,H as Wi,U as Fn,D as Rt,B as Ut,d as qn,e as ne,f as Dt,p as Pc,E as Uc,g as ut,P as gn,A as Dc,h as er,i as on,j as Oi,k as Zr,l as mi,m as gi,n as Qr,o as Ic,q as pn,r as Fi,s as Nc,t as Oc,u as ni,O as Fc,v as Bc,x as kc,y as Gc,z as Hc,G as zc,I as Vc,J as Wc,K as Xc,Q as Kc,T as qc,X as Yc,Y as jc,Z as $c,_ as Zc,$ as Jr,a0 as ps,a1 as _n,a2 as Ui,a3 as jt,a4 as ai,a5 as hs,a6 as Un,a7 as Qc,a8 as Jc,a9 as el,aa as tl,ab as ms,ac as nl,ad as il,ae as rl,af as ol,ag as Ve,ah as al,ai as sl,aj as cl,ak as It,al as Mn,am as an,an as lt,ao as gs,ap as Dn,aq as nn,ar as Bi,as as _s,at as vs,au as Ms,av as Qt,aw as ll,ax as fl,ay as ul,az as dl,aA as xs,aB as yn,aC as pl,aD as hl,aE as ml,aF as Ss,aG as gl,aH as Es,aI as Ts,aJ as tr,aK as nr,aL as ir,aM as rr,aN as Qe,aO as Ao,aP as yo,aQ as Co,aR as Lo,aS as Po,aT as Uo,aU as Do,aV as Io,aW as No,aX as Oo,aY as Fo,aZ as Bo,a_ as ko,a$ as Go,b0 as Ho,b1 as zo,b2 as Vo,b3 as Wo,b4 as Xo,b5 as Ko,b6 as qo,b7 as Yo,b8 as jo,b9 as $o,ba as Zo,bb as Qo,bc as Jo,bd as ea,be as yr,bf as Cr,bg as Lr,bh as Pr,bi as Ur,bj as Dr,bk as Ir,bl as _l,bm as ta,bn as vl,bo as Di,bp as Ml,bq as na,br as ia,bs as vn,bt as Nr,bu as Or,bv as xl,bw as bs,bx as ws,by as Xi,bz as Sl,bA as El,bB as Rs,bC as fn,bD as ra,bE as As,bF as oa,bG as ys,bH as _i,bI as Yn,bJ as Cs,bK as At,bL as Tl,bM as Ls,bN as bl,bO as aa,bP as Et,bQ as wl,bR as Rl,bS as Al,bT as yl,bU as Cl,bV as Ll,bW as Pl,bX as Ul,bY as Dl,bZ as Il,b_ as Nl,b$ as Fr,c0 as Ol,c1 as Fl,c2 as Bl,c3 as kl,c4 as Gl,c5 as Hl,c6 as zl,c7 as rn,c8 as Jt,c9 as zt,ca as $t,cb as Ps,cc as Vl,cd as Br,ce as Us,cf as mt,cg as Ds,ch as Wl,ci as li,cj as Xl,ck as kr,cl as Gr,cm as Is,cn as Ht,co as sa,cp as In,cq as eo,cr as Ns,cs as Os,ct as Fs,cu as Bs,cv as Kl,cw as fi,cx as ks,cy as en,cz as ql,cA as Qn,cB as to,cC as Yl,cD as jl,cE as $l,cF as or,cG as Gs,cH as Hs,cI as Zl,cJ as zs,cK as no,cL as Ql,cM as Jl,cN as ef,cO as Vs,cP as tf,cQ as Hr,cR as nf,cS as Ws,cT as rf,cU as ca,cV as la,cW as fa,cX as of,cY as af,cZ as sf,c_ as Xs,c$ as cf,d0 as lf,d1 as ar}from"./three-Bt3l_i40.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const r of o)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function n(o){const r={};return o.integrity&&(r.integrity=o.integrity),o.referrerPolicy&&(r.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?r.credentials="include":o.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(o){if(o.ep)return;o.ep=!0;const r=n(o);fetch(o.href,r)}})();function Ks(){let e=null,t=!1,n=null,i=null;function o(r,a){n(r,a),i=e.requestAnimationFrame(o)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(o),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function ff(e){const t=new WeakMap;function n(s,l){const c=s.array,f=s.usage,u=c.byteLength,p=e.createBuffer();e.bindBuffer(l,p),e.bufferData(l,c,f),s.onUploadCallback();let h;if(c instanceof Float32Array)h=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=e.HALF_FLOAT;else if(c instanceof Uint16Array)s.isFloat16BufferAttribute?h=e.HALF_FLOAT:h=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=e.SHORT;else if(c instanceof Uint32Array)h=e.UNSIGNED_INT;else if(c instanceof Int32Array)h=e.INT;else if(c instanceof Int8Array)h=e.BYTE;else if(c instanceof Uint8Array)h=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:s.version,size:u}}function i(s,l,c){const f=l.array,u=l.updateRanges;if(e.bindBuffer(c,s),u.length===0)e.bufferSubData(c,0,f);else{u.sort((h,_)=>h.start-_.start);let p=0;for(let h=1;h<u.length;h++){const _=u[p],g=u[h];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++p,u[p]=g)}u.length=p+1;for(let h=0,_=u.length;h<_;h++){const g=u[h];e.bufferSubData(c,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function o(s){return s.isInterleavedBufferAttribute&&(s=s.data),t.get(s)}function r(s){s.isInterleavedBufferAttribute&&(s=s.data);const l=t.get(s);l&&(e.deleteBuffer(l.buffer),t.delete(s))}function a(s,l){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){const f=t.get(s);(!f||f.version<s.version)&&t.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}const c=t.get(s);if(c===void 0)t.set(s,n(s,l));else if(c.version<s.version){if(c.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,s,l),c.version=s.version}}return{get:o,remove:r,update:a}}var uf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,df=`#ifdef USE_ALPHAHASH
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
#endif`,pf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_f=`#ifdef USE_AOMAP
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
#endif`,vf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mf=`#ifdef USE_BATCHING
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
#endif`,xf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ef=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bf=`#ifdef USE_IRIDESCENCE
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
#endif`,wf=`#ifdef USE_BUMPMAP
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
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Af=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Pf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Uf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Df=`#if defined( USE_COLOR_ALPHA )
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
#endif`,If=`#define PI 3.141592653589793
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
} // validated`,Nf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Of=`vec3 transformedNormal = objectNormal;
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
#endif`,Ff=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hf="gl_FragColor = linearToOutputTexel( gl_FragColor );",zf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vf=`#ifdef USE_ENVMAP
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
#endif`,Wf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xf=`#ifdef USE_ENVMAP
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
#endif`,Kf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qf=`#ifdef USE_ENVMAP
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
#endif`,Yf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$f=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qf=`#ifdef USE_GRADIENTMAP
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
}`,Jf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,eu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nu=`uniform bool receiveShadow;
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
#endif`,iu=`#ifdef USE_ENVMAP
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
#endif`,ru=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ou=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,au=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,su=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cu=`PhysicalMaterial material;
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
#endif`,lu=`struct PhysicalMaterial {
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
}`,fu=`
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
#endif`,uu=`#if defined( RE_IndirectDiffuse )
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
#endif`,du=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_u=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xu=`#if defined( USE_POINTS_UV )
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
#endif`,Su=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Eu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ru=`#ifdef USE_MORPHTARGETS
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
#endif`,Au=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Du=`#ifdef USE_NORMALMAP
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
#endif`,Iu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ou=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ku=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ku=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ju=`float getShadowMask() {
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
}`,$u=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zu=`#ifdef USE_SKINNING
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
#endif`,Qu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ju=`#ifdef USE_SKINNING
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
#endif`,ed=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,td=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,id=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rd=`#ifdef USE_TRANSMISSION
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
#endif`,od=`#ifdef USE_TRANSMISSION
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
#endif`,ad=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ld=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const fd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ud=`uniform sampler2D t2D;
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
}`,dd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,hd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,md=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gd=`#include <common>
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
}`,_d=`#if DEPTH_PACKING == 3200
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
}`,vd=`#define DISTANCE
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
}`,Md=`#define DISTANCE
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
}`,xd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ed=`uniform float scale;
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
}`,Td=`uniform vec3 diffuse;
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
}`,bd=`#include <common>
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
}`,wd=`uniform vec3 diffuse;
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
}`,Rd=`#define LAMBERT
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
}`,Ad=`#define LAMBERT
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
}`,yd=`#define MATCAP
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
}`,Cd=`#define MATCAP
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
}`,Ld=`#define NORMAL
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
}`,Pd=`#define NORMAL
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
}`,Ud=`#define PHONG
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
}`,Dd=`#define PHONG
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
}`,Id=`#define STANDARD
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
}`,Nd=`#define STANDARD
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
}`,Od=`#define TOON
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
}`,Fd=`#define TOON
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
}`,Bd=`uniform float size;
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
}`,kd=`uniform vec3 diffuse;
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
}`,Gd=`#include <common>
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
}`,Hd=`uniform vec3 color;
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
}`,zd=`uniform float rotation;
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
}`,Vd=`uniform vec3 diffuse;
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
}`,Fe={alphahash_fragment:uf,alphahash_pars_fragment:df,alphamap_fragment:pf,alphamap_pars_fragment:hf,alphatest_fragment:mf,alphatest_pars_fragment:gf,aomap_fragment:_f,aomap_pars_fragment:vf,batching_pars_vertex:Mf,batching_vertex:xf,begin_vertex:Sf,beginnormal_vertex:Ef,bsdfs:Tf,iridescence_fragment:bf,bumpmap_pars_fragment:wf,clipping_planes_fragment:Rf,clipping_planes_pars_fragment:Af,clipping_planes_pars_vertex:yf,clipping_planes_vertex:Cf,color_fragment:Lf,color_pars_fragment:Pf,color_pars_vertex:Uf,color_vertex:Df,common:If,cube_uv_reflection_fragment:Nf,defaultnormal_vertex:Of,displacementmap_pars_vertex:Ff,displacementmap_vertex:Bf,emissivemap_fragment:kf,emissivemap_pars_fragment:Gf,colorspace_fragment:Hf,colorspace_pars_fragment:zf,envmap_fragment:Vf,envmap_common_pars_fragment:Wf,envmap_pars_fragment:Xf,envmap_pars_vertex:Kf,envmap_physical_pars_fragment:iu,envmap_vertex:qf,fog_vertex:Yf,fog_pars_vertex:jf,fog_fragment:$f,fog_pars_fragment:Zf,gradientmap_pars_fragment:Qf,lightmap_pars_fragment:Jf,lights_lambert_fragment:eu,lights_lambert_pars_fragment:tu,lights_pars_begin:nu,lights_toon_fragment:ru,lights_toon_pars_fragment:ou,lights_phong_fragment:au,lights_phong_pars_fragment:su,lights_physical_fragment:cu,lights_physical_pars_fragment:lu,lights_fragment_begin:fu,lights_fragment_maps:uu,lights_fragment_end:du,logdepthbuf_fragment:pu,logdepthbuf_pars_fragment:hu,logdepthbuf_pars_vertex:mu,logdepthbuf_vertex:gu,map_fragment:_u,map_pars_fragment:vu,map_particle_fragment:Mu,map_particle_pars_fragment:xu,metalnessmap_fragment:Su,metalnessmap_pars_fragment:Eu,morphinstance_vertex:Tu,morphcolor_vertex:bu,morphnormal_vertex:wu,morphtarget_pars_vertex:Ru,morphtarget_vertex:Au,normal_fragment_begin:yu,normal_fragment_maps:Cu,normal_pars_fragment:Lu,normal_pars_vertex:Pu,normal_vertex:Uu,normalmap_pars_fragment:Du,clearcoat_normal_fragment_begin:Iu,clearcoat_normal_fragment_maps:Nu,clearcoat_pars_fragment:Ou,iridescence_pars_fragment:Fu,opaque_fragment:Bu,packing:ku,premultiplied_alpha_fragment:Gu,project_vertex:Hu,dithering_fragment:zu,dithering_pars_fragment:Vu,roughnessmap_fragment:Wu,roughnessmap_pars_fragment:Xu,shadowmap_pars_fragment:Ku,shadowmap_pars_vertex:qu,shadowmap_vertex:Yu,shadowmask_pars_fragment:ju,skinbase_vertex:$u,skinning_pars_vertex:Zu,skinning_vertex:Qu,skinnormal_vertex:Ju,specularmap_fragment:ed,specularmap_pars_fragment:td,tonemapping_fragment:nd,tonemapping_pars_fragment:id,transmission_fragment:rd,transmission_pars_fragment:od,uv_pars_fragment:ad,uv_pars_vertex:sd,uv_vertex:cd,worldpos_vertex:ld,background_vert:fd,background_frag:ud,backgroundCube_vert:dd,backgroundCube_frag:pd,cube_vert:hd,cube_frag:md,depth_vert:gd,depth_frag:_d,distanceRGBA_vert:vd,distanceRGBA_frag:Md,equirect_vert:xd,equirect_frag:Sd,linedashed_vert:Ed,linedashed_frag:Td,meshbasic_vert:bd,meshbasic_frag:wd,meshlambert_vert:Rd,meshlambert_frag:Ad,meshmatcap_vert:yd,meshmatcap_frag:Cd,meshnormal_vert:Ld,meshnormal_frag:Pd,meshphong_vert:Ud,meshphong_frag:Dd,meshphysical_vert:Id,meshphysical_frag:Nd,meshtoon_vert:Od,meshtoon_frag:Fd,points_vert:Bd,points_frag:kd,shadow_vert:Gd,shadow_frag:Hd,sprite_vert:zd,sprite_frag:Vd},re={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},qt={basic:{uniforms:Et([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.fog]),vertexShader:Fe.meshbasic_vert,fragmentShader:Fe.meshbasic_frag},lambert:{uniforms:Et([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new De(0)}}]),vertexShader:Fe.meshlambert_vert,fragmentShader:Fe.meshlambert_frag},phong:{uniforms:Et([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30}}]),vertexShader:Fe.meshphong_vert,fragmentShader:Fe.meshphong_frag},standard:{uniforms:Et([re.common,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.roughnessmap,re.metalnessmap,re.fog,re.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag},toon:{uniforms:Et([re.common,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.gradientmap,re.fog,re.lights,{emissive:{value:new De(0)}}]),vertexShader:Fe.meshtoon_vert,fragmentShader:Fe.meshtoon_frag},matcap:{uniforms:Et([re.common,re.bumpmap,re.normalmap,re.displacementmap,re.fog,{matcap:{value:null}}]),vertexShader:Fe.meshmatcap_vert,fragmentShader:Fe.meshmatcap_frag},points:{uniforms:Et([re.points,re.fog]),vertexShader:Fe.points_vert,fragmentShader:Fe.points_frag},dashed:{uniforms:Et([re.common,re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fe.linedashed_vert,fragmentShader:Fe.linedashed_frag},depth:{uniforms:Et([re.common,re.displacementmap]),vertexShader:Fe.depth_vert,fragmentShader:Fe.depth_frag},normal:{uniforms:Et([re.common,re.bumpmap,re.normalmap,re.displacementmap,{opacity:{value:1}}]),vertexShader:Fe.meshnormal_vert,fragmentShader:Fe.meshnormal_frag},sprite:{uniforms:Et([re.sprite,re.fog]),vertexShader:Fe.sprite_vert,fragmentShader:Fe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fe.background_vert,fragmentShader:Fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Fe.backgroundCube_vert,fragmentShader:Fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fe.cube_vert,fragmentShader:Fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fe.equirect_vert,fragmentShader:Fe.equirect_frag},distanceRGBA:{uniforms:Et([re.common,re.displacementmap,{referencePosition:{value:new ne},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fe.distanceRGBA_vert,fragmentShader:Fe.distanceRGBA_frag},shadow:{uniforms:Et([re.lights,re.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:Fe.shadow_vert,fragmentShader:Fe.shadow_frag}};qt.physical={uniforms:Et([qt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag};const Ei={r:0,b:0,g:0},En=new As,Wd=new Wt;function Xd(e,t,n,i,o,r,a){const s=new De(0);let l=r===!0?0:1,c,f,u=null,p=0,h=null;function _(x){let M=x.isScene===!0?x.background:null;return M&&M.isTexture&&(M=(x.backgroundBlurriness>0?n:t).get(M)),M}function g(x){let M=!1;const w=_(x);w===null?d(s,l):w&&w.isColor&&(d(w,1),M=!0);const R=e.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(e.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function m(x,M){const w=_(M);w&&(w.isCubeTexture||w.mapping===Xi)?(f===void 0&&(f=new lt(new fn(1,1,1),new It({name:"BackgroundCubeMaterial",uniforms:ra(qt.backgroundCube.uniforms),vertexShader:qt.backgroundCube.vertexShader,fragmentShader:qt.backgroundCube.fragmentShader,side:Ut,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(R,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(f)),En.copy(M.backgroundRotation),En.x*=-1,En.y*=-1,En.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(En.y*=-1,En.z*=-1),f.material.uniforms.envMap.value=w,f.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Wd.makeRotationFromEuler(En)),f.material.toneMapped=st.getTransfer(w.colorSpace)!==Qe,(u!==w||p!==w.version||h!==e.toneMapping)&&(f.material.needsUpdate=!0,u=w,p=w.version,h=e.toneMapping),f.layers.enableAll(),x.unshift(f,f.geometry,f.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new lt(new Qt(2,2),new It({name:"BackgroundMaterial",uniforms:ra(qt.background.uniforms),vertexShader:qt.background.vertexShader,fragmentShader:qt.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=st.getTransfer(w.colorSpace)!==Qe,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||p!==w.version||h!==e.toneMapping)&&(c.material.needsUpdate=!0,u=w,p=w.version,h=e.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function d(x,M){x.getRGB(Ei,Rs(e)),i.buffers.color.setClear(Ei.r,Ei.g,Ei.b,M,a)}function v(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return s},setClearColor:function(x,M=1){s.set(x),l=M,d(s,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,d(s,l)},render:g,addToRenderList:m,dispose:v}}function Kd(e,t){const n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},o=p(null);let r=o,a=!1;function s(T,L,O,F,N){let V=!1;const k=u(F,O,L);r!==k&&(r=k,c(r.object)),V=h(T,F,O,N),V&&_(T,F,O,N),N!==null&&t.update(N,e.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,M(T,L,O,F),N!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return e.createVertexArray()}function c(T){return e.bindVertexArray(T)}function f(T){return e.deleteVertexArray(T)}function u(T,L,O){const F=O.wireframe===!0;let N=i[T.id];N===void 0&&(N={},i[T.id]=N);let V=N[L.id];V===void 0&&(V={},N[L.id]=V);let k=V[F];return k===void 0&&(k=p(l()),V[F]=k),k}function p(T){const L=[],O=[],F=[];for(let N=0;N<n;N++)L[N]=0,O[N]=0,F[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:O,attributeDivisors:F,object:T,attributes:{},index:null}}function h(T,L,O,F){const N=r.attributes,V=L.attributes;let k=0;const K=O.getAttributes();for(const G in K)if(K[G].location>=0){const ue=N[G];let ye=V[G];if(ye===void 0&&(G==="instanceMatrix"&&T.instanceMatrix&&(ye=T.instanceMatrix),G==="instanceColor"&&T.instanceColor&&(ye=T.instanceColor)),ue===void 0||ue.attribute!==ye||ye&&ue.data!==ye.data)return!0;k++}return r.attributesNum!==k||r.index!==F}function _(T,L,O,F){const N={},V=L.attributes;let k=0;const K=O.getAttributes();for(const G in K)if(K[G].location>=0){let ue=V[G];ue===void 0&&(G==="instanceMatrix"&&T.instanceMatrix&&(ue=T.instanceMatrix),G==="instanceColor"&&T.instanceColor&&(ue=T.instanceColor));const ye={};ye.attribute=ue,ue&&ue.data&&(ye.data=ue.data),N[G]=ye,k++}r.attributes=N,r.attributesNum=k,r.index=F}function g(){const T=r.newAttributes;for(let L=0,O=T.length;L<O;L++)T[L]=0}function m(T){d(T,0)}function d(T,L){const O=r.newAttributes,F=r.enabledAttributes,N=r.attributeDivisors;O[T]=1,F[T]===0&&(e.enableVertexAttribArray(T),F[T]=1),N[T]!==L&&(e.vertexAttribDivisor(T,L),N[T]=L)}function v(){const T=r.newAttributes,L=r.enabledAttributes;for(let O=0,F=L.length;O<F;O++)L[O]!==T[O]&&(e.disableVertexAttribArray(O),L[O]=0)}function x(T,L,O,F,N,V,k){k===!0?e.vertexAttribIPointer(T,L,O,N,V):e.vertexAttribPointer(T,L,O,F,N,V)}function M(T,L,O,F){g();const N=F.attributes,V=O.getAttributes(),k=L.defaultAttributeValues;for(const K in V){const G=V[K];if(G.location>=0){let le=N[K];if(le===void 0&&(K==="instanceMatrix"&&T.instanceMatrix&&(le=T.instanceMatrix),K==="instanceColor"&&T.instanceColor&&(le=T.instanceColor)),le!==void 0){const ue=le.normalized,ye=le.itemSize,he=t.get(le);if(he===void 0)continue;const We=he.buffer,Ke=he.type,He=he.bytesPerElement,W=Ke===e.INT||Ke===e.UNSIGNED_INT||le.gpuType===xs;if(le.isInterleavedBufferAttribute){const Y=le.data,de=Y.stride,Pe=le.offset;if(Y.isInstancedInterleavedBuffer){for(let Te=0;Te<G.locationSize;Te++)d(G.location+Te,Y.meshPerAttribute);T.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Te=0;Te<G.locationSize;Te++)m(G.location+Te);e.bindBuffer(e.ARRAY_BUFFER,We);for(let Te=0;Te<G.locationSize;Te++)x(G.location+Te,ye/G.locationSize,Ke,ue,de*He,(Pe+ye/G.locationSize*Te)*He,W)}else{if(le.isInstancedBufferAttribute){for(let Y=0;Y<G.locationSize;Y++)d(G.location+Y,le.meshPerAttribute);T.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Y=0;Y<G.locationSize;Y++)m(G.location+Y);e.bindBuffer(e.ARRAY_BUFFER,We);for(let Y=0;Y<G.locationSize;Y++)x(G.location+Y,ye/G.locationSize,Ke,ue,ye*He,ye/G.locationSize*Y*He,W)}}else if(k!==void 0){const ue=k[K];if(ue!==void 0)switch(ue.length){case 2:e.vertexAttrib2fv(G.location,ue);break;case 3:e.vertexAttrib3fv(G.location,ue);break;case 4:e.vertexAttrib4fv(G.location,ue);break;default:e.vertexAttrib1fv(G.location,ue)}}}}v()}function w(){P();for(const T in i){const L=i[T];for(const O in L){const F=L[O];for(const N in F)f(F[N].object),delete F[N];delete L[O]}delete i[T]}}function R(T){if(i[T.id]===void 0)return;const L=i[T.id];for(const O in L){const F=L[O];for(const N in F)f(F[N].object),delete F[N];delete L[O]}delete i[T.id]}function A(T){for(const L in i){const O=i[L];if(O[T.id]===void 0)continue;const F=O[T.id];for(const N in F)f(F[N].object),delete F[N];delete O[T.id]}}function P(){E(),a=!0,r!==o&&(r=o,c(r.object))}function E(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:s,reset:P,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:R,releaseStatesOfProgram:A,initAttributes:g,enableAttribute:m,disableUnusedAttributes:v}}function qd(e,t,n){let i;function o(c){i=c}function r(c,f){e.drawArrays(i,c,f),n.update(f,i,1)}function a(c,f,u){u!==0&&(e.drawArraysInstanced(i,c,f,u),n.update(f,i,u))}function s(c,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,f,0,u);let h=0;for(let _=0;_<u;_++)h+=f[_];n.update(h,i,1)}function l(c,f,u,p){if(u===0)return;const h=t.get("WEBGL_multi_draw");if(h===null)for(let _=0;_<c.length;_++)a(c[_],f[_],p[_]);else{h.multiDrawArraysInstancedWEBGL(i,c,0,f,0,p,0,u);let _=0;for(let g=0;g<u;g++)_+=f[g]*p[g];n.update(_,i,1)}}this.setMode=o,this.render=r,this.renderInstances=a,this.renderMultiDraw=s,this.renderMultiDrawInstances=l}function Yd(e,t,n,i){let o;function r(){if(o!==void 0)return o;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");o=e.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function a(A){return!(A!==on&&i.convert(A)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(A){const P=A===Wi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Fn&&i.convert(A)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==yn&&!P)}function l(A){if(A==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const u=n.logarithmicDepthBuffer===!0,p=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),d=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),x=e.getParameter(e.MAX_VARYING_VECTORS),M=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),w=_>0,R=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:s,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:h,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:M,vertexTextures:w,maxSamples:R}}function jd(e){const t=this;let n=null,i=0,o=!1,r=!1;const a=new ol,s=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){const h=u.length!==0||p||i!==0||o;return o=p,i=u.length,h},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){n=f(u,p,0)},this.setState=function(u,p,h){const _=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,d=e.get(u);if(!o||_===null||_.length===0||r&&!m)r?f(null):c();else{const v=r?0:i,x=v*4;let M=d.clippingState||null;l.value=M,M=f(_,p,x,h);for(let w=0;w!==x;++w)M[w]=n[w];d.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(u,p,h,_){const g=u!==null?u.length:0;let m=null;if(g!==0){if(m=l.value,_!==!0||m===null){const d=h+g*4,v=p.matrixWorldInverse;s.getNormalMatrix(v),(m===null||m.length<d)&&(m=new Float32Array(d));for(let x=0,M=h;x!==g;++x,M+=4)a.copy(u[x]).applyMatrix4(v,s),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function $d(e){let t=new WeakMap;function n(a,s){return s===Nr?a.mapping=_i:s===Or&&(a.mapping=Yn),a}function i(a){if(a&&a.isTexture){const s=a.mapping;if(s===Nr||s===Or)if(t.has(a)){const l=t.get(a).texture;return n(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new xl(l.height);return c.fromEquirectangularTexture(e,a),t.set(a,c),a.addEventListener("dispose",o),n(c.texture,a.mapping)}else return null}}return a}function o(a){const s=a.target;s.removeEventListener("dispose",o);const l=t.get(s);l!==void 0&&(t.delete(s),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const Xn=4,ua=[.125,.215,.35,.446,.526,.582],Rn=20,sr=new Cs,da=new De;let cr=null,lr=0,fr=0,ur=!1;const wn=(1+Math.sqrt(5))/2,zn=1/wn,pa=[new ne(-wn,zn,0),new ne(wn,zn,0),new ne(-zn,0,wn),new ne(zn,0,wn),new ne(0,wn,-zn),new ne(0,wn,zn),new ne(-1,1,-1),new ne(1,1,-1),new ne(-1,1,1),new ne(1,1,1)],Zd=new ne;class ha{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,o=100,r={}){const{size:a=256,position:s=Zd}=r;cr=this._renderer.getRenderTarget(),lr=this._renderer.getActiveCubeFace(),fr=this._renderer.getActiveMipmapLevel(),ur=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,o,l,s),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_a(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ga(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(cr,lr,fr),this._renderer.xr.enabled=ur,t.scissorTest=!1,Ti(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===_i||t.mapping===Yn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),cr=this._renderer.getRenderTarget(),lr=this._renderer.getActiveCubeFace(),fr=this._renderer.getActiveMipmapLevel(),ur=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:jt,minFilter:jt,generateMipmaps:!1,type:Wi,format:on,colorSpace:Dt,depthBuffer:!1},o=ma(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ma(t,n,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qd(r)),this._blurMaterial=Jd(r,t,n)}return o}_compileMaterial(t){const n=new lt(this._lodPlanes[0],t);this._renderer.compile(n,sr)}_sceneToCubeUV(t,n,i,o,r){const l=new gn(90,1,n,i),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,h=u.toneMapping;u.getClearColor(da),u.toneMapping=mn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(o),u.clearDepth(),u.setRenderTarget(null));const g=new At({name:"PMREM.Background",side:Ut,depthWrite:!1,depthTest:!1}),m=new lt(new fn,g);let d=!1;const v=t.background;v?v.isColor&&(g.color.copy(v),t.background=null,d=!0):(g.color.copy(da),d=!0);for(let x=0;x<6;x++){const M=x%3;M===0?(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+f[x],r.y,r.z)):M===1?(l.up.set(0,0,c[x]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+f[x],r.z)):(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+f[x]));const w=this._cubeSize;Ti(o,M*w,x>2?w:0,w,w),u.setRenderTarget(o),d&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=h,u.autoClear=p,t.background=v}_textureToCubeUV(t,n){const i=this._renderer,o=t.mapping===_i||t.mapping===Yn;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=_a()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ga());const r=o?this._cubemapMaterial:this._equirectMaterial,a=new lt(this._lodPlanes[0],r),s=r.uniforms;s.envMap.value=t;const l=this._cubeSize;Ti(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(a,sr)}_applyPMREM(t){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const o=this._lodPlanes.length;for(let r=1;r<o;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),s=pa[(o-r-1)%pa.length];this._blur(t,r-1,r,a,s)}n.autoClear=i}_blur(t,n,i,o,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,n,i,o,"latitudinal",r),this._halfBlur(a,t,i,i,o,"longitudinal",r)}_halfBlur(t,n,i,o,r,a,s){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,u=new lt(this._lodPlanes[o],c),p=c.uniforms,h=this._sizeLods[i]-1,_=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*Rn-1),g=r/_,m=isFinite(r)?1+Math.floor(f*g):Rn;m>Rn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Rn}`);const d=[];let v=0;for(let A=0;A<Rn;++A){const P=A/g,E=Math.exp(-P*P/2);d.push(E),A===0?v+=E:A<m&&(v+=2*E)}for(let A=0;A<d.length;A++)d[A]=d[A]/v;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=d,p.latitudinal.value=a==="latitudinal",s&&(p.poleAxis.value=s);const{_lodMax:x}=this;p.dTheta.value=_,p.mipInt.value=x-i;const M=this._sizeLods[o],w=3*M*(o>x-Xn?o-x+Xn:0),R=4*(this._cubeSize-M);Ti(n,w,R,3*M,2*M),l.setRenderTarget(n),l.render(u,sr)}}function Qd(e){const t=[],n=[],i=[];let o=e;const r=e-Xn+1+ua.length;for(let a=0;a<r;a++){const s=Math.pow(2,o);n.push(s);let l=1/s;a>e-Xn?l=ua[a-e+Xn-1]:a===0&&(l=0),i.push(l);const c=1/(s-2),f=-c,u=1+c,p=[f,f,u,f,u,u,f,f,u,u,f,u],h=6,_=6,g=3,m=2,d=1,v=new Float32Array(g*_*h),x=new Float32Array(m*_*h),M=new Float32Array(d*_*h);for(let R=0;R<h;R++){const A=R%3*2/3-1,P=R>2?0:-1,E=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];v.set(E,g*_*R),x.set(p,m*_*R);const T=[R,R,R,R,R,R];M.set(T,d*_*R)}const w=new Mn;w.setAttribute("position",new an(v,g)),w.setAttribute("uv",new an(x,m)),w.setAttribute("faceIndex",new an(M,d)),t.push(w),o>Xn&&o--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function ma(e,t,n){const i=new On(e,t,n);return i.texture.mapping=Xi,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ti(e,t,n,i,o){e.viewport.set(t,n,i,o),e.scissor.set(t,n,i,o)}function Jd(e,t,n){const i=new Float32Array(Rn),o=new ne(0,1,0);return new It({name:"SphericalGaussianBlur",defines:{n:Rn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:io(),fragmentShader:`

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
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function ga(){return new It({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:io(),fragmentShader:`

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
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function _a(){return new It({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:io(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function io(){return`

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
	`}function ep(e){let t=new WeakMap,n=null;function i(s){if(s&&s.isTexture){const l=s.mapping,c=l===Nr||l===Or,f=l===_i||l===Yn;if(c||f){let u=t.get(s);const p=u!==void 0?u.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==p)return n===null&&(n=new ha(e)),u=c?n.fromEquirectangular(s,u):n.fromCubemap(s,u),u.texture.pmremVersion=s.pmremVersion,t.set(s,u),u.texture;if(u!==void 0)return u.texture;{const h=s.image;return c&&h&&h.height>0||f&&h&&o(h)?(n===null&&(n=new ha(e)),u=c?n.fromEquirectangular(s):n.fromCubemap(s),u.texture.pmremVersion=s.pmremVersion,t.set(s,u),s.addEventListener("dispose",r),u.texture):null}}}return s}function o(s){let l=0;const c=6;for(let f=0;f<c;f++)s[f]!==void 0&&l++;return l===c}function r(s){const l=s.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:a}}function tp(e){const t={};function n(i){if(t[i]!==void 0)return t[i];let o;switch(i){case"WEBGL_depth_texture":o=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=e.getExtension(i)}return t[i]=o,o}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const o=n(i);return o===null&&Ar("THREE.WebGLRenderer: "+i+" extension not supported."),o}}}function np(e,t,n,i){const o={},r=new WeakMap;function a(u){const p=u.target;p.index!==null&&t.remove(p.index);for(const _ in p.attributes)t.remove(p.attributes[_]);p.removeEventListener("dispose",a),delete o[p.id];const h=r.get(p);h&&(t.remove(h),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,n.memory.geometries--}function s(u,p){return o[p.id]===!0||(p.addEventListener("dispose",a),o[p.id]=!0,n.memory.geometries++),p}function l(u){const p=u.attributes;for(const h in p)t.update(p[h],e.ARRAY_BUFFER)}function c(u){const p=[],h=u.index,_=u.attributes.position;let g=0;if(h!==null){const v=h.array;g=h.version;for(let x=0,M=v.length;x<M;x+=3){const w=v[x+0],R=v[x+1],A=v[x+2];p.push(w,R,R,A,A,w)}}else if(_!==void 0){const v=_.array;g=_.version;for(let x=0,M=v.length/3-1;x<M;x+=3){const w=x+0,R=x+1,A=x+2;p.push(w,R,R,A,A,w)}}else return;const m=new(bl(p)?Tl:Ls)(p,1);m.version=g;const d=r.get(u);d&&t.remove(d),r.set(u,m)}function f(u){const p=r.get(u);if(p){const h=u.index;h!==null&&p.version<h.version&&c(u)}else c(u);return r.get(u)}return{get:s,update:l,getWireframeAttribute:f}}function ip(e,t,n){let i;function o(p){i=p}let r,a;function s(p){r=p.type,a=p.bytesPerElement}function l(p,h){e.drawElements(i,h,r,p*a),n.update(h,i,1)}function c(p,h,_){_!==0&&(e.drawElementsInstanced(i,h,r,p*a,_),n.update(h,i,_))}function f(p,h,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,p,0,_);let m=0;for(let d=0;d<_;d++)m+=h[d];n.update(m,i,1)}function u(p,h,_,g){if(_===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<p.length;d++)c(p[d]/a,h[d],g[d]);else{m.multiDrawElementsInstancedWEBGL(i,h,0,r,p,0,g,0,_);let d=0;for(let v=0;v<_;v++)d+=h[v]*g[v];n.update(d,i,1)}}this.setMode=o,this.setIndex=s,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function rp(e){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,s){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=s*(r/3);break;case e.LINES:n.lines+=s*(r/2);break;case e.LINE_STRIP:n.lines+=s*(r-1);break;case e.LINE_LOOP:n.lines+=s*r;break;case e.POINTS:n.points+=s*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function o(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:o,update:i}}function op(e,t,n){const i=new WeakMap,o=new wt;function r(a,s,l){const c=a.morphTargetInfluences,f=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,u=f!==void 0?f.length:0;let p=i.get(s);if(p===void 0||p.count!==u){let E=function(){A.dispose(),i.delete(s),s.removeEventListener("dispose",E)};p!==void 0&&p.texture.dispose();const h=s.morphAttributes.position!==void 0,_=s.morphAttributes.normal!==void 0,g=s.morphAttributes.color!==void 0,m=s.morphAttributes.position||[],d=s.morphAttributes.normal||[],v=s.morphAttributes.color||[];let x=0;h===!0&&(x=1),_===!0&&(x=2),g===!0&&(x=3);let M=s.attributes.position.count*x,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const R=new Float32Array(M*w*4*u),A=new bs(R,M,w,u);A.type=yn,A.needsUpdate=!0;const P=x*4;for(let T=0;T<u;T++){const L=m[T],O=d[T],F=v[T],N=M*w*4*T;for(let V=0;V<L.count;V++){const k=V*P;h===!0&&(o.fromBufferAttribute(L,V),R[N+k+0]=o.x,R[N+k+1]=o.y,R[N+k+2]=o.z,R[N+k+3]=0),_===!0&&(o.fromBufferAttribute(O,V),R[N+k+4]=o.x,R[N+k+5]=o.y,R[N+k+6]=o.z,R[N+k+7]=0),g===!0&&(o.fromBufferAttribute(F,V),R[N+k+8]=o.x,R[N+k+9]=o.y,R[N+k+10]=o.z,R[N+k+11]=F.itemSize===4?o.w:1)}}p={count:u,texture:A,size:new ut(M,w)},i.set(s,p),s.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let h=0;for(let g=0;g<c.length;g++)h+=c[g];const _=s.morphTargetsRelative?1:1-h;l.getUniforms().setValue(e,"morphTargetBaseInfluence",_),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",p.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",p.size)}return{update:r}}function ap(e,t,n,i){let o=new WeakMap;function r(l){const c=i.render.frame,f=l.geometry,u=t.get(l,f);if(o.get(u)!==c&&(t.update(u),o.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",s)===!1&&l.addEventListener("dispose",s),o.get(l)!==c&&(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,e.ARRAY_BUFFER),o.set(l,c))),l.isSkinnedMesh){const p=l.skeleton;o.get(p)!==c&&(p.update(),o.set(p,c))}return u}function a(){o=new WeakMap}function s(l){const c=l.target;c.removeEventListener("dispose",s),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:r,dispose:a}}const qs=new Fr,va=new Qr(1,1),Ys=new bs,js=new Nl,$s=new Il,Ma=[],xa=[],Sa=new Float32Array(16),Ea=new Float32Array(9),Ta=new Float32Array(4);function Jn(e,t,n){const i=e[0];if(i<=0||i>0)return e;const o=t*n;let r=Ma[o];if(r===void 0&&(r=new Float32Array(o),Ma[o]=r),t!==0){i.toArray(r,0);for(let a=1,s=0;a!==t;++a)s+=n,e[a].toArray(r,s)}return r}function dt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function pt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Ki(e,t){let n=xa[t];n===void 0&&(n=new Int32Array(t),xa[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function sp(e,t){const n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function cp(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(dt(n,t))return;e.uniform2fv(this.addr,t),pt(n,t)}}function lp(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(dt(n,t))return;e.uniform3fv(this.addr,t),pt(n,t)}}function fp(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(dt(n,t))return;e.uniform4fv(this.addr,t),pt(n,t)}}function up(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(dt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),pt(n,t)}else{if(dt(n,i))return;Ta.set(i),e.uniformMatrix2fv(this.addr,!1,Ta),pt(n,i)}}function dp(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(dt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),pt(n,t)}else{if(dt(n,i))return;Ea.set(i),e.uniformMatrix3fv(this.addr,!1,Ea),pt(n,i)}}function pp(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(dt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),pt(n,t)}else{if(dt(n,i))return;Sa.set(i),e.uniformMatrix4fv(this.addr,!1,Sa),pt(n,i)}}function hp(e,t){const n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function mp(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(dt(n,t))return;e.uniform2iv(this.addr,t),pt(n,t)}}function gp(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(dt(n,t))return;e.uniform3iv(this.addr,t),pt(n,t)}}function _p(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(dt(n,t))return;e.uniform4iv(this.addr,t),pt(n,t)}}function vp(e,t){const n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Mp(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(dt(n,t))return;e.uniform2uiv(this.addr,t),pt(n,t)}}function xp(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(dt(n,t))return;e.uniform3uiv(this.addr,t),pt(n,t)}}function Sp(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(dt(n,t))return;e.uniform4uiv(this.addr,t),pt(n,t)}}function Ep(e,t,n){const i=this.cache,o=n.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o);let r;this.type===e.SAMPLER_2D_SHADOW?(va.compareFunction=ms,r=va):r=qs,n.setTexture2D(t||r,o)}function Tp(e,t,n){const i=this.cache,o=n.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o),n.setTexture3D(t||js,o)}function bp(e,t,n){const i=this.cache,o=n.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o),n.setTextureCube(t||$s,o)}function wp(e,t,n){const i=this.cache,o=n.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o),n.setTexture2DArray(t||Ys,o)}function Rp(e){switch(e){case 5126:return sp;case 35664:return cp;case 35665:return lp;case 35666:return fp;case 35674:return up;case 35675:return dp;case 35676:return pp;case 5124:case 35670:return hp;case 35667:case 35671:return mp;case 35668:case 35672:return gp;case 35669:case 35673:return _p;case 5125:return vp;case 36294:return Mp;case 36295:return xp;case 36296:return Sp;case 35678:case 36198:case 36298:case 36306:case 35682:return Ep;case 35679:case 36299:case 36307:return Tp;case 35680:case 36300:case 36308:case 36293:return bp;case 36289:case 36303:case 36311:case 36292:return wp}}function Ap(e,t){e.uniform1fv(this.addr,t)}function yp(e,t){const n=Jn(t,this.size,2);e.uniform2fv(this.addr,n)}function Cp(e,t){const n=Jn(t,this.size,3);e.uniform3fv(this.addr,n)}function Lp(e,t){const n=Jn(t,this.size,4);e.uniform4fv(this.addr,n)}function Pp(e,t){const n=Jn(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Up(e,t){const n=Jn(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Dp(e,t){const n=Jn(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Ip(e,t){e.uniform1iv(this.addr,t)}function Np(e,t){e.uniform2iv(this.addr,t)}function Op(e,t){e.uniform3iv(this.addr,t)}function Fp(e,t){e.uniform4iv(this.addr,t)}function Bp(e,t){e.uniform1uiv(this.addr,t)}function kp(e,t){e.uniform2uiv(this.addr,t)}function Gp(e,t){e.uniform3uiv(this.addr,t)}function Hp(e,t){e.uniform4uiv(this.addr,t)}function zp(e,t,n){const i=this.cache,o=t.length,r=Ki(n,o);dt(i,r)||(e.uniform1iv(this.addr,r),pt(i,r));for(let a=0;a!==o;++a)n.setTexture2D(t[a]||qs,r[a])}function Vp(e,t,n){const i=this.cache,o=t.length,r=Ki(n,o);dt(i,r)||(e.uniform1iv(this.addr,r),pt(i,r));for(let a=0;a!==o;++a)n.setTexture3D(t[a]||js,r[a])}function Wp(e,t,n){const i=this.cache,o=t.length,r=Ki(n,o);dt(i,r)||(e.uniform1iv(this.addr,r),pt(i,r));for(let a=0;a!==o;++a)n.setTextureCube(t[a]||$s,r[a])}function Xp(e,t,n){const i=this.cache,o=t.length,r=Ki(n,o);dt(i,r)||(e.uniform1iv(this.addr,r),pt(i,r));for(let a=0;a!==o;++a)n.setTexture2DArray(t[a]||Ys,r[a])}function Kp(e){switch(e){case 5126:return Ap;case 35664:return yp;case 35665:return Cp;case 35666:return Lp;case 35674:return Pp;case 35675:return Up;case 35676:return Dp;case 5124:case 35670:return Ip;case 35667:case 35671:return Np;case 35668:case 35672:return Op;case 35669:case 35673:return Fp;case 5125:return Bp;case 36294:return kp;case 36295:return Gp;case 36296:return Hp;case 35678:case 36198:case 36298:case 36306:case 35682:return zp;case 35679:case 36299:case 36307:return Vp;case 35680:case 36300:case 36308:case 36293:return Wp;case 36289:case 36303:case 36311:case 36292:return Xp}}class qp{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=Rp(n.type)}}class Yp{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=Kp(n.type)}}class jp{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){const o=this.seq;for(let r=0,a=o.length;r!==a;++r){const s=o[r];s.setValue(t,n[s.id],i)}}}const dr=/(\w+)(\])?(\[|\.)?/g;function ba(e,t){e.seq.push(t),e.map[t.id]=t}function $p(e,t,n){const i=e.name,o=i.length;for(dr.lastIndex=0;;){const r=dr.exec(i),a=dr.lastIndex;let s=r[1];const l=r[2]==="]",c=r[3];if(l&&(s=s|0),c===void 0||c==="["&&a+2===o){ba(n,c===void 0?new qp(s,e,t):new Yp(s,e,t));break}else{let u=n.map[s];u===void 0&&(u=new jp(s),ba(n,u)),n=u}}}class Ii{constructor(t,n){this.seq=[],this.map={};const i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const r=t.getActiveUniform(n,o),a=t.getUniformLocation(n,r.name);$p(r,a,this)}}setValue(t,n,i,o){const r=this.map[n];r!==void 0&&r.setValue(t,i,o)}setOptional(t,n,i){const o=n[i];o!==void 0&&this.setValue(t,i,o)}static upload(t,n,i,o){for(let r=0,a=n.length;r!==a;++r){const s=n[r],l=i[s.id];l.needsUpdate!==!1&&s.setValue(t,l.value,o)}}static seqWithValue(t,n){const i=[];for(let o=0,r=t.length;o!==r;++o){const a=t[o];a.id in n&&i.push(a)}return i}}function wa(e,t,n){const i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}const Zp=37297;let Qp=0;function Jp(e,t){const n=e.split(`
`),i=[],o=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=o;a<r;a++){const s=a+1;i.push(`${s===t?">":" "} ${s}: ${n[a]}`)}return i.join(`
`)}const Ra=new Ve;function eh(e){st._getMatrix(Ra,st.workingColorSpace,e);const t=`mat3( ${Ra.elements.map(n=>n.toFixed(4))} )`;switch(st.getTransfer(e)){case ys:return[t,"LinearTransferOETF"];case Qe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Aa(e,t,n){const i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const s=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+Jp(e.getShaderSource(t),s)}else return r}function th(e,t){const n=eh(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function nh(e,t){let n;switch(t){case Dl:n="Linear";break;case Ul:n="Reinhard";break;case Pl:n="Cineon";break;case Ll:n="ACESFilmic";break;case Cl:n="AgX";break;case yl:n="Neutral";break;case Al:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const bi=new ne;function ih(){st.getLuminanceCoefficients(bi);const e=bi.x.toFixed(4),t=bi.y.toFixed(4),n=bi.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rh(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(si).join(`
`)}function oh(e){const t=[];for(const n in e){const i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function ah(e,t){const n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let o=0;o<i;o++){const r=e.getActiveAttrib(t,o),a=r.name;let s=1;r.type===e.FLOAT_MAT2&&(s=2),r.type===e.FLOAT_MAT3&&(s=3),r.type===e.FLOAT_MAT4&&(s=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:s}}return n}function si(e){return e!==""}function ya(e,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ca(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const sh=/^[ \t]*#include +<([\w\d./]+)>/gm;function zr(e){return e.replace(sh,lh)}const ch=new Map;function lh(e,t){let n=Fe[t];if(n===void 0){const i=ch.get(t);if(i!==void 0)n=Fe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return zr(n)}const fh=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function La(e){return e.replace(fh,uh)}function uh(e,t,n,i){let o="";for(let r=parseInt(t);r<parseInt(n);r++)o+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return o}function Pa(e){let t=`precision ${e.precision} float;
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
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function dh(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===gs?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===Rl?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===nn&&(t="SHADOWMAP_TYPE_VSM"),t}function ph(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case _i:case Yn:t="ENVMAP_TYPE_CUBE";break;case Xi:t="ENVMAP_TYPE_CUBE_UV";break}return t}function hh(e){let t="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===Yn&&(t="ENVMAP_MODE_REFRACTION"),t}function mh(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case kl:t="ENVMAP_BLENDING_MULTIPLY";break;case Bl:t="ENVMAP_BLENDING_MIX";break;case Fl:t="ENVMAP_BLENDING_ADD";break}return t}function gh(e){const t=e.envMapCubeUVHeight;if(t===null)return null;const n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function _h(e,t,n,i){const o=e.getContext(),r=n.defines;let a=n.vertexShader,s=n.fragmentShader;const l=dh(n),c=ph(n),f=hh(n),u=mh(n),p=gh(n),h=rh(n),_=oh(r),g=o.createProgram();let m,d,v=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(si).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(si).join(`
`),d.length>0&&(d+=`
`)):(m=[Pa(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(si).join(`
`),d=[Pa(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+f:"",n.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==mn?"#define TONE_MAPPING":"",n.toneMapping!==mn?Fe.tonemapping_pars_fragment:"",n.toneMapping!==mn?nh("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Fe.colorspace_pars_fragment,th("linearToOutputTexel",n.outputColorSpace),ih(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(si).join(`
`)),a=zr(a),a=ya(a,n),a=Ca(a,n),s=zr(s),s=ya(s,n),s=Ca(s,n),a=La(a),s=La(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",n.glslVersion===aa?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===aa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const x=v+m+a,M=v+d+s,w=wa(o,o.VERTEX_SHADER,x),R=wa(o,o.FRAGMENT_SHADER,M);o.attachShader(g,w),o.attachShader(g,R),n.index0AttributeName!==void 0?o.bindAttribLocation(g,0,n.index0AttributeName):n.morphTargets===!0&&o.bindAttribLocation(g,0,"position"),o.linkProgram(g);function A(L){if(e.debug.checkShaderErrors){const O=o.getProgramInfoLog(g)||"",F=o.getShaderInfoLog(w)||"",N=o.getShaderInfoLog(R)||"",V=O.trim(),k=F.trim(),K=N.trim();let G=!0,le=!0;if(o.getProgramParameter(g,o.LINK_STATUS)===!1)if(G=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(o,g,w,R);else{const ue=Aa(o,w,"vertex"),ye=Aa(o,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(g,o.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+V+`
`+ue+`
`+ye)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(k===""||K==="")&&(le=!1);le&&(L.diagnostics={runnable:G,programLog:V,vertexShader:{log:k,prefix:m},fragmentShader:{log:K,prefix:d}})}o.deleteShader(w),o.deleteShader(R),P=new Ii(o,g),E=ah(o,g)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=o.getProgramParameter(g,Zp)),T},this.destroy=function(){i.releaseStatesOfProgram(this),o.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Qp++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=R,this}let vh=0;class Mh{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const n=t.vertexShader,i=t.fragmentShader,o=this._getShaderStage(n),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(o)===!1&&(a.add(o),o.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const n=this.materialCache.get(t);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const n=this.materialCache;let i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){const n=this.shaderCache;let i=n.get(t);return i===void 0&&(i=new xh(t),n.set(t,i)),i}}class xh{constructor(t){this.id=vh++,this.code=t,this.usedTimes=0}}function Sh(e,t,n,i,o,r,a){const s=new wl,l=new Mh,c=new Set,f=[],u=o.logarithmicDepthBuffer,p=o.vertexTextures;let h=o.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,T,L,O,F){const N=O.fog,V=F.geometry,k=E.isMeshStandardMaterial?O.environment:null,K=(E.isMeshStandardMaterial?n:t).get(E.envMap||k),G=K&&K.mapping===Xi?K.image.height:null,le=_[E.type];E.precision!==null&&(h=o.getMaxPrecision(E.precision),h!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",h,"instead."));const ue=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ye=ue!==void 0?ue.length:0;let he=0;V.morphAttributes.position!==void 0&&(he=1),V.morphAttributes.normal!==void 0&&(he=2),V.morphAttributes.color!==void 0&&(he=3);let We,Ke,He,W;if(le){const Xe=qt[le];We=Xe.vertexShader,Ke=Xe.fragmentShader}else We=E.vertexShader,Ke=E.fragmentShader,l.update(E),He=l.getVertexShaderID(E),W=l.getFragmentShaderID(E);const Y=e.getRenderTarget(),de=e.state.buffers.depth.getReversed(),Pe=F.isInstancedMesh===!0,Te=F.isBatchedMesh===!0,Ge=!!E.map,_t=!!E.matcap,C=!!K,Je=!!E.aoMap,Ie=!!E.lightMap,Ce=!!E.bumpMap,_e=!!E.normalMap,et=!!E.displacementMap,ve=!!E.emissiveMap,Oe=!!E.metalnessMap,ht=!!E.roughnessMap,ct=E.anisotropy>0,y=E.clearcoat>0,S=E.dispersion>0,B=E.iridescence>0,q=E.sheen>0,$=E.transmission>0,X=ct&&!!E.anisotropyMap,Ee=y&&!!E.clearcoatMap,te=y&&!!E.clearcoatNormalMap,Me=y&&!!E.clearcoatRoughnessMap,xe=B&&!!E.iridescenceMap,J=B&&!!E.iridescenceThicknessMap,ce=q&&!!E.sheenColorMap,Ae=q&&!!E.sheenRoughnessMap,Se=!!E.specularMap,ae=!!E.specularColorMap,Ne=!!E.specularIntensityMap,U=$&&!!E.transmissionMap,ee=$&&!!E.thicknessMap,ie=!!E.gradientMap,pe=!!E.alphaMap,Z=E.alphaTest>0,j=!!E.alphaHash,ge=!!E.extensions;let Ue=mn;E.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Ue=e.toneMapping);const je={shaderID:le,shaderType:E.type,shaderName:E.name,vertexShader:We,fragmentShader:Ke,defines:E.defines,customVertexShaderID:He,customFragmentShaderID:W,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:h,batching:Te,batchingColor:Te&&F._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&F.instanceColor!==null,instancingMorph:Pe&&F.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Y===null?e.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Dt,alphaToCoverage:!!E.alphaToCoverage,map:Ge,matcap:_t,envMap:C,envMapMode:C&&K.mapping,envMapCubeUVHeight:G,aoMap:Je,lightMap:Ie,bumpMap:Ce,normalMap:_e,displacementMap:p&&et,emissiveMap:ve,normalMapObjectSpace:_e&&E.normalMapType===El,normalMapTangentSpace:_e&&E.normalMapType===Sl,metalnessMap:Oe,roughnessMap:ht,anisotropy:ct,anisotropyMap:X,clearcoat:y,clearcoatMap:Ee,clearcoatNormalMap:te,clearcoatRoughnessMap:Me,dispersion:S,iridescence:B,iridescenceMap:xe,iridescenceThicknessMap:J,sheen:q,sheenColorMap:ce,sheenRoughnessMap:Ae,specularMap:Se,specularColorMap:ae,specularIntensityMap:Ne,transmission:$,transmissionMap:U,thicknessMap:ee,gradientMap:ie,opaque:E.transparent===!1&&E.blending===Di&&E.alphaToCoverage===!1,alphaMap:pe,alphaTest:Z,alphaHash:j,combine:E.combine,mapUv:Ge&&g(E.map.channel),aoMapUv:Je&&g(E.aoMap.channel),lightMapUv:Ie&&g(E.lightMap.channel),bumpMapUv:Ce&&g(E.bumpMap.channel),normalMapUv:_e&&g(E.normalMap.channel),displacementMapUv:et&&g(E.displacementMap.channel),emissiveMapUv:ve&&g(E.emissiveMap.channel),metalnessMapUv:Oe&&g(E.metalnessMap.channel),roughnessMapUv:ht&&g(E.roughnessMap.channel),anisotropyMapUv:X&&g(E.anisotropyMap.channel),clearcoatMapUv:Ee&&g(E.clearcoatMap.channel),clearcoatNormalMapUv:te&&g(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&g(E.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&g(E.iridescenceMap.channel),iridescenceThicknessMapUv:J&&g(E.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&g(E.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&g(E.sheenRoughnessMap.channel),specularMapUv:Se&&g(E.specularMap.channel),specularColorMapUv:ae&&g(E.specularColorMap.channel),specularIntensityMapUv:Ne&&g(E.specularIntensityMap.channel),transmissionMapUv:U&&g(E.transmissionMap.channel),thicknessMapUv:ee&&g(E.thicknessMap.channel),alphaMapUv:pe&&g(E.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(_e||ct),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!V.attributes.uv&&(Ge||pe),fog:!!N,useFog:E.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:de,skinning:F.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:he,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:e.shadowMap.enabled&&L.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ue,decodeVideoTexture:Ge&&E.map.isVideoTexture===!0&&st.getTransfer(E.map.colorSpace)===Qe,decodeVideoTextureEmissive:ve&&E.emissiveMap.isVideoTexture===!0&&st.getTransfer(E.emissiveMap.colorSpace)===Qe,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Rt,flipSided:E.side===Ut,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:ge&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ge&&E.extensions.multiDraw===!0||Te)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return je.vertexUv1s=c.has(1),je.vertexUv2s=c.has(2),je.vertexUv3s=c.has(3),c.clear(),je}function d(E){const T=[];if(E.shaderID?T.push(E.shaderID):(T.push(E.customVertexShaderID),T.push(E.customFragmentShaderID)),E.defines!==void 0)for(const L in E.defines)T.push(L),T.push(E.defines[L]);return E.isRawShaderMaterial===!1&&(v(T,E),x(T,E),T.push(e.outputColorSpace)),T.push(E.customProgramCacheKey),T.join()}function v(E,T){E.push(T.precision),E.push(T.outputColorSpace),E.push(T.envMapMode),E.push(T.envMapCubeUVHeight),E.push(T.mapUv),E.push(T.alphaMapUv),E.push(T.lightMapUv),E.push(T.aoMapUv),E.push(T.bumpMapUv),E.push(T.normalMapUv),E.push(T.displacementMapUv),E.push(T.emissiveMapUv),E.push(T.metalnessMapUv),E.push(T.roughnessMapUv),E.push(T.anisotropyMapUv),E.push(T.clearcoatMapUv),E.push(T.clearcoatNormalMapUv),E.push(T.clearcoatRoughnessMapUv),E.push(T.iridescenceMapUv),E.push(T.iridescenceThicknessMapUv),E.push(T.sheenColorMapUv),E.push(T.sheenRoughnessMapUv),E.push(T.specularMapUv),E.push(T.specularColorMapUv),E.push(T.specularIntensityMapUv),E.push(T.transmissionMapUv),E.push(T.thicknessMapUv),E.push(T.combine),E.push(T.fogExp2),E.push(T.sizeAttenuation),E.push(T.morphTargetsCount),E.push(T.morphAttributeCount),E.push(T.numDirLights),E.push(T.numPointLights),E.push(T.numSpotLights),E.push(T.numSpotLightMaps),E.push(T.numHemiLights),E.push(T.numRectAreaLights),E.push(T.numDirLightShadows),E.push(T.numPointLightShadows),E.push(T.numSpotLightShadows),E.push(T.numSpotLightShadowsWithMaps),E.push(T.numLightProbes),E.push(T.shadowMapType),E.push(T.toneMapping),E.push(T.numClippingPlanes),E.push(T.numClipIntersection),E.push(T.depthPacking)}function x(E,T){s.disableAll(),T.supportsVertexTextures&&s.enable(0),T.instancing&&s.enable(1),T.instancingColor&&s.enable(2),T.instancingMorph&&s.enable(3),T.matcap&&s.enable(4),T.envMap&&s.enable(5),T.normalMapObjectSpace&&s.enable(6),T.normalMapTangentSpace&&s.enable(7),T.clearcoat&&s.enable(8),T.iridescence&&s.enable(9),T.alphaTest&&s.enable(10),T.vertexColors&&s.enable(11),T.vertexAlphas&&s.enable(12),T.vertexUv1s&&s.enable(13),T.vertexUv2s&&s.enable(14),T.vertexUv3s&&s.enable(15),T.vertexTangents&&s.enable(16),T.anisotropy&&s.enable(17),T.alphaHash&&s.enable(18),T.batching&&s.enable(19),T.dispersion&&s.enable(20),T.batchingColor&&s.enable(21),T.gradientMap&&s.enable(22),E.push(s.mask),s.disableAll(),T.fog&&s.enable(0),T.useFog&&s.enable(1),T.flatShading&&s.enable(2),T.logarithmicDepthBuffer&&s.enable(3),T.reversedDepthBuffer&&s.enable(4),T.skinning&&s.enable(5),T.morphTargets&&s.enable(6),T.morphNormals&&s.enable(7),T.morphColors&&s.enable(8),T.premultipliedAlpha&&s.enable(9),T.shadowMapEnabled&&s.enable(10),T.doubleSided&&s.enable(11),T.flipSided&&s.enable(12),T.useDepthPacking&&s.enable(13),T.dithering&&s.enable(14),T.transmission&&s.enable(15),T.sheen&&s.enable(16),T.opaque&&s.enable(17),T.pointsUvs&&s.enable(18),T.decodeVideoTexture&&s.enable(19),T.decodeVideoTextureEmissive&&s.enable(20),T.alphaToCoverage&&s.enable(21),E.push(s.mask)}function M(E){const T=_[E.type];let L;if(T){const O=qt[T];L=ws.clone(O.uniforms)}else L=E.uniforms;return L}function w(E,T){let L;for(let O=0,F=f.length;O<F;O++){const N=f[O];if(N.cacheKey===T){L=N,++L.usedTimes;break}}return L===void 0&&(L=new _h(e,T,E,r),f.push(L)),L}function R(E){if(--E.usedTimes===0){const T=f.indexOf(E);f[T]=f[f.length-1],f.pop(),E.destroy()}}function A(E){l.remove(E)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:M,acquireProgram:w,releaseProgram:R,releaseShaderCache:A,programs:f,dispose:P}}function Eh(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let s=e.get(a);return s===void 0&&(s={},e.set(a,s)),s}function i(a){e.delete(a)}function o(a,s,l){e.get(a)[s]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:o,dispose:r}}function Th(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function Ua(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Da(){const e=[];let t=0;const n=[],i=[],o=[];function r(){t=0,n.length=0,i.length=0,o.length=0}function a(u,p,h,_,g,m){let d=e[t];return d===void 0?(d={id:u.id,object:u,geometry:p,material:h,groupOrder:_,renderOrder:u.renderOrder,z:g,group:m},e[t]=d):(d.id=u.id,d.object=u,d.geometry=p,d.material=h,d.groupOrder=_,d.renderOrder=u.renderOrder,d.z=g,d.group=m),t++,d}function s(u,p,h,_,g,m){const d=a(u,p,h,_,g,m);h.transmission>0?i.push(d):h.transparent===!0?o.push(d):n.push(d)}function l(u,p,h,_,g,m){const d=a(u,p,h,_,g,m);h.transmission>0?i.unshift(d):h.transparent===!0?o.unshift(d):n.unshift(d)}function c(u,p){n.length>1&&n.sort(u||Th),i.length>1&&i.sort(p||Ua),o.length>1&&o.sort(p||Ua)}function f(){for(let u=t,p=e.length;u<p;u++){const h=e[u];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:n,transmissive:i,transparent:o,init:r,push:s,unshift:l,finish:f,sort:c}}function bh(){let e=new WeakMap;function t(i,o){const r=e.get(i);let a;return r===void 0?(a=new Da,e.set(i,[a])):o>=r.length?(a=new Da,r.push(a)):a=r[o],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function wh(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new ne,color:new De};break;case"SpotLight":n={position:new ne,direction:new ne,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new ne,color:new De,distance:0,decay:0};break;case"HemisphereLight":n={direction:new ne,skyColor:new De,groundColor:new De};break;case"RectAreaLight":n={color:new De,position:new ne,halfWidth:new ne,halfHeight:new ne};break}return e[t.id]=n,n}}}function Rh(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}let Ah=0;function yh(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Ch(e){const t=new wh,n=Rh(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new ne);const o=new ne,r=new Wt,a=new Wt;function s(c){let f=0,u=0,p=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let h=0,_=0,g=0,m=0,d=0,v=0,x=0,M=0,w=0,R=0,A=0;c.sort(yh);for(let E=0,T=c.length;E<T;E++){const L=c[E],O=L.color,F=L.intensity,N=L.distance,V=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)f+=O.r*F,u+=O.g*F,p+=O.b*F;else if(L.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(L.sh.coefficients[k],F);A++}else if(L.isDirectionalLight){const k=t.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const K=L.shadow,G=n.get(L);G.shadowIntensity=K.intensity,G.shadowBias=K.bias,G.shadowNormalBias=K.normalBias,G.shadowRadius=K.radius,G.shadowMapSize=K.mapSize,i.directionalShadow[h]=G,i.directionalShadowMap[h]=V,i.directionalShadowMatrix[h]=L.shadow.matrix,v++}i.directional[h]=k,h++}else if(L.isSpotLight){const k=t.get(L);k.position.setFromMatrixPosition(L.matrixWorld),k.color.copy(O).multiplyScalar(F),k.distance=N,k.coneCos=Math.cos(L.angle),k.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),k.decay=L.decay,i.spot[g]=k;const K=L.shadow;if(L.map&&(i.spotLightMap[w]=L.map,w++,K.updateMatrices(L),L.castShadow&&R++),i.spotLightMatrix[g]=K.matrix,L.castShadow){const G=n.get(L);G.shadowIntensity=K.intensity,G.shadowBias=K.bias,G.shadowNormalBias=K.normalBias,G.shadowRadius=K.radius,G.shadowMapSize=K.mapSize,i.spotShadow[g]=G,i.spotShadowMap[g]=V,M++}g++}else if(L.isRectAreaLight){const k=t.get(L);k.color.copy(O).multiplyScalar(F),k.halfWidth.set(L.width*.5,0,0),k.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=k,m++}else if(L.isPointLight){const k=t.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),k.distance=L.distance,k.decay=L.decay,L.castShadow){const K=L.shadow,G=n.get(L);G.shadowIntensity=K.intensity,G.shadowBias=K.bias,G.shadowNormalBias=K.normalBias,G.shadowRadius=K.radius,G.shadowMapSize=K.mapSize,G.shadowCameraNear=K.camera.near,G.shadowCameraFar=K.camera.far,i.pointShadow[_]=G,i.pointShadowMap[_]=V,i.pointShadowMatrix[_]=L.shadow.matrix,x++}i.point[_]=k,_++}else if(L.isHemisphereLight){const k=t.get(L);k.skyColor.copy(L.color).multiplyScalar(F),k.groundColor.copy(L.groundColor).multiplyScalar(F),i.hemi[d]=k,d++}}m>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=re.LTC_FLOAT_1,i.rectAreaLTC2=re.LTC_FLOAT_2):(i.rectAreaLTC1=re.LTC_HALF_1,i.rectAreaLTC2=re.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=p;const P=i.hash;(P.directionalLength!==h||P.pointLength!==_||P.spotLength!==g||P.rectAreaLength!==m||P.hemiLength!==d||P.numDirectionalShadows!==v||P.numPointShadows!==x||P.numSpotShadows!==M||P.numSpotMaps!==w||P.numLightProbes!==A)&&(i.directional.length=h,i.spot.length=g,i.rectArea.length=m,i.point.length=_,i.hemi.length=d,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=M+w-R,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=A,P.directionalLength=h,P.pointLength=_,P.spotLength=g,P.rectAreaLength=m,P.hemiLength=d,P.numDirectionalShadows=v,P.numPointShadows=x,P.numSpotShadows=M,P.numSpotMaps=w,P.numLightProbes=A,i.version=Ah++)}function l(c,f){let u=0,p=0,h=0,_=0,g=0;const m=f.matrixWorldInverse;for(let d=0,v=c.length;d<v;d++){const x=c[d];if(x.isDirectionalLight){const M=i.directional[u];M.direction.setFromMatrixPosition(x.matrixWorld),o.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(o),M.direction.transformDirection(m),u++}else if(x.isSpotLight){const M=i.spot[h];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(x.matrixWorld),o.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(o),M.direction.transformDirection(m),h++}else if(x.isRectAreaLight){const M=i.rectArea[_];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),_++}else if(x.isPointLight){const M=i.point[p];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),p++}else if(x.isHemisphereLight){const M=i.hemi[g];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(m),g++}}}return{setup:s,setupView:l,state:i}}function Ia(e){const t=new Ch(e),n=[],i=[];function o(f){c.camera=f,n.length=0,i.length=0}function r(f){n.push(f)}function a(f){i.push(f)}function s(){t.setup(n)}function l(f){t.setupView(n,f)}const c={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:o,state:c,setupLights:s,setupLightsView:l,pushLight:r,pushShadow:a}}function Lh(e){let t=new WeakMap;function n(o,r=0){const a=t.get(o);let s;return a===void 0?(s=new Ia(e),t.set(o,[s])):r>=a.length?(s=new Ia(e),a.push(s)):s=a[r],s}function i(){t=new WeakMap}return{get:n,dispose:i}}const Ph=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Uh=`uniform sampler2D shadow_pass;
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
}`;function Dh(e,t,n){let i=new ds;const o=new ut,r=new ut,a=new wt,s=new al({depthPacking:sl}),l=new cl,c={},f=n.maxTextureSize,u={[qn]:Ut,[Ut]:qn,[Rt]:Rt},p=new It({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:Ph,fragmentShader:Uh}),h=p.clone();h.defines.HORIZONTAL_PASS=1;const _=new Mn;_.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new lt(_,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gs;let d=this.type;this.render=function(R,A,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const E=e.getRenderTarget(),T=e.getActiveCubeFace(),L=e.getActiveMipmapLevel(),O=e.state;O.setBlending(Dn),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const F=d!==nn&&this.type===nn,N=d===nn&&this.type!==nn;for(let V=0,k=R.length;V<k;V++){const K=R[V],G=K.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;o.copy(G.mapSize);const le=G.getFrameExtents();if(o.multiply(le),r.copy(G.mapSize),(o.x>f||o.y>f)&&(o.x>f&&(r.x=Math.floor(f/le.x),o.x=r.x*le.x,G.mapSize.x=r.x),o.y>f&&(r.y=Math.floor(f/le.y),o.y=r.y*le.y,G.mapSize.y=r.y)),G.map===null||F===!0||N===!0){const ye=this.type!==nn?{minFilter:Un,magFilter:Un}:{};G.map!==null&&G.map.dispose(),G.map=new On(o.x,o.y,ye),G.map.texture.name=K.name+".shadowMap",G.camera.updateProjectionMatrix()}e.setRenderTarget(G.map),e.clear();const ue=G.getViewportCount();for(let ye=0;ye<ue;ye++){const he=G.getViewport(ye);a.set(r.x*he.x,r.y*he.y,r.x*he.z,r.y*he.w),O.viewport(a),G.updateMatrices(K,ye),i=G.getFrustum(),M(A,P,G.camera,K,this.type)}G.isPointLightShadow!==!0&&this.type===nn&&v(G,P),G.needsUpdate=!1}d=this.type,m.needsUpdate=!1,e.setRenderTarget(E,T,L)};function v(R,A){const P=t.update(g);p.defines.VSM_SAMPLES!==R.blurSamples&&(p.defines.VSM_SAMPLES=R.blurSamples,h.defines.VSM_SAMPLES=R.blurSamples,p.needsUpdate=!0,h.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new On(o.x,o.y)),p.uniforms.shadow_pass.value=R.map.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,e.setRenderTarget(R.mapPass),e.clear(),e.renderBufferDirect(A,null,P,p,g,null),h.uniforms.shadow_pass.value=R.mapPass.texture,h.uniforms.resolution.value=R.mapSize,h.uniforms.radius.value=R.radius,e.setRenderTarget(R.map),e.clear(),e.renderBufferDirect(A,null,P,h,g,null)}function x(R,A,P,E){let T=null;const L=P.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(L!==void 0)T=L;else if(T=P.isPointLight===!0?l:s,e.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const O=T.uuid,F=A.uuid;let N=c[O];N===void 0&&(N={},c[O]=N);let V=N[F];V===void 0&&(V=T.clone(),N[F]=V,A.addEventListener("dispose",w)),T=V}if(T.visible=A.visible,T.wireframe=A.wireframe,E===nn?T.side=A.shadowSide!==null?A.shadowSide:A.side:T.side=A.shadowSide!==null?A.shadowSide:u[A.side],T.alphaMap=A.alphaMap,T.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,T.map=A.map,T.clipShadows=A.clipShadows,T.clippingPlanes=A.clippingPlanes,T.clipIntersection=A.clipIntersection,T.displacementMap=A.displacementMap,T.displacementScale=A.displacementScale,T.displacementBias=A.displacementBias,T.wireframeLinewidth=A.wireframeLinewidth,T.linewidth=A.linewidth,P.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const O=e.properties.get(T);O.light=P}return T}function M(R,A,P,E,T){if(R.visible===!1)return;if(R.layers.test(A.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&T===nn)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,R.matrixWorld);const F=t.update(R),N=R.material;if(Array.isArray(N)){const V=F.groups;for(let k=0,K=V.length;k<K;k++){const G=V[k],le=N[G.materialIndex];if(le&&le.visible){const ue=x(R,le,E,T);R.onBeforeShadow(e,R,A,P,F,ue,G),e.renderBufferDirect(P,null,F,ue,R,G),R.onAfterShadow(e,R,A,P,F,ue,G)}}}else if(N.visible){const V=x(R,N,E,T);R.onBeforeShadow(e,R,A,P,F,V,null),e.renderBufferDirect(P,null,F,V,R,null),R.onAfterShadow(e,R,A,P,F,V,null)}}const O=R.children;for(let F=0,N=O.length;F<N;F++)M(O[F],A,P,E,T)}function w(R){R.target.removeEventListener("dispose",w);for(const P in c){const E=c[P],T=R.target.uuid;T in E&&(E[T].dispose(),delete E[T])}}}const Ih={[Ir]:Dr,[Ur]:Cr,[Pr]:yr,[Fi]:Lr,[Dr]:Ir,[Cr]:Ur,[yr]:Pr,[Lr]:Fi};function Nh(e,t){function n(){let U=!1;const ee=new wt;let ie=null;const pe=new wt(0,0,0,0);return{setMask:function(Z){ie!==Z&&!U&&(e.colorMask(Z,Z,Z,Z),ie=Z)},setLocked:function(Z){U=Z},setClear:function(Z,j,ge,Ue,je){je===!0&&(Z*=Ue,j*=Ue,ge*=Ue),ee.set(Z,j,ge,Ue),pe.equals(ee)===!1&&(e.clearColor(Z,j,ge,Ue),pe.copy(ee))},reset:function(){U=!1,ie=null,pe.set(-1,0,0,0)}}}function i(){let U=!1,ee=!1,ie=null,pe=null,Z=null;return{setReversed:function(j){if(ee!==j){const ge=t.get("EXT_clip_control");j?ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.ZERO_TO_ONE_EXT):ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.NEGATIVE_ONE_TO_ONE_EXT),ee=j;const Ue=Z;Z=null,this.setClear(Ue)}},getReversed:function(){return ee},setTest:function(j){j?Y(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(j){ie!==j&&!U&&(e.depthMask(j),ie=j)},setFunc:function(j){if(ee&&(j=Ih[j]),pe!==j){switch(j){case Ir:e.depthFunc(e.NEVER);break;case Dr:e.depthFunc(e.ALWAYS);break;case Ur:e.depthFunc(e.LESS);break;case Fi:e.depthFunc(e.LEQUAL);break;case Pr:e.depthFunc(e.EQUAL);break;case Lr:e.depthFunc(e.GEQUAL);break;case Cr:e.depthFunc(e.GREATER);break;case yr:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}pe=j}},setLocked:function(j){U=j},setClear:function(j){Z!==j&&(ee&&(j=1-j),e.clearDepth(j),Z=j)},reset:function(){U=!1,ie=null,pe=null,Z=null,ee=!1}}}function o(){let U=!1,ee=null,ie=null,pe=null,Z=null,j=null,ge=null,Ue=null,je=null;return{setTest:function(Xe){U||(Xe?Y(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(Xe){ee!==Xe&&!U&&(e.stencilMask(Xe),ee=Xe)},setFunc:function(Xe,tn,Xt){(ie!==Xe||pe!==tn||Z!==Xt)&&(e.stencilFunc(Xe,tn,Xt),ie=Xe,pe=tn,Z=Xt)},setOp:function(Xe,tn,Xt){(j!==Xe||ge!==tn||Ue!==Xt)&&(e.stencilOp(Xe,tn,Xt),j=Xe,ge=tn,Ue=Xt)},setLocked:function(Xe){U=Xe},setClear:function(Xe){je!==Xe&&(e.clearStencil(Xe),je=Xe)},reset:function(){U=!1,ee=null,ie=null,pe=null,Z=null,j=null,ge=null,Ue=null,je=null}}}const r=new n,a=new i,s=new o,l=new WeakMap,c=new WeakMap;let f={},u={},p=new WeakMap,h=[],_=null,g=!1,m=null,d=null,v=null,x=null,M=null,w=null,R=null,A=new De(0,0,0),P=0,E=!1,T=null,L=null,O=null,F=null,N=null;const V=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,K=0;const G=e.getParameter(e.VERSION);G.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(G)[1]),k=K>=1):G.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),k=K>=2);let le=null,ue={};const ye=e.getParameter(e.SCISSOR_BOX),he=e.getParameter(e.VIEWPORT),We=new wt().fromArray(ye),Ke=new wt().fromArray(he);function He(U,ee,ie,pe){const Z=new Uint8Array(4),j=e.createTexture();e.bindTexture(U,j),e.texParameteri(U,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(U,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let ge=0;ge<ie;ge++)U===e.TEXTURE_3D||U===e.TEXTURE_2D_ARRAY?e.texImage3D(ee,0,e.RGBA,1,1,pe,0,e.RGBA,e.UNSIGNED_BYTE,Z):e.texImage2D(ee+ge,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Z);return j}const W={};W[e.TEXTURE_2D]=He(e.TEXTURE_2D,e.TEXTURE_2D,1),W[e.TEXTURE_CUBE_MAP]=He(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[e.TEXTURE_2D_ARRAY]=He(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),W[e.TEXTURE_3D]=He(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),s.setClear(0),Y(e.DEPTH_TEST),a.setFunc(Fi),Ce(!1),_e(ta),Y(e.CULL_FACE),Je(Dn);function Y(U){f[U]!==!0&&(e.enable(U),f[U]=!0)}function de(U){f[U]!==!1&&(e.disable(U),f[U]=!1)}function Pe(U,ee){return u[U]!==ee?(e.bindFramebuffer(U,ee),u[U]=ee,U===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=ee),U===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=ee),!0):!1}function Te(U,ee){let ie=h,pe=!1;if(U){ie=p.get(ee),ie===void 0&&(ie=[],p.set(ee,ie));const Z=U.textures;if(ie.length!==Z.length||ie[0]!==e.COLOR_ATTACHMENT0){for(let j=0,ge=Z.length;j<ge;j++)ie[j]=e.COLOR_ATTACHMENT0+j;ie.length=Z.length,pe=!0}}else ie[0]!==e.BACK&&(ie[0]=e.BACK,pe=!0);pe&&e.drawBuffers(ie)}function Ge(U){return _!==U?(e.useProgram(U),_=U,!0):!1}const _t={[ni]:e.FUNC_ADD,[Oc]:e.FUNC_SUBTRACT,[Nc]:e.FUNC_REVERSE_SUBTRACT};_t[Gl]=e.MIN,_t[Hl]=e.MAX;const C={[Zc]:e.ZERO,[$c]:e.ONE,[jc]:e.SRC_COLOR,[Yc]:e.SRC_ALPHA,[qc]:e.SRC_ALPHA_SATURATE,[Kc]:e.DST_COLOR,[Xc]:e.DST_ALPHA,[Wc]:e.ONE_MINUS_SRC_COLOR,[Vc]:e.ONE_MINUS_SRC_ALPHA,[zc]:e.ONE_MINUS_DST_COLOR,[Hc]:e.ONE_MINUS_DST_ALPHA,[Gc]:e.CONSTANT_COLOR,[kc]:e.ONE_MINUS_CONSTANT_COLOR,[Bc]:e.CONSTANT_ALPHA,[Fc]:e.ONE_MINUS_CONSTANT_ALPHA};function Je(U,ee,ie,pe,Z,j,ge,Ue,je,Xe){if(U===Dn){g===!0&&(de(e.BLEND),g=!1);return}if(g===!1&&(Y(e.BLEND),g=!0),U!==Ml){if(U!==m||Xe!==E){if((d!==ni||M!==ni)&&(e.blendEquation(e.FUNC_ADD),d=ni,M=ni),Xe)switch(U){case Di:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case vn:e.blendFunc(e.ONE,e.ONE);break;case ia:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case na:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Di:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case vn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case ia:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case na:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}v=null,x=null,w=null,R=null,A.set(0,0,0),P=0,m=U,E=Xe}return}Z=Z||ee,j=j||ie,ge=ge||pe,(ee!==d||Z!==M)&&(e.blendEquationSeparate(_t[ee],_t[Z]),d=ee,M=Z),(ie!==v||pe!==x||j!==w||ge!==R)&&(e.blendFuncSeparate(C[ie],C[pe],C[j],C[ge]),v=ie,x=pe,w=j,R=ge),(Ue.equals(A)===!1||je!==P)&&(e.blendColor(Ue.r,Ue.g,Ue.b,je),A.copy(Ue),P=je),m=U,E=!1}function Ie(U,ee){U.side===Rt?de(e.CULL_FACE):Y(e.CULL_FACE);let ie=U.side===Ut;ee&&(ie=!ie),Ce(ie),U.blending===Di&&U.transparent===!1?Je(Dn):Je(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const pe=U.stencilWrite;s.setTest(pe),pe&&(s.setMask(U.stencilWriteMask),s.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),s.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ve(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Y(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(U){T!==U&&(U?e.frontFace(e.CW):e.frontFace(e.CCW),T=U)}function _e(U){U!==_l?(Y(e.CULL_FACE),U!==L&&(U===ta?e.cullFace(e.BACK):U===vl?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):de(e.CULL_FACE),L=U}function et(U){U!==O&&(k&&e.lineWidth(U),O=U)}function ve(U,ee,ie){U?(Y(e.POLYGON_OFFSET_FILL),(F!==ee||N!==ie)&&(e.polygonOffset(ee,ie),F=ee,N=ie)):de(e.POLYGON_OFFSET_FILL)}function Oe(U){U?Y(e.SCISSOR_TEST):de(e.SCISSOR_TEST)}function ht(U){U===void 0&&(U=e.TEXTURE0+V-1),le!==U&&(e.activeTexture(U),le=U)}function ct(U,ee,ie){ie===void 0&&(le===null?ie=e.TEXTURE0+V-1:ie=le);let pe=ue[ie];pe===void 0&&(pe={type:void 0,texture:void 0},ue[ie]=pe),(pe.type!==U||pe.texture!==ee)&&(le!==ie&&(e.activeTexture(ie),le=ie),e.bindTexture(U,ee||W[U]),pe.type=U,pe.texture=ee)}function y(){const U=ue[le];U!==void 0&&U.type!==void 0&&(e.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function S(){try{e.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function B(){try{e.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function q(){try{e.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{e.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function X(){try{e.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ee(){try{e.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function te(){try{e.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Me(){try{e.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xe(){try{e.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{e.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ce(U){We.equals(U)===!1&&(e.scissor(U.x,U.y,U.z,U.w),We.copy(U))}function Ae(U){Ke.equals(U)===!1&&(e.viewport(U.x,U.y,U.z,U.w),Ke.copy(U))}function Se(U,ee){let ie=c.get(ee);ie===void 0&&(ie=new WeakMap,c.set(ee,ie));let pe=ie.get(U);pe===void 0&&(pe=e.getUniformBlockIndex(ee,U.name),ie.set(U,pe))}function ae(U,ee){const pe=c.get(ee).get(U);l.get(ee)!==pe&&(e.uniformBlockBinding(ee,pe,U.__bindingPointIndex),l.set(ee,pe))}function Ne(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),f={},le=null,ue={},u={},p=new WeakMap,h=[],_=null,g=!1,m=null,d=null,v=null,x=null,M=null,w=null,R=null,A=new De(0,0,0),P=0,E=!1,T=null,L=null,O=null,F=null,N=null,We.set(0,0,e.canvas.width,e.canvas.height),Ke.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),s.reset()}return{buffers:{color:r,depth:a,stencil:s},enable:Y,disable:de,bindFramebuffer:Pe,drawBuffers:Te,useProgram:Ge,setBlending:Je,setMaterial:Ie,setFlipSided:Ce,setCullFace:_e,setLineWidth:et,setPolygonOffset:ve,setScissorTest:Oe,activeTexture:ht,bindTexture:ct,unbindTexture:y,compressedTexImage2D:S,compressedTexImage3D:B,texImage2D:xe,texImage3D:J,updateUBOMapping:Se,uniformBlockBinding:ae,texStorage2D:te,texStorage3D:Me,texSubImage2D:q,texSubImage3D:$,compressedTexSubImage2D:X,compressedTexSubImage3D:Ee,scissor:ce,viewport:Ae,reset:Ne}}function Oh(e,t,n,i,o,r,a){const s=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,f=new WeakMap;let u;const p=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(y,S){return h?new OffscreenCanvas(y,S):Ol("canvas")}function g(y,S,B){let q=1;const $=ct(y);if(($.width>B||$.height>B)&&(q=B/Math.max($.width,$.height)),q<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){const X=Math.floor(q*$.width),Ee=Math.floor(q*$.height);u===void 0&&(u=_(X,Ee));const te=S?_(X,Ee):u;return te.width=X,te.height=Ee,te.getContext("2d").drawImage(y,0,0,X,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+X+"x"+Ee+")."),te}else return"data"in y&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),y;return y}function m(y){return y.generateMipmaps}function d(y){e.generateMipmap(y)}function v(y){return y.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?e.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function x(y,S,B,q,$=!1){if(y!==null){if(e[y]!==void 0)return e[y];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let X=S;if(S===e.RED&&(B===e.FLOAT&&(X=e.R32F),B===e.HALF_FLOAT&&(X=e.R16F),B===e.UNSIGNED_BYTE&&(X=e.R8)),S===e.RED_INTEGER&&(B===e.UNSIGNED_BYTE&&(X=e.R8UI),B===e.UNSIGNED_SHORT&&(X=e.R16UI),B===e.UNSIGNED_INT&&(X=e.R32UI),B===e.BYTE&&(X=e.R8I),B===e.SHORT&&(X=e.R16I),B===e.INT&&(X=e.R32I)),S===e.RG&&(B===e.FLOAT&&(X=e.RG32F),B===e.HALF_FLOAT&&(X=e.RG16F),B===e.UNSIGNED_BYTE&&(X=e.RG8)),S===e.RG_INTEGER&&(B===e.UNSIGNED_BYTE&&(X=e.RG8UI),B===e.UNSIGNED_SHORT&&(X=e.RG16UI),B===e.UNSIGNED_INT&&(X=e.RG32UI),B===e.BYTE&&(X=e.RG8I),B===e.SHORT&&(X=e.RG16I),B===e.INT&&(X=e.RG32I)),S===e.RGB_INTEGER&&(B===e.UNSIGNED_BYTE&&(X=e.RGB8UI),B===e.UNSIGNED_SHORT&&(X=e.RGB16UI),B===e.UNSIGNED_INT&&(X=e.RGB32UI),B===e.BYTE&&(X=e.RGB8I),B===e.SHORT&&(X=e.RGB16I),B===e.INT&&(X=e.RGB32I)),S===e.RGBA_INTEGER&&(B===e.UNSIGNED_BYTE&&(X=e.RGBA8UI),B===e.UNSIGNED_SHORT&&(X=e.RGBA16UI),B===e.UNSIGNED_INT&&(X=e.RGBA32UI),B===e.BYTE&&(X=e.RGBA8I),B===e.SHORT&&(X=e.RGBA16I),B===e.INT&&(X=e.RGBA32I)),S===e.RGB&&(B===e.UNSIGNED_INT_5_9_9_9_REV&&(X=e.RGB9_E5),B===e.UNSIGNED_INT_10F_11F_11F_REV&&(X=e.R11F_G11F_B10F)),S===e.RGBA){const Ee=$?ys:st.getTransfer(q);B===e.FLOAT&&(X=e.RGBA32F),B===e.HALF_FLOAT&&(X=e.RGBA16F),B===e.UNSIGNED_BYTE&&(X=Ee===Qe?e.SRGB8_ALPHA8:e.RGBA8),B===e.UNSIGNED_SHORT_4_4_4_4&&(X=e.RGBA4),B===e.UNSIGNED_SHORT_5_5_5_1&&(X=e.RGB5_A1)}return(X===e.R16F||X===e.R32F||X===e.RG16F||X===e.RG32F||X===e.RGBA16F||X===e.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function M(y,S){let B;return y?S===null||S===gi||S===mi?B=e.DEPTH24_STENCIL8:S===yn?B=e.DEPTH32F_STENCIL8:S===Bi&&(B=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===gi||S===mi?B=e.DEPTH_COMPONENT24:S===yn?B=e.DEPTH_COMPONENT32F:S===Bi&&(B=e.DEPTH_COMPONENT16),B}function w(y,S){return m(y)===!0||y.isFramebufferTexture&&y.minFilter!==Un&&y.minFilter!==jt?Math.log2(Math.max(S.width,S.height))+1:y.mipmaps!==void 0&&y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?S.mipmaps.length:1}function R(y){const S=y.target;S.removeEventListener("dispose",R),P(S),S.isVideoTexture&&f.delete(S)}function A(y){const S=y.target;S.removeEventListener("dispose",A),T(S)}function P(y){const S=i.get(y);if(S.__webglInit===void 0)return;const B=y.source,q=p.get(B);if(q){const $=q[S.__cacheKey];$.usedTimes--,$.usedTimes===0&&E(y),Object.keys(q).length===0&&p.delete(B)}i.remove(y)}function E(y){const S=i.get(y);e.deleteTexture(S.__webglTexture);const B=y.source,q=p.get(B);delete q[S.__cacheKey],a.memory.textures--}function T(y){const S=i.get(y);if(y.depthTexture&&(y.depthTexture.dispose(),i.remove(y.depthTexture)),y.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(S.__webglFramebuffer[q]))for(let $=0;$<S.__webglFramebuffer[q].length;$++)e.deleteFramebuffer(S.__webglFramebuffer[q][$]);else e.deleteFramebuffer(S.__webglFramebuffer[q]);S.__webglDepthbuffer&&e.deleteRenderbuffer(S.__webglDepthbuffer[q])}else{if(Array.isArray(S.__webglFramebuffer))for(let q=0;q<S.__webglFramebuffer.length;q++)e.deleteFramebuffer(S.__webglFramebuffer[q]);else e.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&e.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&e.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let q=0;q<S.__webglColorRenderbuffer.length;q++)S.__webglColorRenderbuffer[q]&&e.deleteRenderbuffer(S.__webglColorRenderbuffer[q]);S.__webglDepthRenderbuffer&&e.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const B=y.textures;for(let q=0,$=B.length;q<$;q++){const X=i.get(B[q]);X.__webglTexture&&(e.deleteTexture(X.__webglTexture),a.memory.textures--),i.remove(B[q])}i.remove(y)}let L=0;function O(){L=0}function F(){const y=L;return y>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+y+" texture units while this GPU supports only "+o.maxTextures),L+=1,y}function N(y){const S=[];return S.push(y.wrapS),S.push(y.wrapT),S.push(y.wrapR||0),S.push(y.magFilter),S.push(y.minFilter),S.push(y.anisotropy),S.push(y.internalFormat),S.push(y.format),S.push(y.type),S.push(y.generateMipmaps),S.push(y.premultiplyAlpha),S.push(y.flipY),S.push(y.unpackAlignment),S.push(y.colorSpace),S.join()}function V(y,S){const B=i.get(y);if(y.isVideoTexture&&Oe(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&B.__version!==y.version){const q=y.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(B,y,S);return}}else y.isExternalTexture&&(B.__webglTexture=y.sourceTexture?y.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,B.__webglTexture,e.TEXTURE0+S)}function k(y,S){const B=i.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&B.__version!==y.version){W(B,y,S);return}n.bindTexture(e.TEXTURE_2D_ARRAY,B.__webglTexture,e.TEXTURE0+S)}function K(y,S){const B=i.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&B.__version!==y.version){W(B,y,S);return}n.bindTexture(e.TEXTURE_3D,B.__webglTexture,e.TEXTURE0+S)}function G(y,S){const B=i.get(y);if(y.version>0&&B.__version!==y.version){Y(B,y,S);return}n.bindTexture(e.TEXTURE_CUBE_MAP,B.__webglTexture,e.TEXTURE0+S)}const le={[_n]:e.REPEAT,[ps]:e.CLAMP_TO_EDGE,[Jr]:e.MIRRORED_REPEAT},ue={[Un]:e.NEAREST,[hs]:e.NEAREST_MIPMAP_NEAREST,[ai]:e.NEAREST_MIPMAP_LINEAR,[jt]:e.LINEAR,[Ui]:e.LINEAR_MIPMAP_NEAREST,[hn]:e.LINEAR_MIPMAP_LINEAR},ye={[rl]:e.NEVER,[il]:e.ALWAYS,[nl]:e.LESS,[ms]:e.LEQUAL,[tl]:e.EQUAL,[el]:e.GEQUAL,[Jc]:e.GREATER,[Qc]:e.NOTEQUAL};function he(y,S){if(S.type===yn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===jt||S.magFilter===Ui||S.magFilter===ai||S.magFilter===hn||S.minFilter===jt||S.minFilter===Ui||S.minFilter===ai||S.minFilter===hn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(y,e.TEXTURE_WRAP_S,le[S.wrapS]),e.texParameteri(y,e.TEXTURE_WRAP_T,le[S.wrapT]),(y===e.TEXTURE_3D||y===e.TEXTURE_2D_ARRAY)&&e.texParameteri(y,e.TEXTURE_WRAP_R,le[S.wrapR]),e.texParameteri(y,e.TEXTURE_MAG_FILTER,ue[S.magFilter]),e.texParameteri(y,e.TEXTURE_MIN_FILTER,ue[S.minFilter]),S.compareFunction&&(e.texParameteri(y,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(y,e.TEXTURE_COMPARE_FUNC,ye[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Un||S.minFilter!==ai&&S.minFilter!==hn||S.type===yn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");e.texParameterf(y,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,o.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function We(y,S){let B=!1;y.__webglInit===void 0&&(y.__webglInit=!0,S.addEventListener("dispose",R));const q=S.source;let $=p.get(q);$===void 0&&($={},p.set(q,$));const X=N(S);if(X!==y.__cacheKey){$[X]===void 0&&($[X]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,B=!0),$[X].usedTimes++;const Ee=$[y.__cacheKey];Ee!==void 0&&($[y.__cacheKey].usedTimes--,Ee.usedTimes===0&&E(S)),y.__cacheKey=X,y.__webglTexture=$[X].texture}return B}function Ke(y,S,B){return Math.floor(Math.floor(y/B)/S)}function He(y,S,B,q){const X=y.updateRanges;if(X.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,S.width,S.height,B,q,S.data);else{X.sort((J,ce)=>J.start-ce.start);let Ee=0;for(let J=1;J<X.length;J++){const ce=X[Ee],Ae=X[J],Se=ce.start+ce.count,ae=Ke(Ae.start,S.width,4),Ne=Ke(ce.start,S.width,4);Ae.start<=Se+1&&ae===Ne&&Ke(Ae.start+Ae.count-1,S.width,4)===ae?ce.count=Math.max(ce.count,Ae.start+Ae.count-ce.start):(++Ee,X[Ee]=Ae)}X.length=Ee+1;const te=e.getParameter(e.UNPACK_ROW_LENGTH),Me=e.getParameter(e.UNPACK_SKIP_PIXELS),xe=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,S.width);for(let J=0,ce=X.length;J<ce;J++){const Ae=X[J],Se=Math.floor(Ae.start/4),ae=Math.ceil(Ae.count/4),Ne=Se%S.width,U=Math.floor(Se/S.width),ee=ae,ie=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ne),e.pixelStorei(e.UNPACK_SKIP_ROWS,U),n.texSubImage2D(e.TEXTURE_2D,0,Ne,U,ee,ie,B,q,S.data)}y.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,te),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Me),e.pixelStorei(e.UNPACK_SKIP_ROWS,xe)}}function W(y,S,B){let q=e.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(q=e.TEXTURE_2D_ARRAY),S.isData3DTexture&&(q=e.TEXTURE_3D);const $=We(y,S),X=S.source;n.bindTexture(q,y.__webglTexture,e.TEXTURE0+B);const Ee=i.get(X);if(X.version!==Ee.__version||$===!0){n.activeTexture(e.TEXTURE0+B);const te=st.getPrimaries(st.workingColorSpace),Me=S.colorSpace===pn?null:st.getPrimaries(S.colorSpace),xe=S.colorSpace===pn||te===Me?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let J=g(S.image,!1,o.maxTextureSize);J=ht(S,J);const ce=r.convert(S.format,S.colorSpace),Ae=r.convert(S.type);let Se=x(S.internalFormat,ce,Ae,S.colorSpace,S.isVideoTexture);he(q,S);let ae;const Ne=S.mipmaps,U=S.isVideoTexture!==!0,ee=Ee.__version===void 0||$===!0,ie=X.dataReady,pe=w(S,J);if(S.isDepthTexture)Se=M(S.format===Oi,S.type),ee&&(U?n.texStorage2D(e.TEXTURE_2D,1,Se,J.width,J.height):n.texImage2D(e.TEXTURE_2D,0,Se,J.width,J.height,0,ce,Ae,null));else if(S.isDataTexture)if(Ne.length>0){U&&ee&&n.texStorage2D(e.TEXTURE_2D,pe,Se,Ne[0].width,Ne[0].height);for(let Z=0,j=Ne.length;Z<j;Z++)ae=Ne[Z],U?ie&&n.texSubImage2D(e.TEXTURE_2D,Z,0,0,ae.width,ae.height,ce,Ae,ae.data):n.texImage2D(e.TEXTURE_2D,Z,Se,ae.width,ae.height,0,ce,Ae,ae.data);S.generateMipmaps=!1}else U?(ee&&n.texStorage2D(e.TEXTURE_2D,pe,Se,J.width,J.height),ie&&He(S,J,ce,Ae)):n.texImage2D(e.TEXTURE_2D,0,Se,J.width,J.height,0,ce,Ae,J.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){U&&ee&&n.texStorage3D(e.TEXTURE_2D_ARRAY,pe,Se,Ne[0].width,Ne[0].height,J.depth);for(let Z=0,j=Ne.length;Z<j;Z++)if(ae=Ne[Z],S.format!==on)if(ce!==null)if(U){if(ie)if(S.layerUpdates.size>0){const ge=oa(ae.width,ae.height,S.format,S.type);for(const Ue of S.layerUpdates){const je=ae.data.subarray(Ue*ge/ae.data.BYTES_PER_ELEMENT,(Ue+1)*ge/ae.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,Ue,ae.width,ae.height,1,ce,je)}S.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,0,ae.width,ae.height,J.depth,ce,ae.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Z,Se,ae.width,ae.height,J.depth,0,ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?ie&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,0,ae.width,ae.height,J.depth,ce,Ae,ae.data):n.texImage3D(e.TEXTURE_2D_ARRAY,Z,Se,ae.width,ae.height,J.depth,0,ce,Ae,ae.data)}else{U&&ee&&n.texStorage2D(e.TEXTURE_2D,pe,Se,Ne[0].width,Ne[0].height);for(let Z=0,j=Ne.length;Z<j;Z++)ae=Ne[Z],S.format!==on?ce!==null?U?ie&&n.compressedTexSubImage2D(e.TEXTURE_2D,Z,0,0,ae.width,ae.height,ce,ae.data):n.compressedTexImage2D(e.TEXTURE_2D,Z,Se,ae.width,ae.height,0,ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?ie&&n.texSubImage2D(e.TEXTURE_2D,Z,0,0,ae.width,ae.height,ce,Ae,ae.data):n.texImage2D(e.TEXTURE_2D,Z,Se,ae.width,ae.height,0,ce,Ae,ae.data)}else if(S.isDataArrayTexture)if(U){if(ee&&n.texStorage3D(e.TEXTURE_2D_ARRAY,pe,Se,J.width,J.height,J.depth),ie)if(S.layerUpdates.size>0){const Z=oa(J.width,J.height,S.format,S.type);for(const j of S.layerUpdates){const ge=J.data.subarray(j*Z/J.data.BYTES_PER_ELEMENT,(j+1)*Z/J.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,j,J.width,J.height,1,ce,Ae,ge)}S.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ce,Ae,J.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,Se,J.width,J.height,J.depth,0,ce,Ae,J.data);else if(S.isData3DTexture)U?(ee&&n.texStorage3D(e.TEXTURE_3D,pe,Se,J.width,J.height,J.depth),ie&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ce,Ae,J.data)):n.texImage3D(e.TEXTURE_3D,0,Se,J.width,J.height,J.depth,0,ce,Ae,J.data);else if(S.isFramebufferTexture){if(ee)if(U)n.texStorage2D(e.TEXTURE_2D,pe,Se,J.width,J.height);else{let Z=J.width,j=J.height;for(let ge=0;ge<pe;ge++)n.texImage2D(e.TEXTURE_2D,ge,Se,Z,j,0,ce,Ae,null),Z>>=1,j>>=1}}else if(Ne.length>0){if(U&&ee){const Z=ct(Ne[0]);n.texStorage2D(e.TEXTURE_2D,pe,Se,Z.width,Z.height)}for(let Z=0,j=Ne.length;Z<j;Z++)ae=Ne[Z],U?ie&&n.texSubImage2D(e.TEXTURE_2D,Z,0,0,ce,Ae,ae):n.texImage2D(e.TEXTURE_2D,Z,Se,ce,Ae,ae);S.generateMipmaps=!1}else if(U){if(ee){const Z=ct(J);n.texStorage2D(e.TEXTURE_2D,pe,Se,Z.width,Z.height)}ie&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,ce,Ae,J)}else n.texImage2D(e.TEXTURE_2D,0,Se,ce,Ae,J);m(S)&&d(q),Ee.__version=X.version,S.onUpdate&&S.onUpdate(S)}y.__version=S.version}function Y(y,S,B){if(S.image.length!==6)return;const q=We(y,S),$=S.source;n.bindTexture(e.TEXTURE_CUBE_MAP,y.__webglTexture,e.TEXTURE0+B);const X=i.get($);if($.version!==X.__version||q===!0){n.activeTexture(e.TEXTURE0+B);const Ee=st.getPrimaries(st.workingColorSpace),te=S.colorSpace===pn?null:st.getPrimaries(S.colorSpace),Me=S.colorSpace===pn||Ee===te?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);const xe=S.isCompressedTexture||S.image[0].isCompressedTexture,J=S.image[0]&&S.image[0].isDataTexture,ce=[];for(let j=0;j<6;j++)!xe&&!J?ce[j]=g(S.image[j],!0,o.maxCubemapSize):ce[j]=J?S.image[j].image:S.image[j],ce[j]=ht(S,ce[j]);const Ae=ce[0],Se=r.convert(S.format,S.colorSpace),ae=r.convert(S.type),Ne=x(S.internalFormat,Se,ae,S.colorSpace),U=S.isVideoTexture!==!0,ee=X.__version===void 0||q===!0,ie=$.dataReady;let pe=w(S,Ae);he(e.TEXTURE_CUBE_MAP,S);let Z;if(xe){U&&ee&&n.texStorage2D(e.TEXTURE_CUBE_MAP,pe,Ne,Ae.width,Ae.height);for(let j=0;j<6;j++){Z=ce[j].mipmaps;for(let ge=0;ge<Z.length;ge++){const Ue=Z[ge];S.format!==on?Se!==null?U?ie&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+j,ge,0,0,Ue.width,Ue.height,Se,Ue.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+j,ge,Ne,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?ie&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+j,ge,0,0,Ue.width,Ue.height,Se,ae,Ue.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+j,ge,Ne,Ue.width,Ue.height,0,Se,ae,Ue.data)}}}else{if(Z=S.mipmaps,U&&ee){Z.length>0&&pe++;const j=ct(ce[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,pe,Ne,j.width,j.height)}for(let j=0;j<6;j++)if(J){U?ie&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ce[j].width,ce[j].height,Se,ae,ce[j].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ne,ce[j].width,ce[j].height,0,Se,ae,ce[j].data);for(let ge=0;ge<Z.length;ge++){const je=Z[ge].image[j].image;U?ie&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+j,ge+1,0,0,je.width,je.height,Se,ae,je.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+j,ge+1,Ne,je.width,je.height,0,Se,ae,je.data)}}else{U?ie&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Se,ae,ce[j]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ne,Se,ae,ce[j]);for(let ge=0;ge<Z.length;ge++){const Ue=Z[ge];U?ie&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+j,ge+1,0,0,Se,ae,Ue.image[j]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+j,ge+1,Ne,Se,ae,Ue.image[j])}}}m(S)&&d(e.TEXTURE_CUBE_MAP),X.__version=$.version,S.onUpdate&&S.onUpdate(S)}y.__version=S.version}function de(y,S,B,q,$,X){const Ee=r.convert(B.format,B.colorSpace),te=r.convert(B.type),Me=x(B.internalFormat,Ee,te,B.colorSpace),xe=i.get(S),J=i.get(B);if(J.__renderTarget=S,!xe.__hasExternalTextures){const ce=Math.max(1,S.width>>X),Ae=Math.max(1,S.height>>X);$===e.TEXTURE_3D||$===e.TEXTURE_2D_ARRAY?n.texImage3D($,X,Me,ce,Ae,S.depth,0,Ee,te,null):n.texImage2D($,X,Me,ce,Ae,0,Ee,te,null)}n.bindFramebuffer(e.FRAMEBUFFER,y),ve(S)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,q,$,J.__webglTexture,0,et(S)):($===e.TEXTURE_2D||$>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,q,$,J.__webglTexture,X),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Pe(y,S,B){if(e.bindRenderbuffer(e.RENDERBUFFER,y),S.depthBuffer){const q=S.depthTexture,$=q&&q.isDepthTexture?q.type:null,X=M(S.stencilBuffer,$),Ee=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,te=et(S);ve(S)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,te,X,S.width,S.height):B?e.renderbufferStorageMultisample(e.RENDERBUFFER,te,X,S.width,S.height):e.renderbufferStorage(e.RENDERBUFFER,X,S.width,S.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Ee,e.RENDERBUFFER,y)}else{const q=S.textures;for(let $=0;$<q.length;$++){const X=q[$],Ee=r.convert(X.format,X.colorSpace),te=r.convert(X.type),Me=x(X.internalFormat,Ee,te,X.colorSpace),xe=et(S);B&&ve(S)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe,Me,S.width,S.height):ve(S)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe,Me,S.width,S.height):e.renderbufferStorage(e.RENDERBUFFER,Me,S.width,S.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Te(y,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,y),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=i.get(S.depthTexture);q.__renderTarget=S,(!q.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),V(S.depthTexture,0);const $=q.__webglTexture,X=et(S);if(S.depthTexture.format===Zr)ve(S)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,$,0,X):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,$,0);else if(S.depthTexture.format===Oi)ve(S)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,$,0,X):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Ge(y){const S=i.get(y),B=y.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==y.depthTexture){const q=y.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),q){const $=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,q.removeEventListener("dispose",$)};q.addEventListener("dispose",$),S.__depthDisposeCallback=$}S.__boundDepthTexture=q}if(y.depthTexture&&!S.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");const q=y.texture.mipmaps;q&&q.length>0?Te(S.__webglFramebuffer[0],y):Te(S.__webglFramebuffer,y)}else if(B){S.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(n.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer[q]),S.__webglDepthbuffer[q]===void 0)S.__webglDepthbuffer[q]=e.createRenderbuffer(),Pe(S.__webglDepthbuffer[q],y,!1);else{const $=y.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,X=S.__webglDepthbuffer[q];e.bindRenderbuffer(e.RENDERBUFFER,X),e.framebufferRenderbuffer(e.FRAMEBUFFER,$,e.RENDERBUFFER,X)}}else{const q=y.texture.mipmaps;if(q&&q.length>0?n.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=e.createRenderbuffer(),Pe(S.__webglDepthbuffer,y,!1);else{const $=y.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,X=S.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,X),e.framebufferRenderbuffer(e.FRAMEBUFFER,$,e.RENDERBUFFER,X)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function _t(y,S,B){const q=i.get(y);S!==void 0&&de(q.__webglFramebuffer,y,y.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),B!==void 0&&Ge(y)}function C(y){const S=y.texture,B=i.get(y),q=i.get(S);y.addEventListener("dispose",A);const $=y.textures,X=y.isWebGLCubeRenderTarget===!0,Ee=$.length>1;if(Ee||(q.__webglTexture===void 0&&(q.__webglTexture=e.createTexture()),q.__version=S.version,a.memory.textures++),X){B.__webglFramebuffer=[];for(let te=0;te<6;te++)if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer[te]=[];for(let Me=0;Me<S.mipmaps.length;Me++)B.__webglFramebuffer[te][Me]=e.createFramebuffer()}else B.__webglFramebuffer[te]=e.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer=[];for(let te=0;te<S.mipmaps.length;te++)B.__webglFramebuffer[te]=e.createFramebuffer()}else B.__webglFramebuffer=e.createFramebuffer();if(Ee)for(let te=0,Me=$.length;te<Me;te++){const xe=i.get($[te]);xe.__webglTexture===void 0&&(xe.__webglTexture=e.createTexture(),a.memory.textures++)}if(y.samples>0&&ve(y)===!1){B.__webglMultisampledFramebuffer=e.createFramebuffer(),B.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let te=0;te<$.length;te++){const Me=$[te];B.__webglColorRenderbuffer[te]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,B.__webglColorRenderbuffer[te]);const xe=r.convert(Me.format,Me.colorSpace),J=r.convert(Me.type),ce=x(Me.internalFormat,xe,J,Me.colorSpace,y.isXRRenderTarget===!0),Ae=et(y);e.renderbufferStorageMultisample(e.RENDERBUFFER,Ae,ce,y.width,y.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+te,e.RENDERBUFFER,B.__webglColorRenderbuffer[te])}e.bindRenderbuffer(e.RENDERBUFFER,null),y.depthBuffer&&(B.__webglDepthRenderbuffer=e.createRenderbuffer(),Pe(B.__webglDepthRenderbuffer,y,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(X){n.bindTexture(e.TEXTURE_CUBE_MAP,q.__webglTexture),he(e.TEXTURE_CUBE_MAP,S);for(let te=0;te<6;te++)if(S.mipmaps&&S.mipmaps.length>0)for(let Me=0;Me<S.mipmaps.length;Me++)de(B.__webglFramebuffer[te][Me],y,S,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+te,Me);else de(B.__webglFramebuffer[te],y,S,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);m(S)&&d(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Ee){for(let te=0,Me=$.length;te<Me;te++){const xe=$[te],J=i.get(xe);let ce=e.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(ce=y.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(ce,J.__webglTexture),he(ce,xe),de(B.__webglFramebuffer,y,xe,e.COLOR_ATTACHMENT0+te,ce,0),m(xe)&&d(ce)}n.unbindTexture()}else{let te=e.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(te=y.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(te,q.__webglTexture),he(te,S),S.mipmaps&&S.mipmaps.length>0)for(let Me=0;Me<S.mipmaps.length;Me++)de(B.__webglFramebuffer[Me],y,S,e.COLOR_ATTACHMENT0,te,Me);else de(B.__webglFramebuffer,y,S,e.COLOR_ATTACHMENT0,te,0);m(S)&&d(te),n.unbindTexture()}y.depthBuffer&&Ge(y)}function Je(y){const S=y.textures;for(let B=0,q=S.length;B<q;B++){const $=S[B];if(m($)){const X=v(y),Ee=i.get($).__webglTexture;n.bindTexture(X,Ee),d(X),n.unbindTexture()}}}const Ie=[],Ce=[];function _e(y){if(y.samples>0){if(ve(y)===!1){const S=y.textures,B=y.width,q=y.height;let $=e.COLOR_BUFFER_BIT;const X=y.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ee=i.get(y),te=S.length>1;if(te)for(let xe=0;xe<S.length;xe++)n.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+xe,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+xe,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);const Me=y.texture.mipmaps;Me&&Me.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let xe=0;xe<S.length;xe++){if(y.resolveDepthBuffer&&(y.depthBuffer&&($|=e.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&($|=e.STENCIL_BUFFER_BIT)),te){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Ee.__webglColorRenderbuffer[xe]);const J=i.get(S[xe]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,J,0)}e.blitFramebuffer(0,0,B,q,0,0,B,q,$,e.NEAREST),l===!0&&(Ie.length=0,Ce.length=0,Ie.push(e.COLOR_ATTACHMENT0+xe),y.depthBuffer&&y.resolveDepthBuffer===!1&&(Ie.push(X),Ce.push(X),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Ce)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ie))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),te)for(let xe=0;xe<S.length;xe++){n.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+xe,e.RENDERBUFFER,Ee.__webglColorRenderbuffer[xe]);const J=i.get(S[xe]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+xe,e.TEXTURE_2D,J,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.resolveDepthBuffer===!1&&l){const S=y.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[S])}}}function et(y){return Math.min(o.maxSamples,y.samples)}function ve(y){const S=i.get(y);return y.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Oe(y){const S=a.render.frame;f.get(y)!==S&&(f.set(y,S),y.update())}function ht(y,S){const B=y.colorSpace,q=y.format,$=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||B!==Dt&&B!==pn&&(st.getTransfer(B)===Qe?(q!==on||$!==Fn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),S}function ct(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(c.width=y.naturalWidth||y.width,c.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(c.width=y.displayWidth,c.height=y.displayHeight):(c.width=y.width,c.height=y.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=O,this.setTexture2D=V,this.setTexture2DArray=k,this.setTexture3D=K,this.setTextureCube=G,this.rebindTextures=_t,this.setupRenderTarget=C,this.updateRenderTargetMipmap=Je,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=Ge,this.setupFrameBufferTexture=de,this.useMultisampledRTT=ve}function Fh(e,t){function n(i,o=pn){let r;const a=st.getTransfer(o);if(i===Fn)return e.UNSIGNED_BYTE;if(i===_s)return e.UNSIGNED_SHORT_4_4_4_4;if(i===vs)return e.UNSIGNED_SHORT_5_5_5_1;if(i===ll)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===fl)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===ul)return e.BYTE;if(i===dl)return e.SHORT;if(i===Bi)return e.UNSIGNED_SHORT;if(i===xs)return e.INT;if(i===gi)return e.UNSIGNED_INT;if(i===yn)return e.FLOAT;if(i===Wi)return e.HALF_FLOAT;if(i===pl)return e.ALPHA;if(i===hl)return e.RGB;if(i===on)return e.RGBA;if(i===Zr)return e.DEPTH_COMPONENT;if(i===Oi)return e.DEPTH_STENCIL;if(i===ml)return e.RED;if(i===Ss)return e.RED_INTEGER;if(i===gl)return e.RG;if(i===Es)return e.RG_INTEGER;if(i===Ts)return e.RGBA_INTEGER;if(i===tr||i===nr||i===ir||i===rr)if(a===Qe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===tr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===tr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===nr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ir)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===rr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ao||i===yo||i===Co||i===Lo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ao)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Co)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Lo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Po||i===Uo||i===Do)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Po||i===Uo)return a===Qe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Do)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Io||i===No||i===Oo||i===Fo||i===Bo||i===ko||i===Go||i===Ho||i===zo||i===Vo||i===Wo||i===Xo||i===Ko||i===qo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Io)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===No)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Oo)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fo)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Bo)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ko)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Go)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ho)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===zo)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Vo)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Wo)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Xo)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ko)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===qo)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Yo||i===jo||i===$o)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Yo)return a===Qe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===jo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===$o)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Zo||i===Qo||i===Jo||i===ea)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Zo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Qo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Jo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ea)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===mi?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}const Bh=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kh=`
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

}`;class Gh{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){const i=new Ms(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const n=t.cameras[0].viewport,i=new It({vertexShader:Bh,fragmentShader:kh,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new lt(new Qt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Hh extends Uc{constructor(t,n){super();const i=this;let o=null,r=1,a=null,s="local-floor",l=1,c=null,f=null,u=null,p=null,h=null,_=null;const g=typeof XRWebGLBinding<"u",m=new Gh,d={},v=n.getContextAttributes();let x=null,M=null;const w=[],R=[],A=new ut;let P=null;const E=new gn;E.viewport=new wt;const T=new gn;T.viewport=new wt;const L=[E,T],O=new Dc;let F=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let Y=w[W];return Y===void 0&&(Y=new er,w[W]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(W){let Y=w[W];return Y===void 0&&(Y=new er,w[W]=Y),Y.getGripSpace()},this.getHand=function(W){let Y=w[W];return Y===void 0&&(Y=new er,w[W]=Y),Y.getHandSpace()};function V(W){const Y=R.indexOf(W.inputSource);if(Y===-1)return;const de=w[Y];de!==void 0&&(de.update(W.inputSource,W.frame,c||a),de.dispatchEvent({type:W.type,data:W.inputSource}))}function k(){o.removeEventListener("select",V),o.removeEventListener("selectstart",V),o.removeEventListener("selectend",V),o.removeEventListener("squeeze",V),o.removeEventListener("squeezestart",V),o.removeEventListener("squeezeend",V),o.removeEventListener("end",k),o.removeEventListener("inputsourceschange",K);for(let W=0;W<w.length;W++){const Y=R[W];Y!==null&&(R[W]=null,w[W].disconnect(Y))}F=null,N=null,m.reset();for(const W in d)delete d[W];t.setRenderTarget(x),h=null,p=null,u=null,o=null,M=null,He.stop(),i.isPresenting=!1,t.setPixelRatio(P),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){s=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return p!==null?p:h},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(o,n)),u},this.getFrame=function(){return _},this.getSession=function(){return o},this.setSession=async function(W){if(o=W,o!==null){if(x=t.getRenderTarget(),o.addEventListener("select",V),o.addEventListener("selectstart",V),o.addEventListener("selectend",V),o.addEventListener("squeeze",V),o.addEventListener("squeezestart",V),o.addEventListener("squeezeend",V),o.addEventListener("end",k),o.addEventListener("inputsourceschange",K),v.xrCompatible!==!0&&await n.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(A),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,Pe=null,Te=null;v.depth&&(Te=v.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,de=v.stencil?Oi:Zr,Pe=v.stencil?mi:gi);const Ge={colorFormat:n.RGBA8,depthFormat:Te,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(Ge),o.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),M=new On(p.textureWidth,p.textureHeight,{format:on,type:Fn,depthTexture:new Qr(p.textureWidth,p.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const de={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(o,n,de),o.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),M=new On(h.framebufferWidth,h.framebufferHeight,{format:on,type:Fn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await o.requestReferenceSpace(s),He.setContext(o),He.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(W){for(let Y=0;Y<W.removed.length;Y++){const de=W.removed[Y],Pe=R.indexOf(de);Pe>=0&&(R[Pe]=null,w[Pe].disconnect(de))}for(let Y=0;Y<W.added.length;Y++){const de=W.added[Y];let Pe=R.indexOf(de);if(Pe===-1){for(let Ge=0;Ge<w.length;Ge++)if(Ge>=R.length){R.push(de),Pe=Ge;break}else if(R[Ge]===null){R[Ge]=de,Pe=Ge;break}if(Pe===-1)break}const Te=w[Pe];Te&&Te.connect(de)}}const G=new ne,le=new ne;function ue(W,Y,de){G.setFromMatrixPosition(Y.matrixWorld),le.setFromMatrixPosition(de.matrixWorld);const Pe=G.distanceTo(le),Te=Y.projectionMatrix.elements,Ge=de.projectionMatrix.elements,_t=Te[14]/(Te[10]-1),C=Te[14]/(Te[10]+1),Je=(Te[9]+1)/Te[5],Ie=(Te[9]-1)/Te[5],Ce=(Te[8]-1)/Te[0],_e=(Ge[8]+1)/Ge[0],et=_t*Ce,ve=_t*_e,Oe=Pe/(-Ce+_e),ht=Oe*-Ce;if(Y.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(ht),W.translateZ(Oe),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),Te[10]===-1)W.projectionMatrix.copy(Y.projectionMatrix),W.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{const ct=_t+Oe,y=C+Oe,S=et-ht,B=ve+(Pe-ht),q=Je*C/y*ct,$=Ie*C/y*ct;W.projectionMatrix.makePerspective(S,B,q,$,ct,y),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function ye(W,Y){Y===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(Y.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(o===null)return;let Y=W.near,de=W.far;m.texture!==null&&(m.depthNear>0&&(Y=m.depthNear),m.depthFar>0&&(de=m.depthFar)),O.near=T.near=E.near=Y,O.far=T.far=E.far=de,(F!==O.near||N!==O.far)&&(o.updateRenderState({depthNear:O.near,depthFar:O.far}),F=O.near,N=O.far),O.layers.mask=W.layers.mask|6,E.layers.mask=O.layers.mask&3,T.layers.mask=O.layers.mask&5;const Pe=W.parent,Te=O.cameras;ye(O,Pe);for(let Ge=0;Ge<Te.length;Ge++)ye(Te[Ge],Pe);Te.length===2?ue(O,E,T):O.projectionMatrix.copy(E.projectionMatrix),he(W,O,Pe)};function he(W,Y,de){de===null?W.matrix.copy(Y.matrixWorld):(W.matrix.copy(de.matrixWorld),W.matrix.invert(),W.matrix.multiply(Y.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(Y.projectionMatrix),W.projectionMatrixInverse.copy(Y.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Ic*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(p===null&&h===null))return l},this.setFoveation=function(W){l=W,p!==null&&(p.fixedFoveation=W),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(W){return d[W]};let We=null;function Ke(W,Y){if(f=Y.getViewerPose(c||a),_=Y,f!==null){const de=f.views;h!==null&&(t.setRenderTargetFramebuffer(M,h.framebuffer),t.setRenderTarget(M));let Pe=!1;de.length!==O.cameras.length&&(O.cameras.length=0,Pe=!0);for(let C=0;C<de.length;C++){const Je=de[C];let Ie=null;if(h!==null)Ie=h.getViewport(Je);else{const _e=u.getViewSubImage(p,Je);Ie=_e.viewport,C===0&&(t.setRenderTargetTextures(M,_e.colorTexture,_e.depthStencilTexture),t.setRenderTarget(M))}let Ce=L[C];Ce===void 0&&(Ce=new gn,Ce.layers.enable(C),Ce.viewport=new wt,L[C]=Ce),Ce.matrix.fromArray(Je.transform.matrix),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.projectionMatrix.fromArray(Je.projectionMatrix),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),Ce.viewport.set(Ie.x,Ie.y,Ie.width,Ie.height),C===0&&(O.matrix.copy(Ce.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Pe===!0&&O.cameras.push(Ce)}const Te=o.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&g){u=i.getBinding();const C=u.getDepthInformation(de[0]);C&&C.isValid&&C.texture&&m.init(C,o.renderState)}if(Te&&Te.includes("camera-access")&&g){t.state.unbindTexture(),u=i.getBinding();for(let C=0;C<de.length;C++){const Je=de[C].camera;if(Je){let Ie=d[Je];Ie||(Ie=new Ms,d[Je]=Ie);const Ce=u.getCameraImage(Je);Ie.sourceTexture=Ce}}}}for(let de=0;de<w.length;de++){const Pe=R[de],Te=w[de];Pe!==null&&Te!==void 0&&Te.update(Pe,Y,c||a)}We&&We(W,Y),Y.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Y}),_=null}const He=new Ks;He.setAnimationLoop(Ke),this.setAnimationLoop=function(W){We=W},this.dispose=function(){}}}const Tn=new As,zh=new Wt;function Vh(e,t){function n(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Rs(e)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function o(m,d,v,x,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),f(m,d)):d.isMeshStandardMaterial?(r(m,d),p(m,d),d.isMeshPhysicalMaterial&&h(m,d,M)):d.isMeshMatcapMaterial?(r(m,d),_(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),g(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&s(m,d)):d.isPointsMaterial?l(m,d,v,x):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,n(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,n(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,n(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Ut&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,n(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Ut&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,n(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,n(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,n(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const v=t.get(d),x=v.envMap,M=v.envMapRotation;x&&(m.envMap.value=x,Tn.copy(M),Tn.x*=-1,Tn.y*=-1,Tn.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Tn.y*=-1,Tn.z*=-1),m.envMapRotation.value.setFromMatrix4(zh.makeRotationFromEuler(Tn)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,n(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,n(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,n(d.map,m.mapTransform))}function s(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,v,x){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*v,m.scale.value=x*.5,d.map&&(m.map.value=d.map,n(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,n(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,n(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,n(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function f(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,n(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,n(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function h(m,d,v){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,n(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,n(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,n(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,n(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,n(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ut&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,n(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,n(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,n(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,n(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,n(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,n(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,n(d.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,d){d.matcap&&(m.matcap.value=d.matcap)}function g(m,d){const v=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:o}}function Wh(e,t,n,i){let o={},r={},a=[];const s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,x){const M=x.program;i.uniformBlockBinding(v,M)}function c(v,x){let M=o[v.id];M===void 0&&(_(v),M=f(v),o[v.id]=M,v.addEventListener("dispose",m));const w=x.program;i.updateUBOMapping(v,w);const R=t.render.frame;r[v.id]!==R&&(p(v),r[v.id]=R)}function f(v){const x=u();v.__bindingPointIndex=x;const M=e.createBuffer(),w=v.__size,R=v.usage;return e.bindBuffer(e.UNIFORM_BUFFER,M),e.bufferData(e.UNIFORM_BUFFER,w,R),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,x,M),M}function u(){for(let v=0;v<s;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(v){const x=o[v.id],M=v.uniforms,w=v.__cache;e.bindBuffer(e.UNIFORM_BUFFER,x);for(let R=0,A=M.length;R<A;R++){const P=Array.isArray(M[R])?M[R]:[M[R]];for(let E=0,T=P.length;E<T;E++){const L=P[E];if(h(L,R,E,w)===!0){const O=L.__offset,F=Array.isArray(L.value)?L.value:[L.value];let N=0;for(let V=0;V<F.length;V++){const k=F[V],K=g(k);typeof k=="number"||typeof k=="boolean"?(L.__data[0]=k,e.bufferSubData(e.UNIFORM_BUFFER,O+N,L.__data)):k.isMatrix3?(L.__data[0]=k.elements[0],L.__data[1]=k.elements[1],L.__data[2]=k.elements[2],L.__data[3]=0,L.__data[4]=k.elements[3],L.__data[5]=k.elements[4],L.__data[6]=k.elements[5],L.__data[7]=0,L.__data[8]=k.elements[6],L.__data[9]=k.elements[7],L.__data[10]=k.elements[8],L.__data[11]=0):(k.toArray(L.__data,N),N+=K.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,O,L.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(v,x,M,w){const R=v.value,A=x+"_"+M;if(w[A]===void 0)return typeof R=="number"||typeof R=="boolean"?w[A]=R:w[A]=R.clone(),!0;{const P=w[A];if(typeof R=="number"||typeof R=="boolean"){if(P!==R)return w[A]=R,!0}else if(P.equals(R)===!1)return P.copy(R),!0}return!1}function _(v){const x=v.uniforms;let M=0;const w=16;for(let A=0,P=x.length;A<P;A++){const E=Array.isArray(x[A])?x[A]:[x[A]];for(let T=0,L=E.length;T<L;T++){const O=E[T],F=Array.isArray(O.value)?O.value:[O.value];for(let N=0,V=F.length;N<V;N++){const k=F[N],K=g(k),G=M%w,le=G%K.boundary,ue=G+le;M+=le,ue!==0&&w-ue<K.storage&&(M+=w-ue),O.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=M,M+=K.storage}}}const R=M%w;return R>0&&(M+=w-R),v.__size=M,v.__cache={},this}function g(v){const x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function m(v){const x=v.target;x.removeEventListener("dispose",m);const M=a.indexOf(x.__bindingPointIndex);a.splice(M,1),e.deleteBuffer(o[x.id]),delete o[x.id],delete r[x.id]}function d(){for(const v in o)e.deleteBuffer(o[v]);a=[],o={},r={}}return{bind:l,update:c,dispose:d}}class Xh{constructor(t={}){const{canvas:n=Cc(),context:i=null,depth:o=!0,stencil:r=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=a;const _=new Uint32Array(4),g=new Int32Array(4);let m=null,d=null;const v=[],x=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let w=!1;this._outputColorSpace=ln;let R=0,A=0,P=null,E=-1,T=null;const L=new wt,O=new wt;let F=null;const N=new De(0);let V=0,k=n.width,K=n.height,G=1,le=null,ue=null;const ye=new wt(0,0,k,K),he=new wt(0,0,k,K);let We=!1;const Ke=new ds;let He=!1,W=!1;const Y=new Wt,de=new ne,Pe=new wt,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ge=!1;function _t(){return P===null?G:1}let C=i;function Je(b,D){return n.getContext(b,D)}try{const b={alpha:!0,depth:o,stencil:r,antialias:s,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Lc}`),n.addEventListener("webglcontextlost",ie,!1),n.addEventListener("webglcontextrestored",pe,!1),n.addEventListener("webglcontextcreationerror",Z,!1),C===null){const D="webgl2";if(C=Je(D,b),C===null)throw Je(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Ie,Ce,_e,et,ve,Oe,ht,ct,y,S,B,q,$,X,Ee,te,Me,xe,J,ce,Ae,Se,ae,Ne;function U(){Ie=new tp(C),Ie.init(),Se=new Fh(C,Ie),Ce=new Yd(C,Ie,t,Se),_e=new Nh(C,Ie),Ce.reversedDepthBuffer&&p&&_e.buffers.depth.setReversed(!0),et=new rp(C),ve=new Eh,Oe=new Oh(C,Ie,_e,ve,Ce,Se,et),ht=new $d(M),ct=new ep(M),y=new ff(C),ae=new Kd(C,y),S=new np(C,y,et,ae),B=new ap(C,S,y,et),J=new op(C,Ce,Oe),te=new jd(ve),q=new Sh(M,ht,ct,Ie,Ce,ae,te),$=new Vh(M,ve),X=new bh,Ee=new Lh(Ie),xe=new Xd(M,ht,ct,_e,B,h,l),Me=new Dh(M,B,Ce),Ne=new Wh(C,et,Ce,_e),ce=new qd(C,Ie,et),Ae=new ip(C,Ie,et),et.programs=q.programs,M.capabilities=Ce,M.extensions=Ie,M.properties=ve,M.renderLists=X,M.shadowMap=Me,M.state=_e,M.info=et}U();const ee=new Hh(M,C);this.xr=ee,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const b=Ie.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Ie.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(b){b!==void 0&&(G=b,this.setSize(k,K,!1))},this.getSize=function(b){return b.set(k,K)},this.setSize=function(b,D,H=!0){if(ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=b,K=D,n.width=Math.floor(b*G),n.height=Math.floor(D*G),H===!0&&(n.style.width=b+"px",n.style.height=D+"px"),this.setViewport(0,0,b,D)},this.getDrawingBufferSize=function(b){return b.set(k*G,K*G).floor()},this.setDrawingBufferSize=function(b,D,H){k=b,K=D,G=H,n.width=Math.floor(b*H),n.height=Math.floor(D*H),this.setViewport(0,0,b,D)},this.getCurrentViewport=function(b){return b.copy(L)},this.getViewport=function(b){return b.copy(ye)},this.setViewport=function(b,D,H,z){b.isVector4?ye.set(b.x,b.y,b.z,b.w):ye.set(b,D,H,z),_e.viewport(L.copy(ye).multiplyScalar(G).round())},this.getScissor=function(b){return b.copy(he)},this.setScissor=function(b,D,H,z){b.isVector4?he.set(b.x,b.y,b.z,b.w):he.set(b,D,H,z),_e.scissor(O.copy(he).multiplyScalar(G).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(b){_e.setScissorTest(We=b)},this.setOpaqueSort=function(b){le=b},this.setTransparentSort=function(b){ue=b},this.getClearColor=function(b){return b.copy(xe.getClearColor())},this.setClearColor=function(){xe.setClearColor(...arguments)},this.getClearAlpha=function(){return xe.getClearAlpha()},this.setClearAlpha=function(){xe.setClearAlpha(...arguments)},this.clear=function(b=!0,D=!0,H=!0){let z=0;if(b){let I=!1;if(P!==null){const Q=P.texture.format;I=Q===Ts||Q===Es||Q===Ss}if(I){const Q=P.texture.type,se=Q===Fn||Q===gi||Q===Bi||Q===mi||Q===_s||Q===vs,me=xe.getClearColor(),fe=xe.getClearAlpha(),Re=me.r,Le=me.g,be=me.b;se?(_[0]=Re,_[1]=Le,_[2]=be,_[3]=fe,C.clearBufferuiv(C.COLOR,0,_)):(g[0]=Re,g[1]=Le,g[2]=be,g[3]=fe,C.clearBufferiv(C.COLOR,0,g))}else z|=C.COLOR_BUFFER_BIT}D&&(z|=C.DEPTH_BUFFER_BIT),H&&(z|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",ie,!1),n.removeEventListener("webglcontextrestored",pe,!1),n.removeEventListener("webglcontextcreationerror",Z,!1),xe.dispose(),X.dispose(),Ee.dispose(),ve.dispose(),ht.dispose(),ct.dispose(),B.dispose(),ae.dispose(),Ne.dispose(),q.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",Xt),ee.removeEventListener("sessionend",xo),xn.stop()};function ie(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const b=et.autoReset,D=Me.enabled,H=Me.autoUpdate,z=Me.needsUpdate,I=Me.type;U(),et.autoReset=b,Me.enabled=D,Me.autoUpdate=H,Me.needsUpdate=z,Me.type=I}function Z(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function j(b){const D=b.target;D.removeEventListener("dispose",j),ge(D)}function ge(b){Ue(b),ve.remove(b)}function Ue(b){const D=ve.get(b).programs;D!==void 0&&(D.forEach(function(H){q.releaseProgram(H)}),b.isShaderMaterial&&q.releaseShaderCache(b))}this.renderBufferDirect=function(b,D,H,z,I,Q){D===null&&(D=Te);const se=I.isMesh&&I.matrixWorld.determinant()<0,me=Tc(b,D,H,z,I);_e.setMaterial(z,se);let fe=H.index,Re=1;if(z.wireframe===!0){if(fe=S.getWireframeAttribute(H),fe===void 0)return;Re=2}const Le=H.drawRange,be=H.attributes.position;let ke=Le.start*Re,qe=(Le.start+Le.count)*Re;Q!==null&&(ke=Math.max(ke,Q.start*Re),qe=Math.min(qe,(Q.start+Q.count)*Re)),fe!==null?(ke=Math.max(ke,0),qe=Math.min(qe,fe.count)):be!=null&&(ke=Math.max(ke,0),qe=Math.min(qe,be.count));const at=qe-ke;if(at<0||at===1/0)return;ae.setup(I,z,me,H,fe);let Ze,Ye=ce;if(fe!==null&&(Ze=y.get(fe),Ye=Ae,Ye.setIndex(Ze)),I.isMesh)z.wireframe===!0?(_e.setLineWidth(z.wireframeLinewidth*_t()),Ye.setMode(C.LINES)):Ye.setMode(C.TRIANGLES);else if(I.isLine){let we=z.linewidth;we===void 0&&(we=1),_e.setLineWidth(we*_t()),I.isLineSegments?Ye.setMode(C.LINES):I.isLineLoop?Ye.setMode(C.LINE_LOOP):Ye.setMode(C.LINE_STRIP)}else I.isPoints?Ye.setMode(C.POINTS):I.isSprite&&Ye.setMode(C.TRIANGLES);if(I.isBatchedMesh)if(I._multiDrawInstances!==null)Ar("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ye.renderMultiDrawInstances(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount,I._multiDrawInstances);else if(Ie.get("WEBGL_multi_draw"))Ye.renderMultiDraw(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount);else{const we=I._multiDrawStarts,it=I._multiDrawCounts,ze=I._multiDrawCount,Lt=fe?y.get(fe).bytesPerElement:1,Hn=ve.get(z).currentProgram.getUniforms();for(let Pt=0;Pt<ze;Pt++)Hn.setValue(C,"_gl_DrawID",Pt),Ye.render(we[Pt]/Lt,it[Pt])}else if(I.isInstancedMesh)Ye.renderInstances(ke,at,I.count);else if(H.isInstancedBufferGeometry){const we=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,it=Math.min(H.instanceCount,we);Ye.renderInstances(ke,at,it)}else Ye.render(ke,at)};function je(b,D,H){b.transparent===!0&&b.side===Rt&&b.forceSinglePass===!1?(b.side=Ut,b.needsUpdate=!0,Si(b,D,H),b.side=qn,b.needsUpdate=!0,Si(b,D,H),b.side=Rt):Si(b,D,H)}this.compile=function(b,D,H=null){H===null&&(H=b),d=Ee.get(H),d.init(D),x.push(d),H.traverseVisible(function(I){I.isLight&&I.layers.test(D.layers)&&(d.pushLight(I),I.castShadow&&d.pushShadow(I))}),b!==H&&b.traverseVisible(function(I){I.isLight&&I.layers.test(D.layers)&&(d.pushLight(I),I.castShadow&&d.pushShadow(I))}),d.setupLights();const z=new Set;return b.traverse(function(I){if(!(I.isMesh||I.isPoints||I.isLine||I.isSprite))return;const Q=I.material;if(Q)if(Array.isArray(Q))for(let se=0;se<Q.length;se++){const me=Q[se];je(me,H,I),z.add(me)}else je(Q,H,I),z.add(Q)}),d=x.pop(),z},this.compileAsync=function(b,D,H=null){const z=this.compile(b,D,H);return new Promise(I=>{function Q(){if(z.forEach(function(se){ve.get(se).currentProgram.isReady()&&z.delete(se)}),z.size===0){I(b);return}setTimeout(Q,10)}Ie.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let Xe=null;function tn(b){Xe&&Xe(b)}function Xt(){xn.stop()}function xo(){xn.start()}const xn=new Ks;xn.setAnimationLoop(tn),typeof self<"u"&&xn.setContext(self),this.setAnimationLoop=function(b){Xe=b,ee.setAnimationLoop(b),b===null?xn.stop():xn.start()},ee.addEventListener("sessionstart",Xt),ee.addEventListener("sessionend",xo),this.render=function(b,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(D),D=ee.getCamera()),b.isScene===!0&&b.onBeforeRender(M,b,D,P),d=Ee.get(b,x.length),d.init(D),x.push(d),Y.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),Ke.setFromProjectionMatrix(Y,Ro,D.reversedDepth),W=this.localClippingEnabled,He=te.init(this.clippingPlanes,W),m=X.get(b,v.length),m.init(),v.push(m),ee.enabled===!0&&ee.isPresenting===!0){const Q=M.xr.getDepthSensingMesh();Q!==null&&Qi(Q,D,-1/0,M.sortObjects)}Qi(b,D,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(le,ue),Ge=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,Ge&&xe.addToRenderList(m,b),this.info.render.frame++,He===!0&&te.beginShadows();const H=d.state.shadowsArray;Me.render(H,b,D),He===!0&&te.endShadows(),this.info.autoReset===!0&&this.info.reset();const z=m.opaque,I=m.transmissive;if(d.setupLights(),D.isArrayCamera){const Q=D.cameras;if(I.length>0)for(let se=0,me=Q.length;se<me;se++){const fe=Q[se];Eo(z,I,b,fe)}Ge&&xe.render(b);for(let se=0,me=Q.length;se<me;se++){const fe=Q[se];So(m,b,fe,fe.viewport)}}else I.length>0&&Eo(z,I,b,D),Ge&&xe.render(b),So(m,b,D);P!==null&&A===0&&(Oe.updateMultisampleRenderTarget(P),Oe.updateRenderTargetMipmap(P)),b.isScene===!0&&b.onAfterRender(M,b,D),ae.resetDefaultState(),E=-1,T=null,x.pop(),x.length>0?(d=x[x.length-1],He===!0&&te.setGlobalState(M.clippingPlanes,d.state.camera)):d=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Qi(b,D,H,z){if(b.visible===!1)return;if(b.layers.test(D.layers)){if(b.isGroup)H=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(D);else if(b.isLight)d.pushLight(b),b.castShadow&&d.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Ke.intersectsSprite(b)){z&&Pe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Y);const se=B.update(b),me=b.material;me.visible&&m.push(b,se,me,H,Pe.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Ke.intersectsObject(b))){const se=B.update(b),me=b.material;if(z&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Pe.copy(b.boundingSphere.center)):(se.boundingSphere===null&&se.computeBoundingSphere(),Pe.copy(se.boundingSphere.center)),Pe.applyMatrix4(b.matrixWorld).applyMatrix4(Y)),Array.isArray(me)){const fe=se.groups;for(let Re=0,Le=fe.length;Re<Le;Re++){const be=fe[Re],ke=me[be.materialIndex];ke&&ke.visible&&m.push(b,se,ke,H,Pe.z,be)}}else me.visible&&m.push(b,se,me,H,Pe.z,null)}}const Q=b.children;for(let se=0,me=Q.length;se<me;se++)Qi(Q[se],D,H,z)}function So(b,D,H,z){const I=b.opaque,Q=b.transmissive,se=b.transparent;d.setupLightsView(H),He===!0&&te.setGlobalState(M.clippingPlanes,H),z&&_e.viewport(L.copy(z)),I.length>0&&xi(I,D,H),Q.length>0&&xi(Q,D,H),se.length>0&&xi(se,D,H),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function Eo(b,D,H,z){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[z.id]===void 0&&(d.state.transmissionRenderTarget[z.id]=new On(1,1,{generateMipmaps:!0,type:Ie.has("EXT_color_buffer_half_float")||Ie.has("EXT_color_buffer_float")?Wi:Fn,minFilter:hn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));const Q=d.state.transmissionRenderTarget[z.id],se=z.viewport||L;Q.setSize(se.z*M.transmissionResolutionScale,se.w*M.transmissionResolutionScale);const me=M.getRenderTarget(),fe=M.getActiveCubeFace(),Re=M.getActiveMipmapLevel();M.setRenderTarget(Q),M.getClearColor(N),V=M.getClearAlpha(),V<1&&M.setClearColor(16777215,.5),M.clear(),Ge&&xe.render(H);const Le=M.toneMapping;M.toneMapping=mn;const be=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),d.setupLightsView(z),He===!0&&te.setGlobalState(M.clippingPlanes,z),xi(b,H,z),Oe.updateMultisampleRenderTarget(Q),Oe.updateRenderTargetMipmap(Q),Ie.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let qe=0,at=D.length;qe<at;qe++){const Ze=D[qe],Ye=Ze.object,we=Ze.geometry,it=Ze.material,ze=Ze.group;if(it.side===Rt&&Ye.layers.test(z.layers)){const Lt=it.side;it.side=Ut,it.needsUpdate=!0,To(Ye,H,z,we,it,ze),it.side=Lt,it.needsUpdate=!0,ke=!0}}ke===!0&&(Oe.updateMultisampleRenderTarget(Q),Oe.updateRenderTargetMipmap(Q))}M.setRenderTarget(me,fe,Re),M.setClearColor(N,V),be!==void 0&&(z.viewport=be),M.toneMapping=Le}function xi(b,D,H){const z=D.isScene===!0?D.overrideMaterial:null;for(let I=0,Q=b.length;I<Q;I++){const se=b[I],me=se.object,fe=se.geometry,Re=se.group;let Le=se.material;Le.allowOverride===!0&&z!==null&&(Le=z),me.layers.test(H.layers)&&To(me,D,H,fe,Le,Re)}}function To(b,D,H,z,I,Q){b.onBeforeRender(M,D,H,z,I,Q),b.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),I.onBeforeRender(M,D,H,z,b,Q),I.transparent===!0&&I.side===Rt&&I.forceSinglePass===!1?(I.side=Ut,I.needsUpdate=!0,M.renderBufferDirect(H,D,z,I,b,Q),I.side=qn,I.needsUpdate=!0,M.renderBufferDirect(H,D,z,I,b,Q),I.side=Rt):M.renderBufferDirect(H,D,z,I,b,Q),b.onAfterRender(M,D,H,z,I,Q)}function Si(b,D,H){D.isScene!==!0&&(D=Te);const z=ve.get(b),I=d.state.lights,Q=d.state.shadowsArray,se=I.state.version,me=q.getParameters(b,I.state,Q,D,H),fe=q.getProgramCacheKey(me);let Re=z.programs;z.environment=b.isMeshStandardMaterial?D.environment:null,z.fog=D.fog,z.envMap=(b.isMeshStandardMaterial?ct:ht).get(b.envMap||z.environment),z.envMapRotation=z.environment!==null&&b.envMap===null?D.environmentRotation:b.envMapRotation,Re===void 0&&(b.addEventListener("dispose",j),Re=new Map,z.programs=Re);let Le=Re.get(fe);if(Le!==void 0){if(z.currentProgram===Le&&z.lightsStateVersion===se)return wo(b,me),Le}else me.uniforms=q.getUniforms(b),b.onBeforeCompile(me,M),Le=q.acquireProgram(me,fe),Re.set(fe,Le),z.uniforms=me.uniforms;const be=z.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(be.clippingPlanes=te.uniform),wo(b,me),z.needsLights=wc(b),z.lightsStateVersion=se,z.needsLights&&(be.ambientLightColor.value=I.state.ambient,be.lightProbe.value=I.state.probe,be.directionalLights.value=I.state.directional,be.directionalLightShadows.value=I.state.directionalShadow,be.spotLights.value=I.state.spot,be.spotLightShadows.value=I.state.spotShadow,be.rectAreaLights.value=I.state.rectArea,be.ltc_1.value=I.state.rectAreaLTC1,be.ltc_2.value=I.state.rectAreaLTC2,be.pointLights.value=I.state.point,be.pointLightShadows.value=I.state.pointShadow,be.hemisphereLights.value=I.state.hemi,be.directionalShadowMap.value=I.state.directionalShadowMap,be.directionalShadowMatrix.value=I.state.directionalShadowMatrix,be.spotShadowMap.value=I.state.spotShadowMap,be.spotLightMatrix.value=I.state.spotLightMatrix,be.spotLightMap.value=I.state.spotLightMap,be.pointShadowMap.value=I.state.pointShadowMap,be.pointShadowMatrix.value=I.state.pointShadowMatrix),z.currentProgram=Le,z.uniformsList=null,Le}function bo(b){if(b.uniformsList===null){const D=b.currentProgram.getUniforms();b.uniformsList=Ii.seqWithValue(D.seq,b.uniforms)}return b.uniformsList}function wo(b,D){const H=ve.get(b);H.outputColorSpace=D.outputColorSpace,H.batching=D.batching,H.batchingColor=D.batchingColor,H.instancing=D.instancing,H.instancingColor=D.instancingColor,H.instancingMorph=D.instancingMorph,H.skinning=D.skinning,H.morphTargets=D.morphTargets,H.morphNormals=D.morphNormals,H.morphColors=D.morphColors,H.morphTargetsCount=D.morphTargetsCount,H.numClippingPlanes=D.numClippingPlanes,H.numIntersection=D.numClipIntersection,H.vertexAlphas=D.vertexAlphas,H.vertexTangents=D.vertexTangents,H.toneMapping=D.toneMapping}function Tc(b,D,H,z,I){D.isScene!==!0&&(D=Te),Oe.resetTextureUnits();const Q=D.fog,se=z.isMeshStandardMaterial?D.environment:null,me=P===null?M.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Dt,fe=(z.isMeshStandardMaterial?ct:ht).get(z.envMap||se),Re=z.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Le=!!H.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),be=!!H.morphAttributes.position,ke=!!H.morphAttributes.normal,qe=!!H.morphAttributes.color;let at=mn;z.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(at=M.toneMapping);const Ze=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Ye=Ze!==void 0?Ze.length:0,we=ve.get(z),it=d.state.lights;if(He===!0&&(W===!0||b!==T)){const xt=b===T&&z.id===E;te.setState(z,b,xt)}let ze=!1;z.version===we.__version?(we.needsLights&&we.lightsStateVersion!==it.state.version||we.outputColorSpace!==me||I.isBatchedMesh&&we.batching===!1||!I.isBatchedMesh&&we.batching===!0||I.isBatchedMesh&&we.batchingColor===!0&&I.colorTexture===null||I.isBatchedMesh&&we.batchingColor===!1&&I.colorTexture!==null||I.isInstancedMesh&&we.instancing===!1||!I.isInstancedMesh&&we.instancing===!0||I.isSkinnedMesh&&we.skinning===!1||!I.isSkinnedMesh&&we.skinning===!0||I.isInstancedMesh&&we.instancingColor===!0&&I.instanceColor===null||I.isInstancedMesh&&we.instancingColor===!1&&I.instanceColor!==null||I.isInstancedMesh&&we.instancingMorph===!0&&I.morphTexture===null||I.isInstancedMesh&&we.instancingMorph===!1&&I.morphTexture!==null||we.envMap!==fe||z.fog===!0&&we.fog!==Q||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==te.numPlanes||we.numIntersection!==te.numIntersection)||we.vertexAlphas!==Re||we.vertexTangents!==Le||we.morphTargets!==be||we.morphNormals!==ke||we.morphColors!==qe||we.toneMapping!==at||we.morphTargetsCount!==Ye)&&(ze=!0):(ze=!0,we.__version=z.version);let Lt=we.currentProgram;ze===!0&&(Lt=Si(z,D,I));let Hn=!1,Pt=!1,ti=!1;const rt=Lt.getUniforms(),Nt=we.uniforms;if(_e.useProgram(Lt.program)&&(Hn=!0,Pt=!0,ti=!0),z.id!==E&&(E=z.id,Pt=!0),Hn||T!==b){_e.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),rt.setValue(C,"projectionMatrix",b.projectionMatrix),rt.setValue(C,"viewMatrix",b.matrixWorldInverse);const St=rt.map.cameraPosition;St!==void 0&&St.setValue(C,de.setFromMatrixPosition(b.matrixWorld)),Ce.logarithmicDepthBuffer&&rt.setValue(C,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&rt.setValue(C,"isOrthographic",b.isOrthographicCamera===!0),T!==b&&(T=b,Pt=!0,ti=!0)}if(I.isSkinnedMesh){rt.setOptional(C,I,"bindMatrix"),rt.setOptional(C,I,"bindMatrixInverse");const xt=I.skeleton;xt&&(xt.boneTexture===null&&xt.computeBoneTexture(),rt.setValue(C,"boneTexture",xt.boneTexture,Oe))}I.isBatchedMesh&&(rt.setOptional(C,I,"batchingTexture"),rt.setValue(C,"batchingTexture",I._matricesTexture,Oe),rt.setOptional(C,I,"batchingIdTexture"),rt.setValue(C,"batchingIdTexture",I._indirectTexture,Oe),rt.setOptional(C,I,"batchingColorTexture"),I._colorsTexture!==null&&rt.setValue(C,"batchingColorTexture",I._colorsTexture,Oe));const Ot=H.morphAttributes;if((Ot.position!==void 0||Ot.normal!==void 0||Ot.color!==void 0)&&J.update(I,H,Lt),(Pt||we.receiveShadow!==I.receiveShadow)&&(we.receiveShadow=I.receiveShadow,rt.setValue(C,"receiveShadow",I.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(Nt.envMap.value=fe,Nt.flipEnvMap.value=fe.isCubeTexture&&fe.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&D.environment!==null&&(Nt.envMapIntensity.value=D.environmentIntensity),Pt&&(rt.setValue(C,"toneMappingExposure",M.toneMappingExposure),we.needsLights&&bc(Nt,ti),Q&&z.fog===!0&&$.refreshFogUniforms(Nt,Q),$.refreshMaterialUniforms(Nt,z,G,K,d.state.transmissionRenderTarget[b.id]),Ii.upload(C,bo(we),Nt,Oe)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Ii.upload(C,bo(we),Nt,Oe),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&rt.setValue(C,"center",I.center),rt.setValue(C,"modelViewMatrix",I.modelViewMatrix),rt.setValue(C,"normalMatrix",I.normalMatrix),rt.setValue(C,"modelMatrix",I.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){const xt=z.uniformsGroups;for(let St=0,Ji=xt.length;St<Ji;St++){const Sn=xt[St];Ne.update(Sn,Lt),Ne.bind(Sn,Lt)}}return Lt}function bc(b,D){b.ambientLightColor.needsUpdate=D,b.lightProbe.needsUpdate=D,b.directionalLights.needsUpdate=D,b.directionalLightShadows.needsUpdate=D,b.pointLights.needsUpdate=D,b.pointLightShadows.needsUpdate=D,b.spotLights.needsUpdate=D,b.spotLightShadows.needsUpdate=D,b.rectAreaLights.needsUpdate=D,b.hemisphereLights.needsUpdate=D}function wc(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(b,D,H){const z=ve.get(b);z.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),ve.get(b.texture).__webglTexture=D,ve.get(b.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:H,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,D){const H=ve.get(b);H.__webglFramebuffer=D,H.__useDefaultFramebuffer=D===void 0};const Rc=C.createFramebuffer();this.setRenderTarget=function(b,D=0,H=0){P=b,R=D,A=H;let z=!0,I=null,Q=!1,se=!1;if(b){const fe=ve.get(b);if(fe.__useDefaultFramebuffer!==void 0)_e.bindFramebuffer(C.FRAMEBUFFER,null),z=!1;else if(fe.__webglFramebuffer===void 0)Oe.setupRenderTarget(b);else if(fe.__hasExternalTextures)Oe.rebindTextures(b,ve.get(b.texture).__webglTexture,ve.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const be=b.depthTexture;if(fe.__boundDepthTexture!==be){if(be!==null&&ve.has(be)&&(b.width!==be.image.width||b.height!==be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(b)}}const Re=b.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(se=!0);const Le=ve.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Le[D])?I=Le[D][H]:I=Le[D],Q=!0):b.samples>0&&Oe.useMultisampledRTT(b)===!1?I=ve.get(b).__webglMultisampledFramebuffer:Array.isArray(Le)?I=Le[H]:I=Le,L.copy(b.viewport),O.copy(b.scissor),F=b.scissorTest}else L.copy(ye).multiplyScalar(G).floor(),O.copy(he).multiplyScalar(G).floor(),F=We;if(H!==0&&(I=Rc),_e.bindFramebuffer(C.FRAMEBUFFER,I)&&z&&_e.drawBuffers(b,I),_e.viewport(L),_e.scissor(O),_e.setScissorTest(F),Q){const fe=ve.get(b.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+D,fe.__webglTexture,H)}else if(se){const fe=D;for(let Re=0;Re<b.textures.length;Re++){const Le=ve.get(b.textures[Re]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Re,Le.__webglTexture,H,fe)}}else if(b!==null&&H!==0){const fe=ve.get(b.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,fe.__webglTexture,H)}E=-1},this.readRenderTargetPixels=function(b,D,H,z,I,Q,se,me=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let fe=ve.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&se!==void 0&&(fe=fe[se]),fe){_e.bindFramebuffer(C.FRAMEBUFFER,fe);try{const Re=b.textures[me],Le=Re.format,be=Re.type;if(!Ce.textureFormatReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ce.textureTypeReadable(be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=b.width-z&&H>=0&&H<=b.height-I&&(b.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+me),C.readPixels(D,H,z,I,Se.convert(Le),Se.convert(be),Q))}finally{const Re=P!==null?ve.get(P).__webglFramebuffer:null;_e.bindFramebuffer(C.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(b,D,H,z,I,Q,se,me=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let fe=ve.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&se!==void 0&&(fe=fe[se]),fe)if(D>=0&&D<=b.width-z&&H>=0&&H<=b.height-I){_e.bindFramebuffer(C.FRAMEBUFFER,fe);const Re=b.textures[me],Le=Re.format,be=Re.type;if(!Ce.textureFormatReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ce.textureTypeReadable(be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ke=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,ke),C.bufferData(C.PIXEL_PACK_BUFFER,Q.byteLength,C.STREAM_READ),b.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+me),C.readPixels(D,H,z,I,Se.convert(Le),Se.convert(be),0);const qe=P!==null?ve.get(P).__webglFramebuffer:null;_e.bindFramebuffer(C.FRAMEBUFFER,qe);const at=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Pc(C,at,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,ke),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,Q),C.deleteBuffer(ke),C.deleteSync(at),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,D=null,H=0){const z=Math.pow(2,-H),I=Math.floor(b.image.width*z),Q=Math.floor(b.image.height*z),se=D!==null?D.x:0,me=D!==null?D.y:0;Oe.setTexture2D(b,0),C.copyTexSubImage2D(C.TEXTURE_2D,H,0,0,se,me,I,Q),_e.unbindTexture()};const Ac=C.createFramebuffer(),yc=C.createFramebuffer();this.copyTextureToTexture=function(b,D,H=null,z=null,I=0,Q=null){Q===null&&(I!==0?(Ar("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Q=I,I=0):Q=0);let se,me,fe,Re,Le,be,ke,qe,at;const Ze=b.isCompressedTexture?b.mipmaps[Q]:b.image;if(H!==null)se=H.max.x-H.min.x,me=H.max.y-H.min.y,fe=H.isBox3?H.max.z-H.min.z:1,Re=H.min.x,Le=H.min.y,be=H.isBox3?H.min.z:0;else{const Ot=Math.pow(2,-I);se=Math.floor(Ze.width*Ot),me=Math.floor(Ze.height*Ot),b.isDataArrayTexture?fe=Ze.depth:b.isData3DTexture?fe=Math.floor(Ze.depth*Ot):fe=1,Re=0,Le=0,be=0}z!==null?(ke=z.x,qe=z.y,at=z.z):(ke=0,qe=0,at=0);const Ye=Se.convert(D.format),we=Se.convert(D.type);let it;D.isData3DTexture?(Oe.setTexture3D(D,0),it=C.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Oe.setTexture2DArray(D,0),it=C.TEXTURE_2D_ARRAY):(Oe.setTexture2D(D,0),it=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,D.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,D.unpackAlignment);const ze=C.getParameter(C.UNPACK_ROW_LENGTH),Lt=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Hn=C.getParameter(C.UNPACK_SKIP_PIXELS),Pt=C.getParameter(C.UNPACK_SKIP_ROWS),ti=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Ze.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ze.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Re),C.pixelStorei(C.UNPACK_SKIP_ROWS,Le),C.pixelStorei(C.UNPACK_SKIP_IMAGES,be);const rt=b.isDataArrayTexture||b.isData3DTexture,Nt=D.isDataArrayTexture||D.isData3DTexture;if(b.isDepthTexture){const Ot=ve.get(b),xt=ve.get(D),St=ve.get(Ot.__renderTarget),Ji=ve.get(xt.__renderTarget);_e.bindFramebuffer(C.READ_FRAMEBUFFER,St.__webglFramebuffer),_e.bindFramebuffer(C.DRAW_FRAMEBUFFER,Ji.__webglFramebuffer);for(let Sn=0;Sn<fe;Sn++)rt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ve.get(b).__webglTexture,I,be+Sn),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ve.get(D).__webglTexture,Q,at+Sn)),C.blitFramebuffer(Re,Le,se,me,ke,qe,se,me,C.DEPTH_BUFFER_BIT,C.NEAREST);_e.bindFramebuffer(C.READ_FRAMEBUFFER,null),_e.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(I!==0||b.isRenderTargetTexture||ve.has(b)){const Ot=ve.get(b),xt=ve.get(D);_e.bindFramebuffer(C.READ_FRAMEBUFFER,Ac),_e.bindFramebuffer(C.DRAW_FRAMEBUFFER,yc);for(let St=0;St<fe;St++)rt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ot.__webglTexture,I,be+St):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ot.__webglTexture,I),Nt?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,xt.__webglTexture,Q,at+St):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,xt.__webglTexture,Q),I!==0?C.blitFramebuffer(Re,Le,se,me,ke,qe,se,me,C.COLOR_BUFFER_BIT,C.NEAREST):Nt?C.copyTexSubImage3D(it,Q,ke,qe,at+St,Re,Le,se,me):C.copyTexSubImage2D(it,Q,ke,qe,Re,Le,se,me);_e.bindFramebuffer(C.READ_FRAMEBUFFER,null),_e.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Nt?b.isDataTexture||b.isData3DTexture?C.texSubImage3D(it,Q,ke,qe,at,se,me,fe,Ye,we,Ze.data):D.isCompressedArrayTexture?C.compressedTexSubImage3D(it,Q,ke,qe,at,se,me,fe,Ye,Ze.data):C.texSubImage3D(it,Q,ke,qe,at,se,me,fe,Ye,we,Ze):b.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,Q,ke,qe,se,me,Ye,we,Ze.data):b.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,Q,ke,qe,Ze.width,Ze.height,Ye,Ze.data):C.texSubImage2D(C.TEXTURE_2D,Q,ke,qe,se,me,Ye,we,Ze);C.pixelStorei(C.UNPACK_ROW_LENGTH,ze),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Lt),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Hn),C.pixelStorei(C.UNPACK_SKIP_ROWS,Pt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,ti),Q===0&&D.generateMipmaps&&C.generateMipmap(it),_e.unbindTexture()},this.initRenderTarget=function(b){ve.get(b).__webglFramebuffer===void 0&&Oe.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Oe.setTextureCube(b,0):b.isData3DTexture?Oe.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Oe.setTexture2DArray(b,0):Oe.setTexture2D(b,0),_e.unbindTexture()},this.resetState=function(){R=0,A=0,P=null,_e.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ro}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const n=this.getContext();n.drawingBufferColorSpace=st._getDrawingBufferColorSpace(t),n.unpackColorSpace=st._getUnpackColorSpace()}}const ft=(e,t,n)=>Math.max(t,Math.min(n,e)),$e=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z);function wi(e,t,n){return((n.x-e.x)*Math.sin(t)-(n.z-e.z)*Math.cos(t))/Math.max(.001,$e(e,n))}const bt={x:0,z:-2.3,w:1.72,d:.36},ei=[-1,1].map(e=>({x:e*3,z:bt.z,w:1.28,d:.52})),Zs=[-1,1].flatMap(e=>[{x:-8.8*e,z:-4.5*e,w:.32,d:2.7},{x:8.9*e,z:-4.8*e,w:.1,d:2.25}]),ro=[...ei,...Zs],oo=[{...bt,w:4.28,d:.52},...Zs];function Kh(e,t,n){return Math.abs(e.x-t.x)<t.w+n&&Math.abs(e.z-t.z)<t.d+n}function qh(e,t,n,i){let o=0,r=1;for(const a of["x","z"]){const s=t[a]-e[a],l=n[a]-e[a],c=(a==="x"?n.w:n.d)+i;if(Math.abs(s)<1e-5){if(Math.abs(l)>=c)return!1}else{const f=l/s,u=c/Math.abs(s);if(o=Math.max(o,f-u),r=Math.min(r,f+u),o>=r)return!1}}return!0}function vt(e,t,n,i=0){return!(n?ro:oo).some(o=>qh(e,t,o,i))}function Tt(e,t,n,i,o=.32){let r=!1;for(const a of["x","z"]){const s=a==="x"?t:n;if(s===0)continue;const l=a==="x"?10:11,c=e[a]+s;e[a]=ft(c,-l,l),e[a]!==c&&(r=!0);for(const f of i?ro:oo){if(!Kh(e,f,o))continue;const u=a==="x"?f.w:f.d;e[a]=f[a]-Math.sign(s)*(u+o+1e-5),r=!0}}return r}function Na(e,t,n){return Math.abs(e.x+t)<bt.w-.32&&Math.abs(e.z+n-bt.z)<ei[0].d+.32}function Oa(e){const t=[];for(const i of e?ro:oo)for(const o of[-1,1])for(const r of[-1,1])t.push({x:i.x+o*(i.w+.47),z:i.z+r*(i.d+.47)});const n=t.map(i=>t.map(o=>vt(i,o,e,.31)?$e(i,o):1/0));for(let i=0;i<t.length;i++)for(const o of n)for(let r=0;r<t.length;r++)o[r]=Math.min(o[r],o[i]+n[i][r]);return{corners:t,costs:n}}const Yh=[Oa(!1),Oa(!0)];function jh(e,t,n){if(vt(e,t,n,.31))return t;const{corners:i,costs:o}=Yh[Number(n)];let r=1/0,a=t;for(const[s,l]of i.entries()){if(!vt(t,l,n,.31))continue;const c=$e(t,l);for(const[f,u]of i.entries()){const p=$e(e,u)+o[f][s]+c;p<r&&$e(e,u)>.025&&vt(e,u,n,.31)&&(r=p,a=u)}}return a}const jn=1/120,Nn=.82,Fa=[0,1,2,3,4,5],Vr=[{hp:3,speed:7.5,reach:1.7,range:2.12,arc:.8,cue:"wind"},{hp:3,speed:8.6,reach:1.46,range:1.85,arc:.8,cue:"jars"},{hp:5,speed:4.7,reach:6.5,range:2.12,arc:-1,cue:"brace"},{hp:5,speed:5.6,reach:1.74,range:2.28,arc:.88,cue:"wrench"},{hp:3,speed:7.5,reach:1.58,range:1.96,arc:.86,cue:"feint"},{hp:4,speed:5.1,reach:2.92,range:3.42,arc:.26,cue:"fish"}];function Cn(e,t,n=0,i=1){const o=Math.min(1.6,(i-1)*.16),r=Vr[n],a=[Math.max(.39,.78-(i-1)*.037),.43-o*.06,.73,.87-o*.07,.65-o*.05,.76-o*.07];return{x:e,z:t,phase:"approach",timer:0,hp:r.hp+Math.min(3,Math.floor(i/4)),walk:0,moving:!1,dx:0,dz:0,role:n,speed:r.speed+o,warning:a[n],retreat:0,rush:0,rammed:new Set,second:!1,hand:0,readUntil:0,last:-2,force:0,launched:!1,angle:0,flinch:0}}function ao(e){return e.kind==="teeth"||e.teeth===!0}const $h={jab:{contact:.09,end:.31},cross:{contact:.16,end:.5},lid:{contact:.13,end:.53},bat:{contact:.295,end:.94},axe:{contact:.405,end:1.14}},dn={hook:{hand:-1,contact:.145,end:.4,buffer:.16,height:1.46,reach:1.75,arc:.47},upper:{hand:1,contact:.185,end:.46,buffer:.13,height:1.53,reach:1.82,arc:.9},hammer:{hand:1,contact:.24,end:.59,buffer:.09,height:1.72,reach:2.08,arc:.82},execute:{hand:1,contact:.245,end:.6,buffer:.36,height:1.04,reach:1.86,arc:.88}};function Ba(e,t){const n=e.move?dn[e.move].height:e.hand===1&&e.weapon!=="bat"?1.59:1.19;return{x:t.x,y:n,z:t.z}}function ka(e){return e.role===3&&e.phase==="wind"}function Zh(e){return e.weapon==="lid"?0:e.weapon==="axe"?5:e.weapon==="bat"&&e.move==="hammer"?3:e.move||e.hand===1?2:1}function Qh(e,t,n){if(!(e.weapon||n-t.last>.78)){if(t.hand===1&&e.move==="hook")return{power:3,bonus:50,name:"БОКОВОЙ"};if(!(t.hand!==-1||e.hand!==1)){if(e.move==="upper")return{power:4,bonus:t.lastMove==="hook"?65:55,name:"СНИЗУ"};if(e.move==="hammer")return{power:4,bonus:60,name:"МОЛОТ"};if(!e.move)return{power:3,bonus:40,name:"ДВОЙКА"}}}}function Jh(e,t){return e.weapon==="axe"?"split":e.weapon==="bat"?"crush":e.move==="execute"?"behead":e.move==="hammer"?t?"crush":"kneel":t?"launch":"fall"}const Ga=1.36,Ha=["bat","lid","axe"],e0=2.35,Ln=[[-6.3,-10.7],[6.3,-10.7],[-5.6,10.5],[5.6,10.5],[-9.6,0],[9.6,0]],t0={4:[0,1,2,4],5:[0,3,5,4,2]},Qs=5,ui=14,Ni=20;function pr(e,t=Qs){const n=(ui-t)/Ni,i=(ui+t)*n/2;return e>i?n+(e-i)/ui:(Math.sqrt(t**2+2*Ni*Math.max(e,0))-t)/Ni}class so{player={x:0,z:4,yaw:0,pitch:-.12,hp:100,walk:0};enemies=[{...Cn(...Ln[0]),flank:{x:0,z:bt.z+.92,until:1.4}}];events=[];state="play";time=0;freeze=0;damage=0;attack=null;queued=0;score=0;wave=1;cleared=0;nextWave=0;nextAttack=0;reserves=0;broken=!1;smashTime=0;drops=[];corpses=[];deaths=0;right=null;shield=!1;guard=!1;parryUntil=0;guardReady=0;slip=0;side=0;footworkReady=0;counter=0;feedback="";until=0;bursts=[];emit(t,n=this.player){this.events.push({cue:t,x:n.x,z:n.z})}notify(t,n=.7){this.feedback=t,this.until=this.time+n}burst(t,n,i,o=this.player.yaw,r){const a={x:t.x,z:t.z,y:n,kind:i,angle:o,age:0,role:t.role??0};return r&&(a.death=r),this.bursts.push(a),a}block(t){if(!t){this.guard=!1;return}this.state!=="play"||this.guard||this.slip>0||this.attack?.weapon||this.attack?.move||(this.attack=null,this.queued=0,this.guard=!0,this.parryUntil=this.time>=this.guardReady?this.time+.19:0,this.guardReady=this.time+.36)}dodge(t){this.state!=="play"||this.time<this.footworkReady||this.attack?.weapon||this.attack?.move||(this.guard=!1,this.attack=null,this.queued=0,this.side=t,this.slip=.32,this.footworkReady=this.time+.79,this.emit("dodge"))}punch(t){this.startStrike(t)}special(t){this.startStrike(dn[t].hand,t)}accepts(t){if(this.state!=="play"||this.slip>.18||this.queued)return!1;const n=this.attack;return n?t==="execute"&&(n.move===t||n.age<n.contact)?!1:n.end-n.age<=(t?dn[t].buffer:.135):!0}finisherTarget(t){const n=this.targets(this.right,"execute"),i=t??n[0];if(!(!i||t&&!n.includes(t))&&!(this.attack&&this.attack.end-this.attack.age>=i.timer))return i}canFinish(){return this.enemies.some(t=>t.finishable)&&this.accepts("execute")&&!!this.finisherTarget()}startStrike(t,n,i){if(!this.accepts(n))return;const o=n&&dn[n],r=t===1?this.right:this.shield?"lid":null;if(n==="execute"){if(i=this.finisherTarget(i),!i){this.notify("V  •  Вплотную к оглушённому");return}this.attack||(i.timer=Math.max(i.timer,dn.execute.contact+jn))}if(this.attack){this.queued=n?{move:n,target:i}:t;return}const{contact:a,end:s}=o??$h[r??(t===1?"cross":"jab")];this.guard=!1,this.attack={hand:t,move:n,target:i,age:0,contact:a,end:s,weapon:r,hit:!1},this.emit(n??(r==="bat"?"flurry":"swing"))}nearest(){let t;for(const n of this.drops)n.item==="lid"&&this.shield||n.item===this.right||n.flying||n.y>.35||$e(n,this.player)>e0||!vt(this.player,n,this.broken)||(!t||$e(this.player,n)<$e(this.player,t))&&(t=n);return t}drop(t,n,i,o,r=!1){const a={item:t,x:n.x,z:n.z,y:1.04,vx:Math.sin(i)*o,vz:-Math.cos(i)*o,vy:r?1.75:2.85,flying:r,spin:i};if(this.drops.push(a),this.drops.length>30){const s=this.drops.findIndex(l=>!l.flying&&l.y===0);this.drops.splice(Math.max(0,s),1)}return a}pickup(){if(this.state!=="play"||this.attack)return;const t=this.nearest();if(!t){this.notify("Подойди ближе");return}this.drops.splice(this.drops.indexOf(t),1),t.item==="lid"?this.shield=!0:(this.right&&this.drop(this.right,this.player,this.player.yaw-.84,1.7),this.right=t.item),this.emit("pick"),this.notify(t.item==="lid"?"ЛКМ  ·  толчок     F  ·  сбросить":t.item==="bat"?"ПКМ  ·  по дуге     Q  ·  бросить":"ПКМ  ·  рубить     Q  ·  бросить",1.45)}discard(t=!1){this.state!=="play"||this.attack||(t&&this.shield?(this.shield=!1,this.drop("lid",this.player,this.player.yaw-1.3,1.84),this.emit("drop")):!t&&this.right?(this.drop(this.right,this.player,this.player.yaw,14,!0),this.right=null,this.emit("throw")):this.notify("Рука пуста"))}hurt(t,n,i,o,r,a=0,s){if(t.hp<=0)return;t.rush=t.retreat=0,t.second=!1,t.finishable&&(this.until=0),t.finishable=!1,t.rammed.clear(),t.flank=null,t.hp-=n;const l=t.hp<=0;this.score+=10*n+(l?100:0),this.freeze=Math.max(this.freeze,i?.096:.045),this.emit(i?"heavy":"hit",t);const c=s?.y??(r?1.599:1.21);l&&(t.death=s?.death??(i?"launch":"fall"));const f=i&&r&&!l?"teeth":"blood",u=this.burst(t,c,f,o,t.death);if(l&&i&&r&&(u.teeth=!0),t.flinch=.2,l){t.phase="down",t.timer=Nn,t.launched=i&&t.death!=="behead",t.force=t.death==="kneel"?0:t.launched?17:4.7,t.angle=o;const p=Ha[this.deaths++%Ha.length];if(t.role===0){const h=this.drop("bat",t,o+Math.PI*.53,1.1);Tt(h,Math.cos(o)*.24,Math.sin(o)*.24,this.broken,.07),h.spin=-1.03}if(p!=="bat"||t.role!==0){const h=p==="bat"?t.role===1?"lid":"axe":p;if(t.death==="kneel"&&h==="lid"){const _=this.drop(h,t,o+Math.PI*.46,1.9);Tt(_,Math.cos(o)*.34,Math.sin(o)*.34,this.broken,.07),_.y=.54,_.vy=1.7}else this.drop(h,t,o-Math.PI*.46,1.15)}}else t.phase="stun",t.timer=i?.47:.28,t.force=a||(i?11:0),t.angle=o}targets(t,n=this.attack?.move){const i=this.player,o=t==="bat",r=t==="axe",a=t==="lid",s=!t&&this.counter>this.time,l=n&&dn[n],c=o?3.04:r?2.45:s?2.3:1.85,f=n==="hammer"&&(o||r)?c:l?.reach??c,u=n==="execute"?0:o?Ga:r?1.12:0,p=l?.arc??(o?.35:a?.45:.76),h=n==="hook"?i.yaw-.36:i.yaw;return this.enemies.filter(_=>{const g=$e(_,i);return _.hp>0&&g<=f&&g>=u&&(n!=="execute"||_.phase==="stun"&&_.finishable&&_.timer>0)&&(!this.attack?.target||this.attack.target===_)&&wi(i,h,_)>p&&Math.abs(i.pitch)<.66&&vt(i,_,this.broken)}).sort((_,g)=>wi(i,i.yaw,g)-wi(i,i.yaw,_)||$e(i,_)-$e(i,g))}deflect(t){t.last=-2,this.emit("clang",t),this.burst(t,1.45,"spark"),this.notify("КЛЮЧ  •  X снизу")}openFinisher(t,n){t.phase="stun",t.second=!1,t.timer=n,t.force=0,t.finishable=!0}connect(t){const{hand:n,weapon:i,move:o}=t,r=i==="bat",a=i==="axe",s=i==="lid",l=o==="execute",c=o==="hook"?2:!o&&(r||s)?1/0:1;t.aim=void 0;for(const[f,u]of this.targets(i,o).entries()){if(f>=c)break;const p=!i&&!l&&this.counter>this.time;if((!o||!t.aim)&&(t.aim=Ba(t,u)),t.hit=!0,ka(u)&&o!=="upper"&&!p){this.deflect(u);continue}if(!l&&(!i||o)&&!p&&n===u.hand&&this.time<u.readUntil){this.emit("block",u),this.notify("Меняй руки"),this.burst(u,1.3,"spark"),u.readUntil=this.time+.72,u.last=-2;continue}const h=!p&&f===0?Qh(t,u,this.time):void 0,_=l?u.hp:p?5:h?.power??Zh(t),g=l||p||!!h||a||n===1&&_>=u.hp&&o!=="hammer",m=o==="hook"?Math.atan2(u.x-this.player.x,this.player.z-u.z)+.68:this.player.yaw,d=s?7:r?5.8:o==="hook"&&!g?2.6:0,v=!r&&(n===1||o==="hook");if(this.hurt(u,_,g,m,v,d,{death:Jh(t,g),y:o?dn[o].height:void 0}),u.hand=i&&!o?0:n,u.readUntil=this.time+.72,u.lastMove=o,u.last=i?-2:this.time,l?(this.counter=0,this.score+=100,this.notify("КАЗНЬ   +100")):p?(this.counter=0,this.notify("КОНТРУДАР   +75"),this.score+=75):h&&(this.notify(`${h.name}   +${h.bonus}`),this.score+=h.bonus),o==="hammer"&&u.hp>0){this.openFinisher(u,1.12);const x=p?"КОНТРУДАР +75":h?`МОЛОТ +${h.bonus}`:"ОГЛУШЁН";this.notify(`${x}  •  V добить`,u.timer)}}t.hit||(this.emit("miss"),r&&!l&&this.enemies.some(f=>f.hp>0&&$e(f,this.player)<Ga)&&this.notify("Слишком близко   •   Q  бросить",1))}updateLoot(t){for(const n of this.drops){if(n.y<=0)continue;const i=Math.atan2(n.vx,-n.vz);if(Tt(n,n.vx*t,n.vz*t,this.broken,.07)&&(n.flying=!1,n.vx=0,n.vz=0),n.y+=n.vy*t,n.vy-=14*t,n.spin+=t*11,n.y<=0&&(n.y=0,n.flying=!1,this.emit("drop",n)),!n.flying)continue;const o=this.enemies.find(r=>r.hp>0&&$e(r,n)<.61&&vt(r,n,this.broken));o&&(ka(o)?this.deflect(o):this.hurt(o,n.item==="axe"?4:2,!0,i,!1,5,{death:n.item==="axe"?"split":"crush"}),n.flying=!1,n.vx=0,n.vz=0,n.vy=1.15)}}incoming(t,n,i,o){const r=this.player;t.phase="contact",t.timer=.115;const a=wi(r,r.yaw,t)>(this.shield?.03:.34),{arc:s,range:l}=Vr[t.role],c=t.role!==2&&i*t.dx+o*t.dz<s;if(t.role===3&&this.emit("chop",t),t.role===5&&this.emit("whip",t),c||n>l||t.role===5&&n<1.65||!vt(r,t,this.broken)){this.emit("miss",t);return}if(this.slip>.025&&this.slip<.306&&a){this.counter=this.time+.59,this.emit("miss",t),this.notify("УКЛОН   •   Ответь сейчас");return}t.rush=0,t.rammed.clear();let f=Math.min(40,25+Math.floor((this.wave-1)*1.6));if((t.role===2||t.role===3)&&(f+=10),t.role===4&&(f=Math.round(f*(t.second?.85:.45))),this.guard&&a){if(this.emit(this.shield?"clang":"block",t),this.burst(t,1.44,"spark"),this.parryUntil>this.time){this.counter=this.time+.66,this.parryUntil=0,this.openFinisher(t,.8),this.emit("parry",t),this.freeze=Math.max(this.freeze,.064),this.notify("ПАРИРОВАНИЕ  •  ПКМ или V в упор",t.timer);return}f=this.shield?0:5,this.notify(this.shield?"ЩИТ":"БЛОК   −5")}else this.attack=null,this.queued=0,t.role===1&&this.emit("smack",t),t.role===2&&this.emit("crash",t),this.emit("hurt",t),this.damage=.38;r.hp=Math.max(0,r.hp-f),r.hp||(this.state="lost",this.emit("lose"))}breakBench(t){this.broken=!0,this.smashTime=this.time,this.score+=80,this.burst(bt,.57,"wood",t),this.emit("crack",bt),this.notify("ПРОЛОМ   +80")}scatter(t,n,i){const o=Math.sin(i),r=-Math.cos(i);for(const a of this.enemies)if(!(a===t||a.hp<=0||t.rammed.has(a)||$e(t,a)>.96||(a.x-t.x)*o+(a.z-t.z)*r<=0||!vt(t,a,this.broken)))if(this.hurt(a,t.rush?3:2,!0,i,!1,n*.85),t.rush)t.rammed.add(a);else{t.force*=.27;break}}push(t,n){const{x:i,z:o}=t,r=Math.sin(t.angle)*t.force*n,a=-Math.cos(t.angle)*t.force*n;if(!this.broken&&t.force>5&&Na(t,r,a)&&this.breakBench(t.angle),Tt(t,r,a,this.broken)){const s=Math.hypot(t.x===i+r?0:r,t.z===o+a?0:a);t.hp>0&&s>8*n&&(this.emit("wall",t),this.hurt(t,2,!0,t.angle,!1,0,{death:"crush"}),t.hp>0&&(this.openFinisher(t,.9),this.notify("У СТЕНЫ  •  V добить",t.timer))),t.force=0}t.force>8&&this.scatter(t,t.force,t.angle),t.force=Math.max(0,t.force-18*n)}charge(t,n){if(t.rush+=n,t.rush<=0){t.timer=pr($e(t,this.player)-1.04)-t.rush;return}t.rush<=n&&this.emit("rush",t);const i=Math.min(ui,Qs+Ni*t.rush),o=i*n,r=t.dx*o,a=t.dz*o,s=Math.atan2(t.dx,-t.dz),l=!this.broken&&Na(t,r,a);if(Tt(t,r,a,this.broken)){l&&this.breakBench(s),this.openFinisher(t,1.65),t.rush=0,t.rammed.clear(),t.flinch=.2,this.emit("crash",t),this.burst(t,1.53,"spark",s),this.notify("Оглушён  •  V в упор",1);return}if(this.scatter(t,16,s),t.phase==="contact"){t.timer=.115;return}const c=this.player.x-t.x,f=this.player.z-t.z,u=c*t.dx+f*t.dz,p=Math.hypot(c,f);t.timer=pr(p-1.04,i),u<=0?(t.phase="contact",this.emit("miss",t)):Math.abs(c*t.dz-f*t.dx)<.61&&p<=1.04&&this.incoming(t,p,c/p,f/p)}approach(t,n,i,o,r){const a=this.player;if(t.retreat>0){t.retreat=Math.max(0,t.retreat-n),Tt(t,-t.dx*n*7,-t.dz*n*7,this.broken);return}t.role===0&&t.flank&&(Math.abs(a.x)>1.7||a.z<t.flank.z||$e(t,t.flank)<.01||this.time>=t.flank.until)&&(t.flank=null);const s=t.role===0&&t.flank,l=t.role===2,{reach:c,cue:f}=Vr[t.role];if(!s&&i<=c&&vt(t,a,this.broken,l?.32:0)){if(this.time>=this.nextAttack){const g=t.warning+(l?pr(i-1.04):0);this.nextAttack=this.time+Math.max(.31,g-.16)+(t.role===4?.43:0),this.emit(f,t),t.second=!1,Object.assign(t,{phase:"wind",timer:g,dx:o,dz:r}),t.role===3&&this.notify("КЛЮЧ  •  X снизу",g),t.role===4&&this.notify("ФИНТ  •  Жди двойку",g),t.role===5&&this.notify("РЫБА  •  Шагни вплотную",g),l&&(t.rush=-t.warning,this.notify("ТАРАН   •   Уйди с линии",g))}return}if(t.role===1){if(t.flank===void 0&&i<=5.3&&vt(t,a,this.broken,.32)){const g=Math.sign(t.x-a.x||1)*2.45,m={x:a.x-o*1.35+r*g,z:a.z-r*1.35-o*g,until:this.time+.75};t.flank=i>2.4&&Math.abs(m.x)<10&&Math.abs(m.z)<11&&vt(t,m,this.broken,.32)&&vt(m,a,this.broken,.32)?m:null}t.flank&&(this.time>=t.flank.until||$e(t,t.flank)<.1||$e(a,t.flank)>4)&&(t.flank=null)}const u=jh(t,t.flank??a,this.broken),p=i<3.2&&t.role===0,h=s?ui:p?t.speed*(this.wave===1?.53:.62):t.speed,_=Math.min(1,h*n/Math.max(.001,$e(t,u)));Tt(t,(u.x-t.x)*_,(u.z-t.z)*_,this.broken)}feint(t,n){t.timer<=.3&&t.timer+n>.3&&this.emit("glove",t);const i=t.timer>t.warning-.18?-2.5:t.timer<=.3&&t.timer>.1?2.7:0;i&&Tt(t,t.dx*i*n,t.dz*i*n,this.broken)}advance(t,n){if(t.force>0&&this.push(t,n),t.flinch=Math.max(0,t.flinch-n),t.timer-=n,t.rush>0){this.charge(t,n);return}const i=this.player;let o=$e(i,t);const r=(i.x-t.x)/(o||1),a=o===0?1:(i.z-t.z)/o;switch(t.hp>0&&o<1.04&&vt(t,i,this.broken)&&(Tt(i,r*(1.04-o),a*(1.04-o),this.broken),o=$e(i,t),!t.rush&&o<1.04&&Tt(t,-r*(1.04-o),-a*(1.04-o),this.broken)),t.phase){case"approach":this.approach(t,n,o,r,a);break;case"wind":t.role===2?this.charge(t,n):t.timer<=0?this.incoming(t,o,r,a):t.role===4&&!t.second&&this.feint(t,n);break;case"contact":if(t.timer<=0){if(t.role===4&&!t.second){Object.assign(t,{phase:"wind",second:!0,timer:.31,dx:r,dz:a}),this.emit("double",t),this.notify("ВТОРОЙ  •  Блок",t.timer);break}t.phase="follow",t.timer=.61,(t.role===1||t.role===5)&&(t.timer=.08,t.retreat=t.role===5?.44:.36,t.flank=void 0)}break;case"follow":case"stun":t.timer<=0&&(t.force=0,t.finishable=!1,t.phase="approach");break}}reinforce(){for(;this.enemies.length<9&&this.reserves;){const t=this.wave-this.reserves,n=t0[this.wave]?.[t]??Fa[t%Fa.length],i=n===2?9:5,o=t+Math.max(0,this.wave-3);let r;for(let a=0;a<Ln.length;a++){const[s,l]=Ln[(o+a)%Ln.length],c={x:s,z:l};if($e(this.player,c)>=i&&this.enemies.every(f=>$e(f,c)>=2.4)){r=c;break}}if(!r)return;this.enemies.push(Cn(r.x,r.z,n,this.wave)),this.reserves--}}spawn(){this.wave++,this.reserves=this.wave,this.reinforce(),this.notify(this.wave===2?"«Они со мной»":`ВОЛНА  ${this.wave}`,1.35)}waves(t){for(let n=this.enemies.length-1;n>=0;n--){const i=this.enemies[n];i.phase==="down"&&i.timer<=0&&(this.corpses.push({x:i.x,z:i.z,angle:i.angle,role:i.role,death:i.death}),this.enemies.splice(n,1))}this.reserves&&this.reinforce(),!this.enemies.length&&(this.nextWave?(this.nextWave-=t,this.nextWave<=0&&(this.nextWave=0,this.spawn())):(this.cleared=this.wave,this.nextWave=1.15,this.score+=this.wave*100,this.player.hp=Math.min(100,this.player.hp+15),this.emit("win")))}tick(t,n=0,i=0){if(this.state!=="play")return;for(const c of this.bursts)c.age+=t;for(;this.bursts.length&&this.bursts[0].age>1.3;)this.bursts.shift();if(this.freeze>0){this.freeze-=t;return}const o=this.player;this.time+=t,this.damage=Math.max(0,this.damage-t);const r=Math.sin(o.yaw),a=Math.cos(o.yaw),s=(this.guard?2.25:4.6)*t/Math.max(1,Math.hypot(n,i));if(this.slip>0){this.slip=Math.max(0,this.slip-t);const c=t*3.1*this.side*Math.sin(this.slip/.32*Math.PI);Tt(o,a*c,r*c,this.broken)}else if(n||i){Tt(o,(a*n+r*i)*s,(r*n-a*i)*s,this.broken);const c=Math.floor(o.walk/Math.PI);o.walk+=t*11,Math.floor(o.walk/Math.PI)!==c&&this.emit("step")}const l=this.attack;if(l){const c=l.age;if(l.age+=t,l.age<l.contact&&(!l.weapon||l.move)){const[f]=this.targets(l.weapon,l.move);l.aim=f?Ba(l,f):void 0}if(l.age>=l.contact&&c<l.contact&&this.connect(l),l.age>=l.end){this.attack=null;const f=this.queued;this.queued=0,typeof f=="object"?this.startStrike(dn[f.move].hand,f.move,f.target):f&&this.punch(f)}}this.updateLoot(t);for(const c of this.enemies){const{x:f,z:u}=c,p=c.phase==="approach";if(p)for(const m of this.enemies){if(c===m||m.hp<=0||m.rush>0)continue;const d=$e(c,m);if(d<.89&&vt(c,m,this.broken)){const v=(.89-d)*.48/(d||1);Tt(c,(c.x-m.x||(d===0?.1:0))*v,(c.z-m.z)*v,this.broken)}}this.advance(c,t);const h=Math.hypot(c.x-f,c.z-u),_=c.rush>0&&c.phase==="wind"&&c.timer>.13,g=c.role===4&&c.phase==="wind"&&!c.second;if(c.moving=h>t*.5&&(c.phase==="approach"&&p||_||g),c.moving&&(c.walk+=h*(2*Math.PI/3.2)),!o.hp)return}this.waves(t)}}const n0=new Map([["KeyZ","hook"],["KeyX","upper"],["KeyC","hammer"],["KeyV","execute"]]),Ri=[[3,"СЕМЁНЫЧ"],[4,"БОРИСЫЧ"],[5,"ТАМАРА"],[0,"БАНДИТ"],[1,"ЗИНА"],[2,"КАБАНОВ"]];class yt extends so{slot;constructor(t=0,n=null){if(super(),!Ri[t])throw RangeError("Нет такого соперника");this.slot=t,this.right=n,this.duel();const[i]=this.enemies;this.player.yaw=Math.atan2(i.x-this.player.x,this.player.z-i.z)}get name(){return Ri[this.slot][1]}duel(){const[t,n]=Ln[5],i=$e(this.player,{x:t,z:n})<9?Ln[4]:Ln[5];this.enemies=[Cn(i[0],i[1],Ri[this.slot][0])],this.notify(`${this.name}  •  Раунд ${this.wave}`,1.1)}spawn(){this.wave++,this.slot=(this.slot+1)%Ri.length,this.duel()}gear(){this.attack||this.state!=="play"||(this.right=this.right==="bat"?"axe":this.right==="axe"?null:"bat",this.emit("pick"),this.notify(this.right==="bat"?"БИТА":this.right==="axe"?"ТОПОР":"КУЛАКИ",.48))}}function tt(e){return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function Ct(e,t,n){const i=document.createElement("canvas");i.width=e,i.height=t;const o=i.getContext("2d");if(!o)throw Error("Не удалось создать текстуры");n(o);const r=new zl(i);return r.colorSpace=ln,r.anisotropy=1,r}function qi(e,t){const n=tt(427),i=e.getImageData(0,0,e.canvas.width,e.canvas.height),o=i.data;for(let r=0;r<o.length;r+=4){const a=(n()-.5)*t;o[r]+=a,o[r+1]+=a,o[r+2]+=a}e.putImageData(i,0,0)}function co(){return Ct(256,256,e=>{const t=e.createRadialGradient(128,128,0,128,128,128);for(const[n,i]of[[0,1],[.06,.81],[.18,.41],[.36,.2],[.6,.083],[1,0]])t.addColorStop(n,`rgba(255,255,255,${i})`);e.fillStyle=t,e.fillRect(0,0,256,256)})}function i0(e){const t=e.findLast(i=>ao(i)&&i.age>=.048&&i.age<.84);if(!t)return;const n=t.age-.048;return{b:t,alpha:Math.min(1,n/.028,(.84-t.age)/.46),slide:n**2*.083}}function r0(e){const t=document.createElement("canvas");t.width=1280,t.height=720;const{width:n,height:i}=t;t.hidden=!0,e.append(t);const o=t.getContext("2d");let r;return a=>{if(!o)return;const s=i0(a);if(t.hidden=!s,!s)return;const{b:l,alpha:c,slide:f}=s;if(t.style.opacity=String(c),t.style.transform=`translateY(${f*100}%)`,l===r)return;r=l,o.clearRect(0,0,n,i);const u=tt(l.x*323+l.z*567+l.angle*300|0);for(let p=0;p<8;p++){const h=p%4===0?1:-1,_=n/2+h*(365+u()*290),g=u()*i,m=Math.atan2(g-i/2,_-n/2);o.save(),o.translate(_,g),o.rotate(m);for(let d=0;d<47;d++){const v=u()**2,x=(u()-.47)*v*310,M=(u()-.5)*v*172,w=.69+(1-v)*u()**5*12;o.fillStyle=d%3===0?"#9c0614c7":"#4a0005df",o.beginPath(),o.ellipse(x,M,w*(1+v*4),w,0,0,2*Math.PI),o.fill(),w>4&&(o.fillStyle="#ffae9666",o.beginPath(),o.ellipse(x,M-w*.62,w*.42,1,-.2,0,2*Math.PI),o.fill())}o.restore()}}}const za="strelka.record.1",Ai=e=>Number.isSafeInteger(e)&&e>=0;function o0(e=()=>localStorage){let t={waves:0,score:0},n=!0,i=!1;try{const o=e().getItem(za);if(o){const r=JSON.parse(o);r&&Ai(r.waves)&&Ai(r.score)&&(t={waves:r.waves,score:r.score},i=!0)}}catch{n=!1}return{get value(){return t},get saved(){return n},get exists(){return i},update(o,r){if(!Ai(o)||!Ai(r)||i&&(o<t.waves||o===t.waves&&r<=t.score))return!1;t={waves:o,score:r},i=!0;try{e().setItem(za,JSON.stringify(t)),n=!0}catch{n=!1}return!0}}}function a0(){let e,t=!1;return{button(n){t=!!n,e=n&&{clientX:n.clientX,clientY:n.clientY}},edge(){t=!!e},move(n,i,o){const{movementX:r,movementY:a}=i;if(!r&&!a)return;const s=t&&e;t=!1,!((o||i.clientX===0&&i.clientY===0)&&s&&r===-s.clientX&&a===-s.clientY)&&(n.yaw+=r*.00235,n.pitch=ft(n.pitch-a*.00195,-1.13,.77))}}}function s0(e){const t=tt(3214),n=e.createBuffer(1,e.sampleRate*2,e.sampleRate),i=n.getChannelData(0);for(let l=0;l<i.length;l++)i[l]=t()*2-1;const o=e.createDynamicsCompressor();o.connect(e.destination);function r(l,c,f,u,p=0,h=!1){const _=e.currentTime+p,g=e.createGain(),m=e.createStereoPanner();if(m.pan.value=Math.min(1,Math.max(-1,u)),g.gain.setValueAtTime(1e-4,_),g.gain.linearRampToValueAtTime(c,_+.006),g.gain.exponentialRampToValueAtTime(1e-4,_+f),g.connect(m).connect(o),h){const d=e.createOscillator();d.frequency.setValueAtTime(l,_),d.frequency.exponentialRampToValueAtTime(l*.22,_+f*.6),d.connect(g),d.start(_),d.stop(_+f)}else{const d=e.createBufferSource(),v=e.createBiquadFilter();d.buffer=n,v.type="bandpass",v.frequency.setValueAtTime(l,_),v.frequency.exponentialRampToValueAtTime(l*.3,_+f),d.connect(v).connect(g),d.start(_,t()),d.stop(_+f)}}const a=e.createBufferSource(),s=e.createGain();return a.buffer=n,a.loop=!0,s.gain.value=.028,a.connect(s).connect(o),a.start(),(l,c)=>{switch(l){case"swing":case"miss":r(930,.49,.33,c);break;case"hook":r(310,.75,.22,c-.28,0,!0),r(750,.65,.19,c-.28),r(1450,.45,.11,c,.07);break;case"upper":r(147,.64,.27,c+.22,0,!0),r(480,.56,.24,c+.22),r(1900,.65,.13,c,.1);break;case"hammer":r(219,.63,.24,c+.22,0,!0),r(1350,.41,.26,c+.22),r(350,.79,.25,c,.14);break;case"execute":r(96,.64,.33,c,0,!0),r(740,.88,.23,c,.13);break;case"parry":case"clang":r(1620,.52,.79,c,0,!0),r(2360,.48,.58,c,.009,!0),r(2870,.76,.24,c);break;case"block":r(152,.68,.23,c,0,!0),r(430,.68,.18,c);break;case"pick":case"drop":r(524,.43,.22,c),r(380,.4,.19,c,.054,!0);break;case"throw":case"flurry":case"dodge":r(580,.79,.52,c),r(1170,.38,.45,c,.06);break;case"crack":for(let f=0;f<13;f++)r(210+t()*2160,.9,.13+t()*.42,c+t()-.5,t()**2*.37);r(135,.9,.48,c,0,!0);break;case"wind":r(280,.51,.27,c,0,!0),r(1060,.28,.16,c,.09,!0),r(330,.7,.54,c),r(670,.4,.32,c,.09);break;case"wrench":for(const f of[0,.051,.102])r(3700,.6,.08,c,f),r(1190,.42,.12,c,f,!0);r(695,.65,.58,c,.16,!0);break;case"chop":r(650,.92,.38,c),r(1760,.47,.35,c,.025,!0);break;case"feint":r(3100,.67,.21,c,0,!0),r(3300,.38,.17,c,.015,!0),r(1800,.51,.22,c,.11);break;case"glove":r(530,.68,.21,c),r(215,.58,.18,c,.035,!0);break;case"double":for(const f of[0,.085])r(260,.59,.12,c,f,!0),r(1570,.58,.14,c,f);break;case"fish":r(230,.6,.31,c,0,!0);for(let f=0;f<7;f++)r(900+t()*2100,.58,.13,c,f*.039);break;case"whip":r(4200,.95,.14,c),r(375,.7,.17,c,.017,!0),r(1150,.69,.56,c,.043);break;case"wall":r(115,.89,.64,c,0,!0),r(860,.72,.44,c,.083);break;case"jars":case"smack":{const f=l==="smack";f&&r(265,.72,.27,c,0,!0);for(let u=0;u<5;u++){const p=u*(f?.017:.052);r(2100+t()*2500,.44,.09,c,p,!0),r(4700,.52,.115,c,p)}break}case"brace":for(const f of[0,.23])r(112,.76,.42,c,f,!0),r(670,.62,.39,c,f);break;case"rush":r(480,.93,.82,c),r(130,.72,.33,c,0,!0);break;case"crash":r(98,.97,.76,c,0,!0),r(980,.85,.39,c),r(560,.49,.5,c,.09,!0);break;case"step":r(184,.4,.26,c),r(3500,.13,.19,c,.034);break;case"hit":case"heavy":case"hurt":{const f=l==="heavy";if(r(f?132:188,.9,f?.5:.27,c,0,!0),r(2200,.81,.19,c),r(442,.93,.34,c,.026),f)for(let u=0;u<7;u++)r(1400+t()*3100,.38,.16,c+t()-.5,.04+t()*.24);break}case"lose":r(119,.71,1.7,0,0,!0);break;case"win":r(890,.27,1.2,0);break}}}const Va="strelka.music",hr=.32,c0=12.76;function l0(e,t=()=>localStorage){let n=!0;try{n=t().getItem(Va)!=="off"}catch{}let i=!1,o="waiting",r,a;e(n,o);function s(){if(!r)return;const c=r.context.currentTime;r.gain.cancelScheduledValues(c),r.gain.setTargetAtTime(n&&i?hr:0,c,i?.018:.09)}async function l(c,f){try{const u=await fetch(f);if(!u.ok)throw Error("Нет записи");const p=await c.decodeAudioData(await u.arrayBuffer()),h=c.createBufferSource();h.buffer=p,h.loop=!0,r=c.createGain(),r.gain.value=0,h.connect(r).connect(c.destination),h.start(c.currentTime,c0),o="ready",s()}catch{o="unavailable",r=void 0}e(n,o)}return{play(c,f){return i=!0,s(),a??=l(c,f),a},end(){i=!1,s()},toggle(){n=!n,s(),e(n,o);try{t().setItem(Va,n?"on":"off")}catch{}},duck(c){if(!n||!i||!r||!["wind","brace","rush","jars","heavy","parry","crash","wrench","feint","double","fish"].includes(c))return;const f=r.context.currentTime;r.gain.cancelScheduledValues(f),r.gain.setTargetAtTime(hr*.44,f,.009),r.gain.setTargetAtTime(hr,f+.16,.12)}}}const f0=""+new URL("yard-Cb_djsNP.ogg",import.meta.url).href,u0=new URL("kaban-actions-CgkUA-o9.webp",import.meta.url).href,d0=new URL("kaban-down-DwI6p2EC.webp",import.meta.url).href,p0=new URL("kaban-run-Dr_3RtqM.webp",import.meta.url).href,h0=new URL("red-contact-DPFcgo8n.webp",import.meta.url).href,m0=new URL("red-down-D9NmyKSE.webp",import.meta.url).href,g0=new URL("red-hit-CcP2MNy5.webp",import.meta.url).href,_0=new URL("red-run-D38W7HdB.webp",import.meta.url).href,v0=new URL("red-wind-Bz7IJB24.webp",import.meta.url).href,M0=new URL("zina-actions-Dq1wZLX6.webp",import.meta.url).href,x0=new URL("zina-run-B7kEQnnY.webp",import.meta.url).href,S0=new URL("kaban-mid-actions-BL7gUI_Z.webp",import.meta.url).href,E0=new URL("kaban-mid-run-CpPdJTir.webp",import.meta.url).href,T0=new URL("red-mid-actions-CLgLY7bf.webp",import.meta.url).href,b0=new URL("red-mid-run-BShp8Jp-.webp",import.meta.url).href,w0=new URL("zina-mid-actions-BnElc53n.webp",import.meta.url).href,R0=new URL("zina-mid-run-DmXBEZTw.webp",import.meta.url).href,A0=new URL("coach-counter-C-XwPrMS.webp",import.meta.url).href,y0=new URL("coach-finish--a6Tzhjj.webp",import.meta.url).href,C0=new URL("coach-keys-By1jmdU0.webp",import.meta.url).href,L0=new URL("coach-mid-BV3ChZm3.webp",import.meta.url).href,P0=new URL("coach-run-e0VgjwNE.webp",import.meta.url).href,U0=new URL("fish-finish-B25XCeRs.webp",import.meta.url).href,D0=new URL("fish-keys-DVxmlbYw.webp",import.meta.url).href,I0=new URL("fish-run-wkVh01HR.webp",import.meta.url).href,N0=new URL("welder-finish-DJwj8_59.webp",import.meta.url).href,O0=new URL("welder-keys-0kWd5MWS.webp",import.meta.url).href,F0=new URL("welder-mid-DF7AvkT0.webp",import.meta.url).href,B0=new URL("welder-run-kJV_kgnn.webp",import.meta.url).href;function k0(e){const t=new ne,n=new ne;return e.onBeforeCompile=i=>{i.uniforms.leftLight={value:t},i.uniforms.rightLight={value:n},i.fragmentShader=`uniform vec3 leftLight, rightLight;
`+i.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
      vec2 edgeStep=vec2(4.,2.)/vec2(textureSize(map,0));
      vec2 otherStep=vec2(-edgeStep.x,edgeStep.y);
      float rimLeft=1.-texture2D(map,vMapUv+otherStep).a;
      float rimRight=1.-texture2D(map,vMapUv+edgeStep).a;
      diffuseColor.rgb += rimLeft*leftLight + rimRight*rightLight;`)},(i,o,r,a)=>{const s=-3.89-i.x,l=-16.35-i.z,c=s*Math.cos(o)-l*Math.sin(o),f=(1-a)*ft(16/Math.max(1,Math.hypot(s,l)),.45,1.35),u=.5+.5*Math.sin(8*r),p=ft(c/5,-1,1),h=(.18+.36*u)*f,_=(.08+.22*(1-u))*f;t.set(.12,.46,1).multiplyScalar(h*(1-.45*p)),n.set(1,.17,.055).multiplyScalar(_*(1+.45*p))}}class Mt{positions=[];uv=[];colors=[];indices=[];quad(t,n,i,o,r=0,a=0,s=1,l=1,c=[1,1,1],f=r,u=s){const p=this.positions.length/3;this.positions.push(...t,...n,...i,...o),this.uv.push(r,1-a,s,1-a,u,1-l,f,1-l);for(let h=0;h<4;h++)this.colors.push(...c);this.indices.push(p,p+1,p+2,p,p+2,p+3)}add(t,n,i={}){const o=new Mn;o.setIndex(this.indices),o.setAttribute("position",new $t(this.positions,3)),o.setAttribute("uv",new $t(this.uv,2)),o.setAttribute("color",new $t(this.colors,3));const r=new At({map:n,vertexColors:!0,side:Rt,forceSinglePass:!0,...i}),a=new lt(o,r);return t.add(a),a}lit(t,n,i){const{material:o}=this.add(t,n);o.customProgramCacheKey=()=>i,o.onBeforeCompile=r=>{const a=`#include <common>
varying vec3 place;`;r.vertexShader=r.vertexShader.replace("#include <common>",a).replace("#include <begin_vertex>",`#include <begin_vertex>
place = position;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",a).replace("#include <color_fragment>",`#include <color_fragment>
${i}`)}}}function G0(e,t){const n=new fn,i=new rn(.5,.5,1,8),o=new rn(.5,.5,1,5,1,!0),r=new Map,a=new Jt,s=new ne(0,1,0);function l(h,_){a.updateMatrix(),r.has(h)||r.set(h,[]),r.get(h)?.push({matrix:a.matrix.clone(),color:new De(_)})}function c(h,_,g,m,d,v,x,M=0){a.position.set(h,_,g),a.scale.set(m,d,v),a.rotation.set(0,M,0),l(n,x)}function f(h,_,g,m){const d=new ne(..._).sub(new ne(...h));a.position.set(...h).addScaledVector(d,.5),a.scale.set(g,d.length(),g),a.quaternion.setFromUnitVectors(s,d.normalize()),l(g<.075&&a.scale.y>.1?o:i,m)}function u(h,_,g,m,d,v){f([h,g,_],[h,m,_],d,v)}function p(){const h=new It({uniforms:{grain:{value:t},...ws.clone(re.fog)},fog:!0,vertexShader:`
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
          float grit=texture2D(grain,uv*.37).r;
          float rust=texture2D(grain,uv*.061).r;
          vec3 metal=mix(tint,vec3(.14,.043,.018),sheen*(1.-smoothstep(.146,.238,.47*grit+.53*rust)));
          vec3 L=normalize(vec3(-10.,9.,-14.)-pos);
          float exposure=.19+.69*max(dot(N,L),0.)+.17*N.y;
          float rim=pow(1.-abs(dot(N,eye)),4.);
          float spec=pow(max(dot(N,normalize(L+eye)),0.),36.);
          vec3 result=metal*exposure*(.13+3.12*grit)+vec3(.55,.73,1.)*(spec*(.014+.64*sheen)+rim*.085)*grit*3.;
          float porch=exp(-length((pos-vec3(13.18,3.,-9.32))*vec3(1.,.51,.73)));
          result+=vec3(.51,.21,.057)*porch*(.19+grit*3.);
          float warm=exp(-length((pos-vec3(16.32,3.32,0.))*vec3(.69,1.,.57)));
          result+=vec3(.41,.19,.076)*warm*(.42+grit*3.);
          result*=.78+rust*.85;
          result*=.36+.64*smoothstep(0.,.71,pos.y);
          gl_FragColor=vec4(result,1.);
          #include <colorspace_fragment>
          #include <fog_fragment>
        }`});for(const[_,g]of r){const m=new zt(_,h,g.length);g.forEach(({matrix:d,color:v},x)=>{m.setMatrixAt(x,d),m.setColorAt(x,v)}),e.add(m)}}return{box:c,tube:f,post:u,finish:p}}const Bn=[[-9.4,8.66,-15.65],[9.6,9.2,12.27],[-12.6,7.8,11.8]],Yt=.54,H0=-3.89,z0=-16.35;function gt(e,t,n){return[H0+e*Math.cos(Yt)+n*Math.sin(Yt),t,z0+n*Math.cos(Yt)-e*Math.sin(Yt)]}const Js=[gt(-.47,1.68,.209),gt(.47,1.68,.209)],ec=[gt(-.675,.673,2.25),gt(.675,.673,2.25)],tc=[13.98,3.69,-9.32],nc=[[9.08,4.17,-19.34],[-14.45,3.91,-3.76]];function V0(){const e=[],t=[],n=[],i=[];function o(a,s,l,c,f=0,u=s){const p=new De(l),h=e.length/3;for(const[_,g]of[[-1,1],[1,1],[1,-1],[-1,-1]])e.push(...a),t.push(_*s/2,g*u/2,f),n.push(p.r,p.g,p.b,c);i.push(h,h+2,h+1,h,h+3,h+2)}function r(a,s){const l=new Mn;l.setIndex(i),l.setAttribute("position",new $t(e,3)),l.setAttribute("offset",new $t(t,3)),l.setAttribute("power",new $t(n,4));const c={value:.5},f=new lt(l,new It({uniforms:{halo:{value:s},pulse:c},transparent:!0,blending:vn,depthWrite:!1,vertexShader:`
        uniform float pulse;
        attribute vec3 offset;
        attribute vec4 power;
        varying vec4 light;
        varying vec2 coord;
        void main(){
          vec4 center=modelViewMatrix*vec4(position,1.);
          center.xy+=offset.xy;
          coord=sign(offset.xy)*.5+.5;
          light=vec4(power.rgb,power.a+pulse*offset.z);
          gl_Position=projectionMatrix*center;
        }`,fragmentShader:`
        uniform sampler2D halo;
        varying vec4 light;
        varying vec2 coord;
        void main(){
          gl_FragColor=vec4(light.rgb,light.a*texture2D(halo,coord).a);
          #include <colorspace_fragment>
        }`}));return f.frustumCulled=!1,f.renderOrder=-6,a.add(f),u=>(c.value=.5+.5*Math.sin(u*8),c.value)}return{glow:o,add:r}}function W0(e,{box:t,post:n,tube:i},o){const r=new Mt,a=[[.24,.836,2.065,635,1143,1193],[.38,.91,2.21,564,1102,1232],[.81,.875,2.14,371,978,1213],[.94,.794,1.16,274,935,914],[1.435,.63,.625,54,803,776],[1.478,.555,.38,26,786,707]];for(let s=1;s<a.length;s++){const[l,c,f,u,p,h]=a[s-1],[_,g,m,d,v,x]=a[s],M=A=>gt(A*g,_,m),w=A=>gt(A*c,l,f),R=[43,25,38,235,332,396];r.quad(M(-1),M(1),w(1),w(-1),(627-g*464)/1254,d/1254,(627+g*464)/1254,u/1254,[1,1,1],(627-c*464)/1254,(627+c*464)/1254);for(const A of[-1,1]){const P=E=>gt(A*a[E][1],a[E][0],[-2.08,-2.16,-2.1,-1.34,-.99,-.75][E]);r.quad(P(s),M(A),w(A),P(s-1),R[s]/1254,v/1254,x/1254,p/1254,[.6,.68,.92],R[s-1]/1254,h/1254)}}t(...gt(0,.35,0),1.63,.32,4.07,1382179,Yt),t(...gt(0,1.465,-.19),1.14,.043,1.16,8753061,Yt);for(const s of[-1,1]){for(const f of[-1.17,1.45]){const u=s*.81;i(gt(u-.117,.32,f),gt(u+.117,.32,f),.642,1184794);const p=f>0?1052:305;for(let h=0;h<12;h++){const _=h*Math.PI/12,g=(h+1)*Math.PI/12,m=(x,M)=>gt(s*.932,.32+.294*Math.cos(x),f+M*.294*Math.sin(x)),d=(x,M)=>(p+M*94*Math.sin(x))/1254,v=x=>(1152-94*Math.cos(x))/1254;r.quad(m(_,-1),m(_,1),m(g,1),m(g,-1),d(_,-1),v(_),d(_,1),v(g),[.48,.55,.72],d(g,-1),d(g,1))}}const[l,,c]=gt(s*.83,0,1.07);n(l,c,.87,1.02,.049,10067889),t(...gt(s*.943,1.03,1.07),.18,.109,.13,5002340,Yt),t(...gt(s*.44,1.528,.04),.11,.12,.17,1975088,Yt),t(...gt(s*.388,1.641,.04),.679,.144,.21,s===-1?2320621:16394551,Yt)}r.add(e,o),t(...gt(0,1.56,.04),1.47,.05,.22,1514278,Yt)}function X0(e,t,n,i,o=co()){const{box:r,post:a,tube:s}=t,{glow:l,add:c}=V0(),f=new Mt;for(const[p,h,_]of nc){const g=Math.sign(p);a(p+g*1.35,_,0,h,.121,4080190),s([p+g*1.35,h-.64,_],[p,h+.12,_],.081,6771272),r(p,h+.11,_,.61,.19,.34,4146252),f.quad([p-.21,h+.04,_-g*.16],[p+.21,h+.04,_-g*.16],[p+.21,h-.1,_+g*.16],[p-.21,h-.1,_+g*.16]),l([p,h-.12,_],2.08,16763768,1.37),l([p,h-.41,_],9.2,16744755,.49)}const u=new Ps(8830463,4120,29,.24,.69);u.position.set(...Bn[1]),u.target.position.set(-1.3,.71,-2.7),u.map=i,e.add(u,u.target);for(const[p,h,_]of Bn){const g=Math.atan2(-p,-_),m=(d,v,x)=>[p+Math.cos(g)*d+Math.sin(g)*x,v,_-Math.sin(g)*d+Math.cos(g)*x];for(const d of[-1,1]){const[v,,x]=m(.21*d,0,0);a(v,x,0,h,.099,4475991);for(let M=0;M<10;M++)s(m(d*.203,M*.77,0),m(-d*.203,(M+1)*.77,0),.032,6512483)}r(p,.34,_,.87,.68,.85,5590864,g),r(p,h-.63,_,1.97,.087,.6,2633274,g);for(const d of[-.61,0,.61])for(const v of[h-.28,h+.28])r(...m(d,v,.07),.55,.47,.316,2238772,g),f.quad(m(d-.238,v+.201,.298),m(d+.238,v+.201,.298),m(d+.238,v-.2,.24),m(d-.238,v-.2,.24));l(m(0,h,.75),17.5,10009343,.64),l(m(0,h,.64),4.25,12836607,.88),l(m(0,h+.24,.6),9,11915263,.34,0,.43)}for(const p of[16.32,22])f.quad([p-.1,3.32,-.5],[p+.1,3.32,-.5],[p+.1,3.32,.58],[p-.1,3.32,.58]),l([p,3.21,.04],4.9,p===22?7780558:16756057,.64);f.add(e,o,{color:16121087}),l(tc,4.65,16750135,.81);for(const[p,h]of[[5.3,-17],[8.6,-11],[5.3,-4.55],[5,4.6]])l([14.51,p,h],5.32,16746809,.205);W0(e,t,n),l([-7.8,6.6,-14],12.2,9878783,.31),l([-6.1,1.24,-13.6],13.6,8560638,.27,0,5),l([12.7,2.51,-9.32],8.3,16747842,.21);for(const p of ec)l(p,2.25,16756817,.94);for(const[p,h]of Js.entries())l(h,6.35,p?16717612:1473279,p?1.26:.32,p?-.94:.94),l(h,1.92,p?16743526:6606591,p?1.97:.62,p?-1.35:1.35);return c(e,o)}const Wa=.015,ci=.018;function K0([e,t,n]){if(![e,t,n].every(Number.isFinite)||t<=ci)throw Error("Прожектор ниже опоры");const i=1/(t-ci);return new Wt().set(1,-e*i,0,e*i*ci,0,-Wa*i,0,Wa*t*i,0,-n*i,1,n*i*ci,0,-i,0,t*i)}function q0(e,t){const n=K0(Bn[0]),i=new It({uniforms:{mask:{value:t.material.map},strength:{value:0}},transparent:!0,depthWrite:!1,side:Rt,vertexShader:`
      varying vec2 coord;
      varying vec3 groundPos;
      void main(){
        coord=uv;
        vec4 p=modelMatrix*vec4(position,1.);
        groundPos=p.xzw;
        gl_Position=cameraPosition.y>0.?projectionMatrix*viewMatrix*p:vec4(0.,0.,2.,1.);
      }
    `,fragmentShader:`
      uniform sampler2D mask;
      uniform float strength;
      varying vec2 coord;
      varying vec3 groundPos;
      void main(){
        float height=max(0.,1.-groundPos.z);
        vec2 p=abs(groundPos.xy/groundPos.z);
        float edge=1.-smoothstep(10.,11.3,max(p.x+.85,p.y));
        float a=texture2D(mask,coord,1.+height*12.).a;
        gl_FragColor=vec4(.0004,.0008,.003,a*strength*edge*exp(-4.5*height));
        #include <colorspace_fragment>
      }
    `});i.forceSinglePass=!0;const o=new lt(t.geometry,i);return o.renderOrder=-2,o.frustumCulled=o.matrixAutoUpdate=!1,e.add(o),(r=0)=>{o.visible=t.visible&&r<.92,o.visible&&(t.updateMatrix(),o.matrix.multiplyMatrices(n,t.matrix),o.matrixWorldNeedsUpdate=!0,o.geometry=t.geometry,i.uniforms.mask.value=t.material.map,i.uniforms.strength.value=.68*(1-r))}}function ic(e,t=!1){const n=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),o=new Set(Object.keys(e[0].morphAttributes)),r={},a={},s=e[0].morphTargetsRelative,l=new Mn;let c=0;for(let f=0;f<e.length;++f){const u=e[f];let p=0;if(n!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const h in u.attributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;r[h]===void 0&&(r[h]=[]),r[h].push(u.attributes[h]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(s!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const h in u.morphAttributes){if(!o.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;a[h]===void 0&&(a[h]=[]),a[h].push(u.morphAttributes[h])}if(t){let h;if(n)h=u.index.count;else if(u.attributes.position!==void 0)h=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,h,f),c+=h}}if(n){let f=0;const u=[];for(let p=0;p<e.length;++p){const h=e[p].index;for(let _=0;_<h.count;++_)u.push(h.getX(_)+f);f+=e[p].attributes.position.count}l.setIndex(u)}for(const f in r){const u=Xa(r[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,u)}for(const f in a){const u=a[f][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let p=0;p<u;++p){const h=[];for(let g=0;g<a[f].length;++g)h.push(a[f][g][p]);const _=Xa(h);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(_)}}return l}function Xa(e){let t,n,i,o=-1,r=0;for(let c=0;c<e.length;++c){const f=e[c];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=f.itemSize),n!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=f.gpuType),o!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*n}const a=new t(r),s=new an(a,n,i);let l=0;for(let c=0;c<e.length;++c){const f=e[c];if(f.isInterleavedBufferAttribute){const u=l/n;for(let p=0,h=f.count;p<h;p++)for(let _=0;_<n;_++){const g=f.getComponent(p,_);s.setComponent(p+u,_,g)}}else a.set(f.array,l);l+=f.count*n}return o!==void 0&&(s.gpuType=o),s}function Ka(e,t){if(t===Vl)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(t===Br||t===Us){let n=e.getIndex();if(n===null){const a=[],s=e.getAttribute("position");if(s!==void 0){for(let l=0;l<s.count;l++)a.push(l);e.setIndex(a),n=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}const i=n.count-2,o=[];if(t===Br)for(let a=1;a<=i;a++)o.push(n.getX(0)),o.push(n.getX(a)),o.push(n.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(o.push(n.getX(a)),o.push(n.getX(a+1)),o.push(n.getX(a+2))):(o.push(n.getX(a+2)),o.push(n.getX(a+1)),o.push(n.getX(a)));o.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=e.clone();return r.setIndex(o),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),e}const Y0=1.99/1180,j0={stance:[1254,1254,574,1232],wind:[1254,1254,532,1239],contact:[1254,1254,616,1202],follow:[1254,1254,634,1195],hit:[1254,1254,620,725],down:[1536,1024,805,540]};function rc({rect:e,anchor:t,height:n},i,o){const[r,a,s,l]=e,[c,f]=t;if(e.length!==4||t.length!==2||![...e,i,o].every(Number.isInteger)||![c,f,n].every(Number.isFinite)||n<=0||r<0||a<0||s<=0||l<=0||r+s>i||a+l>o||c<0||f<0||c>s||f>l)throw Error("Кадр или его опора за границами листа");const u=n/l,p=new Qt(s*u,n).translate((s/2-c)*u,(f-l/2)*u,0),h=p.attributes.uv;for(let _=0;_<h.count;_++)h.setXY(_,(r+h.getX(_)*s)/i,1-(a+(1-h.getY(_))*l)/o);return p}function qa(e){const[t,n,i,o]=j0[e],r=rc({rect:[0,0,t,n],anchor:[i,o],height:n*Y0},t,n);return e==="down"?r.scale(1,1/Math.sin(65*Math.PI/180),1):r}const lo=13351101,fo=.024;function $n({death:e}){return e==="behead"||e==="split"||e==="crush"?e:void 0}function $0(e){return!!e&&!(e.phase==="down"&&$n(e))}const Z0={fall:{duration:.46,rise:.67},launch:{duration:.72,rise:4.35},kneel:{duration:.2,rise:0}};function Q0(e){const t=Nn-e.timer,{death:n}=e,i=n==="kneel",{duration:o,rise:r}=n==="launch"||n==="fall"||i?Z0[n]:e.launched?{duration:.64,rise:1.83}:{duration:.43,rise:.15},a=ft((t-(i?.36:0))/o,0,1),s=a>=(i?1:.84),l=fo+(i?0:(1-a)*(.85+(r+.85)*a)),c=a*a*(3-2*a),f=i?0:.15*Math.max(0,1-a*4);return{grounded:s,planted:i&&!s,turn:c,y:l,x:e.x+f*Math.cos(e.angle),z:e.z+f*Math.sin(e.angle),pitch:-Math.PI*.5*c,roll:s||i?0:-.12+c*.625}}function uo(e){return ao(e)||e.kind==="blood"&&(e.death==="launch"||!!$n(e))}function J0(e){let t=0;for(const n of e)!uo(n)||n.age>=.24||(t+=Math.sin(n.age*32)*(1-n.age/.24)**2);return ft(t,-.5,1)}function em(){const e=new li(1,9,14),t=e.getAttribute("position");for(let n=0;n<t.count;n++){const i=t.getY(n),o=(.72+i*.38)*(1+.19*Math.sin(12*i)+.15*Math.cos(7*i));t.setXYZ(n,t.getX(n)*o+.23*Math.sin(i*6),i,t.getZ(n)*o)}return e.computeVertexNormals(),e}function ii(e,t,n,i){const o=new zt(t,n,i);return o.count=0,o.frustumCulled=!1,o.instanceMatrix.setUsage(Wl),e.add(o),o}function tm(){const e=new Xl(.033,.146,6,12),t=e.getAttribute("position");for(let n=0;n<t.count;n++){const i=t.getX(n),o=t.getY(n),r=t.getZ(n),a=1+.07*Math.sin(o*320+i*160)*Math.cos(r*95);t.setXYZ(n,i*a+o*o*2.7,o,r*a)}return e.computeVertexNormals(),e}function nm(){const e=new rn(.065,.065,.014,20).rotateX(Math.PI/2),t=new fn(.092,.065,.016).translate(0,.094,0),n=new fn(.025,.065,.018).translate(0,.094,0),i=new kr;for(let a=0;a<10;a++){const s=a*Math.PI/5,l=a%2?.022:.053;a===0?i.moveTo(0,l):i.lineTo(Math.sin(s)*l,Math.cos(s)*l)}const o=new Gr(i,{depth:.019,bevelEnabled:!1}).translate(0,0,-.0095);function r(a,s){const l=new De(s),c=a.index?a.toNonIndexed():a,f=new $t(new Float32Array(c.attributes.position.count*3),3);for(let u=0;u<f.count;u++)f.setXYZ(u,l.r,l.g,l.b);return c.setAttribute("color",f)}return ic([r(e,16757794),r(t,12980499),r(n,16763956),r(o,11600390)])}function im(e,t){const n=ii(e,em(),new mt({color:13371157,specular:16762810,shininess:21,emissive:3276804}),112),i=ii(e,new Ds(.026,.007,6,10),new mt({color:16759852,specular:16776416,shininess:17,emissive:6958081}),96),o=ii(e,new Qt,new At({map:t,transparent:!0,depthWrite:!1,opacity:.87,alphaTest:.08}),160);o.renderOrder=-4;const r=ii(e,tm(),new mt({color:10270504,specular:16383941,shininess:30}),48),a=ii(e,nm(),new mt({vertexColors:!0,specular:16770721,shininess:15}),48),s=new Jt,l=new ne,c=new ne(0,1,0),f=new WeakSet;let u,p=0;function h(_){_.count!==_.instanceMatrix.count&&(s.updateMatrix(),_.setMatrixAt(_.count++,s.matrix))}return _=>{u!==_&&(u=_,p=o.count=0),n.count=i.count=r.count=a.count=0;for(const g of _.bursts){if(g.kind!=="teeth"&&g.kind!=="blood")continue;const m=uo(g),d=$n(g),v=Math.sin(g.angle),x=Math.cos(g.angle),M=g.age,w=tt(g.x*913+g.z*317+g.angle*121|0);if(M>=.32&&!f.has(g)){f.add(g);for(let A=0;A<(m?7:2);A++){const P=(w()-.75)*(m?4.3:1.8),E=w()*1.6-.75;s.position.set(g.x+x*P+v*E,.009,g.z+v*P-x*E),s.rotation.set(-Math.PI/2,-g.angle-Math.atan2(E,P),0,"YXZ");const T=(m?.88:.43)*(.5+w());s.scale.set(T*1.8,T*.63,1),s.updateMatrix(),o.setMatrixAt(p,s.matrix),p=(p+1)%o.instanceMatrix.count,o.count=Math.min(o.count+1,o.instanceMatrix.count),o.instanceMatrix.needsUpdate=!0}}if(M>=.85)continue;if(M<.32){const A=M+.025,P=m?1:.42,E=Math.min(A,.088)*(1-M/.32);for(let T=0;T<(d==="crush"?22:m?14:5);T++){const O=(T%(d&&d!=="behead"?2:5)===0?1:-1)*(2.1+w()*6.8)*P,F=d==="split"?O*.34+w()-.5:d==="behead"?1.8+w()*3:(w()-.36)*7*P,N=(w()*2.2-.76)*P,V=x*O-v*N,k=v*O+x*N,K=A-E/2;s.position.set(g.x+K*V-v*.105,(d==="split"?1:g.y)+K*F-6*K*K,g.z+K*k+x*.105),l.set(V,F-12*K,k);const G=P*(.007+.026*w()**2)*(1-M/.32);s.scale.set(G,l.length()*E/2,G),s.quaternion.setFromUnitVectors(c,l.normalize()),h(n)}}if(!m||g.role>2)continue;const R=M+.025;if(g.role!==0){const A=g.role===1?r:a;for(let P=0;P<7;P++){const E=(P-3.4)*1.6,T=Math.cos(P*13.9)*1.45,L=g.y-.42+R*(1.9+Math.sin(7.7*P)*2.1-7.9*R);L<.08||(s.position.set(g.x+R*(E*x-v*T),L,g.z+R*(E*v+x*T)),s.rotation.set(P+R*7,-g.angle+R*5,R*E*4+P,"YXZ"),s.scale.setScalar(1),h(A))}continue}for(let A=0;A<16;A++){const P=A/15,E=.2-A*.055-R*(2.7+1.5*P),T=g.y-.32+(.092+R*.24)*Math.sin(5.3*P+11*R)+R*(3.4*P-6.7*R);T<.04||(s.position.set(g.x+E*x-.14*v,T,g.z+E*v+.14*x),s.rotation.set(A%2*1.07+R*3,-g.angle,Math.cos(5.3*P+11*R)*-.5,"YXZ"),s.scale.set(1.48,.84,1),h(i))}}for(const g of[n,i,r,a])g.count&&(g.instanceMatrix.needsUpdate=!0)}}const rm=new URL("stance-BBoY93hJ.webp",import.meta.url).href,om=new URL("swing-Cwej2iXe.webp",import.meta.url).href,am={idle:{file:"welder-keys.png",rect:[92,3,461,615],anchor:[222,610],height:1.77876},prep:{file:"welder-keys.png",rect:[688,25,487,593],anchor:[229,588],height:1.75143},wind:{file:"welder-keys.png",rect:[58,627,552,626],anchor:[257,618],height:1.85873},contact:{file:"welder-keys.png",rect:[645,672,596,579],anchor:[294,539],height:1.69218},run0:{file:"welder-run.png",rect:[69,0,494,616],anchor:[227,609],height:1.76338},run1:{file:"welder-run.png",rect:[695,1,511,603],anchor:[244,601],height:1.72617},run2:{file:"welder-run.png",rect:[67,631,501,616],anchor:[252,612],height:1.74548},run3:{file:"welder-run.png",rect:[691,631,496,595],anchor:[235,593],height:1.70327},drive:{file:"welder-finish.png",rect:[67,7,385,501],anchor:[172,485],height:1.78375},recover:{file:"welder-finish.png",rect:[543,6,436,498],anchor:[214,486],height:1.77307},kneel:{file:"welder-finish.png",rect:[1068,70,439,432],anchor:[178,417],height:1.53809},hit:{file:"welder-finish.png",rect:[18,518,462,488],anchor:[237,283],height:1.76505},tumble:{file:"welder-finish.png",rect:[504,526,487,449],anchor:[220,257],height:1.62399},down:{file:"welder-finish.png",rect:[1008,612,519,371],anchor:[276,167],height:1.34187},mid0:{file:"welder-mid.png",rect:[55,0,517,610],anchor:[221,602],height:1.74621},mid1:{file:"welder-mid.png",rect:[691,0,525,616],anchor:[258,614],height:1.76338},mid2:{file:"welder-mid.png",rect:[56,631,507,573],anchor:[263,566],height:1.66592},mid3:{file:"welder-mid.png",rect:[684,629,505,614],anchor:[246,612],height:1.75766}},sm={idle:{file:"coach-keys.png",rect:[79,7,469,599],anchor:[236,591],height:1.84735},prep:{file:"coach-keys.png",rect:[641,15,478,596],anchor:[294,582],height:1.80813},wind:{file:"coach-keys.png",rect:[38,636,510,613],anchor:[250,600],height:1.88014},contact:{file:"coach-keys.png",rect:[722,636,490,615],anchor:[179,600],height:1.86577},drive:{file:"coach-finish.png",rect:[60,8,387,485],anchor:[195,473],height:1.81171},recover:{file:"coach-finish.png",rect:[608,9,300,490],anchor:[136,480],height:1.81551},kneel:{file:"coach-finish.png",rect:[1101,94,368,393],anchor:[211,378],height:1.45611},hit:{file:"coach-finish.png",rect:[14,515,470,493],anchor:[216,233],height:1.85681},tumble:{file:"coach-finish.png",rect:[504,543,492,387],anchor:[163,214],height:1.45758},down:{file:"coach-finish.png",rect:[1016,592,508,361],anchor:[222,169],height:1.35965},run0:{file:"coach-run.png",rect:[75,8,434,613],anchor:[239,608],height:1.84965},run1:{file:"coach-run.png",rect:[681,7,460,602],anchor:[258,600],height:1.82633},run2:{file:"coach-run.png",rect:[69,637,450,614],anchor:[252,606],height:1.85267},run3:{file:"coach-run.png",rect:[700,637,451,596],anchor:[244,594],height:1.79835},mid0:{file:"coach-mid.png",rect:[82,7,449,577],anchor:[197,572],height:1.75049},mid1:{file:"coach-mid.png",rect:[678,7,471,609],anchor:[254,607],height:1.84757},mid2:{file:"coach-mid.png",rect:[71,637,461,598],anchor:[225,596],height:1.80439},mid3:{file:"coach-mid.png",rect:[696,637,454,603],anchor:[239,601],height:1.82936},altPrep:{file:"coach-counter.png",rect:[84,0,484,614],anchor:[230,600],height:1.86273},altWind:{file:"coach-counter.png",rect:[688,65,421,543],anchor:[217,528],height:1.65634},altDrive:{file:"coach-counter.png",rect:[87,623,416,628],anchor:[192,617],height:1.91562},altContact:{file:"coach-counter.png",rect:[717,608,395,643],anchor:[191,632],height:1.95071}},cm={idle:{file:"fish-keys.png",rect:[37,23,527,596],anchor:[311,586],height:1.76966},prep:{file:"fish-keys.png",rect:[669,23,538,598],anchor:[216,584],height:1.7662},wind:{file:"fish-keys.png",rect:[9,663,613,580],anchor:[303,568],height:1.74067},contact:{file:"fish-keys.png",rect:[664,649,579,594],anchor:[269,587],height:1.75439},run0:{file:"fish-run.png",rect:[44,6,520,609],anchor:[273,601],height:1.74334},run1:{file:"fish-run.png",rect:[638,6,559,600],anchor:[297,598],height:1.71758},run2:{file:"fish-run.png",rect:[36,633,557,615],anchor:[276,608],height:1.7696},run3:{file:"fish-run.png",rect:[647,633,565,598],anchor:[286,596],height:1.71186},drive:{file:"fish-finish.png",rect:[8,16,533,488],anchor:[315,476],height:1.73747},recover:{file:"fish-finish.png",rect:[604,16,360,491],anchor:[114,478],height:1.76191},kneel:{file:"fish-finish.png",rect:[1038,69,479,441],anchor:[239,416],height:1.57013},hit:{file:"fish-finish.png",rect:[12,532,505,467],anchor:[232,249],height:1.71633},tumble:{file:"fish-finish.png",rect:[517,521,473,479],anchor:[229,260],height:1.73249},down:{file:"fish-finish.png",rect:[994,606,528,354],anchor:[323,175],height:1.28038}},mr={welder:am,coach:sm,fish:cm},lm={run0:{file:"red-run.png",rect:[94,6,489,618],anchor:[181,610],height:1.7759},run1:{file:"red-run.png",rect:[724,2,495,620],anchor:[187,617],height:1.7816},run2:{file:"red-run.png",rect:[94,629,491,623],anchor:[223,613],height:1.7902},run3:{file:"red-run.png",rect:[723,622,508,631],anchor:[216,625],height:1.8132},wind:{file:"red-wind.png",rect:[128,4,921,1247],anchor:[406,1235],height:2.0113},contact:{file:"red-contact.png",rect:[213,76,831,1137],anchor:[425,1126],height:1.8048},hit:{file:"red-hit.png",rect:[102,13,1074,1220],anchor:[518,712],height:1.8827},down:{file:"red-down.png",rect:[102,30,1376,974],anchor:[703,510],height:1.5077}},fm={run0:{file:"zina-run.png",rect:[145,66,354,520],anchor:[142,509],height:1.7808},run1:{file:"zina-run.png",rect:[703,66,482,529],anchor:[167,524],height:1.8116},run2:{file:"zina-run.png",rect:[131,663,459,509],anchor:[179,499],height:1.7432},run3:{file:"zina-run.png",rect:[698,661,479,518],anchor:[175,513],height:1.774},wind:{file:"zina-actions.png",rect:[109,78,450,526],anchor:[191,515],height:1.8076},contact:{file:"zina-actions.png",rect:[671,105,479,499],anchor:[228,488],height:1.7089},hit:{file:"zina-actions.png",rect:[87,688,440,485],anchor:[293,202],height:1.6724},down:{file:"zina-actions.png",rect:[648,809,536,300],anchor:[254,122],height:1.0309}},um={run0:{file:"kaban-run.png",rect:[78,0,470,622],anchor:[221,617],height:2.0393},run1:{file:"kaban-run.png",rect:[679,0,507,624],anchor:[265,621],height:2.0459},run2:{file:"kaban-run.png",rect:[77,626,476,627],anchor:[224,620],height:2.0557},run3:{file:"kaban-run.png",rect:[688,624,504,629],anchor:[227,624],height:2.0623},wind:{file:"kaban-actions.png",rect:[69,83,523,520],anchor:[259,509],height:2.0392},contact:{file:"kaban-actions.png",rect:[648,84,557,520],anchor:[286,508],height:1.8505},hit:{file:"kaban-actions.png",rect:[62,684,495,511],anchor:[305,314],height:2.0278},down:{file:"kaban-down.png",rect:[19,4,1514,1019],anchor:[847,596],height:1.8905}},gr={red:lm,zina:fm,kaban:um},dm={mid0:{file:"red-mid-run.png",rect:[91,9,478,605],anchor:[185,594],height:1.7536},mid1:{file:"red-mid-run.png",rect:[728,0,478,617],anchor:[193,612],height:1.7884},mid2:{file:"red-mid-run.png",rect:[98,633,477,616],anchor:[200,603],height:1.7855},mid3:{file:"red-mid-run.png",rect:[721,627,486,625],anchor:[167,620],height:1.8116},prep:{file:"red-mid-actions.png",rect:[78,27,393,490],anchor:[158,475],height:1.8352},drive:{file:"red-mid-actions.png",rect:[676,28,411,497],anchor:[147,484],height:1.8614},recover:{file:"red-mid-actions.png",rect:[34,554,433,518],anchor:[236,505],height:1.9401},kneel:{file:"red-mid-actions.png",rect:[660,575,394,462],anchor:[206,444],height:1.7303},tumble:{file:"red-mid-actions.png",rect:[23,1094,615,508],anchor:[300,269],height:1.5164}},pm={mid0:{file:"zina-mid-run.png",rect:[106,86,458,518],anchor:[180,506],height:1.774},mid1:{file:"zina-mid-run.png",rect:[687,55,485,554],anchor:[174,549],height:1.8973},mid2:{file:"zina-mid-run.png",rect:[112,671,485,533],anchor:[182,523],height:1.8253},mid3:{file:"zina-mid-run.png",rect:[701,640,487,564],anchor:[151,559],height:1.9315},prep:{file:"zina-mid-actions.png",rect:[42,65,412,429],anchor:[211,416],height:1.583},drive:{file:"zina-mid-actions.png",rect:[553,41,404,459],anchor:[182,445],height:1.6937},recover:{file:"zina-mid-actions.png",rect:[22,571,475,423],anchor:[182,408],height:1.5609},kneel:{file:"zina-mid-actions.png",rect:[597,576,383,406],anchor:[123,388],height:1.4982},tumble:{file:"zina-mid-actions.png",rect:[19,1074,462,354],anchor:[223,217],height:1.3063},idle:{file:"zina-mid-actions.png",rect:[617,1033,329,492],anchor:[135,478],height:1.8155}},hm={mid0:{file:"kaban-mid-run.png",rect:[79,20,488,604],anchor:[236,592],height:1.9739},mid1:{file:"kaban-mid-run.png",rect:[678,0,497,627],anchor:[249,625],height:2.049},mid2:{file:"kaban-mid-run.png",rect:[62,641,497,609],anchor:[248,598],height:1.9902},mid3:{file:"kaban-mid-run.png",rect:[699,627,493,627],anchor:[230,622],height:2.049},prep:{file:"kaban-mid-actions.png",rect:[53,44,400,454],anchor:[196,441],height:1.8607},drive:{file:"kaban-mid-actions.png",rect:[561,41,440,464],anchor:[205,449],height:1.9016},recover:{file:"kaban-mid-actions.png",rect:[20,554,492,449],anchor:[231,436],height:1.8402},kneel:{file:"kaban-mid-actions.png",rect:[591,576,383,421],anchor:[152,404],height:1.7254},tumble:{file:"kaban-mid-actions.png",rect:[25,1071,456,389],anchor:[233,283],height:1.5943},idle:{file:"kaban-mid-actions.png",rect:[574,1033,388,492],anchor:[198,480],height:2.0164}},_r={red:dm,zina:pm,kaban:hm},Zt=[{...gr.red,..._r.red},{...gr.zina,..._r.zina},{...gr.kaban,..._r.kaban},mr.welder,mr.coach,mr.fish],Ya=["run0","mid0","run1","mid1","run2","mid2","run3","mid3"];function mm(e,t=!1){if(e.phase==="down")return t?"down":e.death==="kneel"?"kneel":Nn-e.timer<(e.launched?.21:.15)?"hit":"tumble";if(e.phase==="stun"&&e.finishable)return"kneel";if(e.moving&&(e.phase==="approach"||e.phase==="wind"&&e.rush>0)){const i=Math.floor(e.walk*4/Math.PI)%Ya.length;return Ya["mid0"in Zt[e.role]?i:i-i%2]}const n=e.role===4&&e.second;if(e.phase==="wind"){if(e.rush>0)return"contact";const i=e.rush<0?-e.rush:e.timer,o=n?.31:e.warning;return i>o*.73?n?"altPrep":"prep":i<=Math.min(.14,o*.26)?n?"altDrive":"drive":n?"altWind":"wind"}return e.phase==="contact"?n?"altContact":"contact":e.phase==="follow"?!e.role&&e.timer>.4?"follow":"recover":e.role?"idle":"stance"}const Gt={width:3.6,height:2.8,density:240};function gm({anchor:[e,t],rect:[,,n,i],height:o},r){const a=o/i,s=Gt.width/2-e*a,l=Gt.height/2-t*a;if(!Zt[r]||s<0||l<0||s+n*a>Gt.width||l+o>Gt.height)throw Error("Тело выходит за границы своего ряда");return[s,l+r*Gt.height,n*a,o].map(c=>c*Gt.density)}const _m={idle:{canvas:[1254,1254],basis:"ground",feet:[[186,613],[441,611]],hands:[[170,408],[503,405]],propTip:[369,348],contact:null,support:"both",pixelsPerMeter:345.7457},prep:{canvas:[1254,1254],basis:"ground",feet:[[747,613],[1087,602]],hands:[[810,405],[940,215]],propTip:[1003,378],contact:null,support:"both",pixelsPerMeter:338.58},wind:{canvas:[1254,1254],basis:"ground",feet:[[111,1236],[520,1245]],hands:[[143,772],[527,924]],propTip:[269,654],contact:null,support:"both",pixelsPerMeter:336.7886},contact:{canvas:[1254,1254],basis:"ground",feet:[[709,1211],[1168,1191]],hands:[[915,1e3],[980,966]],propTip:[912,1227],contact:[912,1227],support:"right",pixelsPerMeter:342.1629},run0:{canvas:[1254,1254],basis:"ground",feet:[[244,609],[367,511]],hands:[[170,340],[521,271]],propTip:[312,256],contact:null,support:"right",pixelsPerMeter:349.3286},run1:{canvas:[1254,1254],basis:"ground",feet:[[838,552],[1026,537]],hands:[[806,324],[1159,256]],propTip:[928,253],contact:null,support:"air",pixelsPerMeter:349.3286},run2:{canvas:[1254,1254],basis:"ground",feet:[[247,1125],[394,1243]],hands:[[163,962],[525,908]],propTip:[303,878],contact:null,support:"left",pixelsPerMeter:352.9114},run3:{canvas:[1254,1254],basis:"ground",feet:[[853,1197],[996,1164]],hands:[[774,935],[1084,908]],propTip:[917,880],contact:null,support:"air",pixelsPerMeter:349.3286},drive:{canvas:[1536,1024],basis:"ground",feet:[[147,492],[338,492]],hands:[[154,169],[338,261]],propTip:[314,314],contact:null,support:"right",pixelsPerMeter:280.8686},recover:{canvas:[1536,1024],basis:"ground",feet:[[601,492],[900,492]],hands:[[715,325],[919,338]],propTip:[895,386],contact:null,support:"both",pixelsPerMeter:280.8686},kneel:{canvas:[1536,1024],basis:"ground",feet:[[1128,485],null],hands:[[1200,353],[1435,459]],propTip:[1273,467],contact:null,support:"right-knee",pixelsPerMeter:280.8686},hit:{canvas:[1536,1024],basis:"pelvis",feet:[[162,944],[408,957]],hands:[[88,689],[408,663]],propTip:null,contact:[217,636],support:"air",pixelsPerMeter:276.48},tumble:{canvas:[1536,1024],basis:"pelvis",feet:[[908,922],[944,722]],hands:[[564,869],[805,566]],propTip:null,contact:null,support:"air",pixelsPerMeter:276.48},down:{canvas:[1536,1024],basis:"pelvis",feet:[[1444,926],[1477,766]],hands:[[1172,937],[1339,645]],propTip:null,contact:null,support:"torso",pixelsPerMeter:276.48},mid0:{canvas:[1254,1254],basis:"ground",feet:[[201,602],[360,537]],hands:[[159,340],[530,262]],propTip:[296,251],contact:null,support:"right-toe",pixelsPerMeter:349.3286},mid1:{canvas:[1254,1254],basis:"ground",feet:[[840,536],[1068,595]],hands:[[806,322],[1168,251]],propTip:[932,249],contact:null,support:"air",pixelsPerMeter:349.3286},mid2:{canvas:[1254,1254],basis:"ground",feet:[[262,1172],[378,1195]],hands:[[154,958],[520,912]],propTip:[297,876],contact:null,support:"left-toe",pixelsPerMeter:343.9543},mid3:{canvas:[1254,1254],basis:"ground",feet:[[840,1234],[998,1195]],hands:[[786,942],[1087,910]],propTip:[923,878],contact:null,support:"air",pixelsPerMeter:349.3286}},vm={idle:{canvas:[1254,1254],basis:"ground",feet:[[125,597],[505,597]],hands:[[217,156],[410,165]],propTip:null,contact:null,support:"both",pixelsPerMeter:324.2486},prep:{canvas:[1254,1254],basis:"ground",feet:[[801,597],[1069,537]],hands:[[706,392],[1048,168]],propTip:null,contact:null,support:"right",pixelsPerMeter:329.6229},wind:{canvas:[1254,1254],basis:"ground",feet:[[79,1236],[500,1202]],hands:[[109,749],[434,812]],propTip:null,contact:null,support:"right",pixelsPerMeter:326.04},contact:{canvas:[1254,1254],basis:"ground",feet:[[781,1236],[1021,1141]],hands:[[797,846],[1109,749]],propTip:null,contact:[1127,749],support:"right",pixelsPerMeter:329.6229},drive:{canvas:[1536,1024],basis:"ground",feet:[[103,481],[404,481]],hands:[[167,176],[382,116]],propTip:null,contact:null,support:"both",pixelsPerMeter:267.7029},recover:{canvas:[1536,1024],basis:"ground",feet:[[652,489],[834,452]],hands:[[720,250],[847,200]],propTip:null,contact:null,support:"right",pixelsPerMeter:269.8971},kneel:{canvas:[1536,1024],basis:"ground",feet:[null,[1418,467]],hands:[[1156,441],[1347,257]],propTip:null,contact:null,support:"left-knee",pixelsPerMeter:269.8971},hit:{canvas:[1536,1024],basis:"pelvis",feet:[[158,926],[318,983]],hands:[[70,715],[432,650]],propTip:null,contact:[217,573],support:"air",pixelsPerMeter:265.5086},tumble:{canvas:[1536,1024],basis:"pelvis",feet:[[933,851],[959,643]],hands:[[614,876],[794,586]],propTip:null,contact:null,support:"air",pixelsPerMeter:265.5086},down:{canvas:[1536,1024],basis:"pelvis",feet:[[1490,788],[1494,715]],hands:[[1224,895],[1339,625]],propTip:null,contact:null,support:"torso",pixelsPerMeter:265.5086},run0:{canvas:[1254,1254],basis:"ground",feet:[[265,616],[362,466]],hands:[[142,367],[405,186]],propTip:null,contact:null,support:"right",pixelsPerMeter:331.4143},run1:{canvas:[1254,1254],basis:"ground",feet:[[849,554],[1034,505]],hands:[[745,346],[1034,170]],propTip:null,contact:null,support:"air",pixelsPerMeter:329.6229},run2:{canvas:[1254,1254],basis:"ground",feet:[[244,1059],[391,1243]],hands:[[129,939],[407,822]],propTip:null,contact:null,support:"left",pixelsPerMeter:331.4143},run3:{canvas:[1254,1254],basis:"ground",feet:[[898,1163],[1e3,1143]],hands:[[761,949],[1034,808]],propTip:null,contact:null,support:"air",pixelsPerMeter:331.4143},mid0:{canvas:[1254,1254],basis:"ground",feet:[[224,577],[346,530]],hands:[[150,356],[425,185]],propTip:null,contact:null,support:"right-toe",pixelsPerMeter:329.6229},mid1:{canvas:[1254,1254],basis:"ground",feet:[[846,507],[1009,591]],hands:[[749,349],[1046,165]],propTip:null,contact:null,support:"air",pixelsPerMeter:329.6229},mid2:{canvas:[1254,1254],basis:"ground",feet:[[249,1163],[340,1233]],hands:[[138,946],[417,799]],propTip:null,contact:null,support:"left-toe",pixelsPerMeter:331.4143},mid3:{canvas:[1254,1254],basis:"ground",feet:[[874,1207],[994,1123]],hands:[[763,949],[1039,803]],propTip:null,contact:null,support:"air",pixelsPerMeter:329.6229},altPrep:{canvas:[1254,1254],basis:"ground",feet:[[133,600],[494,597]],hands:[[201,260],[498,56]],propTip:null,contact:null,support:"both",pixelsPerMeter:329.6229},altWind:{canvas:[1254,1254],basis:"ground",feet:[[779,593],[1030,541]],hands:[[745,385],[1041,201]],propTip:null,contact:null,support:"right",pixelsPerMeter:327.8314},altDrive:{canvas:[1254,1254],basis:"ground",feet:[[136,1240],[425,1198]],hands:[[271,822],[405,756]],propTip:null,contact:null,support:"right",pixelsPerMeter:327.8314},altContact:{canvas:[1254,1254],basis:"ground",feet:[[776,1238],[1041,1206]],hands:[[803,679],[1021,772]],propTip:null,contact:[792,661],support:"right",pixelsPerMeter:329.6229}},Mm={idle:{canvas:[1254,1254],basis:"ground",feet:[[201,609],[496,607]],hands:[[120,308],[514,428]],propTip:[104,589],contact:null,support:"both",pixelsPerMeter:336.7886},prep:{canvas:[1254,1254],basis:"ground",feet:[[736,607],[1032,589]],hands:[[747,193],[1148,222]],propTip:[772,468],contact:null,support:"both",pixelsPerMeter:338.58},wind:{canvas:[1254,1254],basis:"ground",feet:[[90,1231],[528,1222]],hands:[[253,702],[568,842]],propTip:[48,828],contact:null,support:"both",pixelsPerMeter:333.2057},contact:{canvas:[1254,1254],basis:"ground",feet:[[736,1236],[1129,1218]],hands:[[885,894],[1096,738]],propTip:[1215,881],contact:[1215,881],support:"right",pixelsPerMeter:338.58},run0:{canvas:[1254,1254],basis:"ground",feet:[[253,607],[391,480]],hands:[[136,265],[478,274]],propTip:[138,536],contact:null,support:"right",pixelsPerMeter:349.3286},run1:{canvas:[1254,1254],basis:"ground",feet:[[831,518],[1043,548]],hands:[[729,256],[1132,197]],propTip:[731,507],contact:null,support:"air",pixelsPerMeter:349.3286},run2:{canvas:[1254,1254],basis:"ground",feet:[[236,1087],[383,1241]],hands:[[125,858],[521,878]],propTip:[118,1132],contact:null,support:"left",pixelsPerMeter:347.5371},run3:{canvas:[1254,1254],basis:"ground",feet:[[855,1166],[1016,1152]],hands:[[736,856],[1125,883]],propTip:[726,1130],contact:null,support:"air",pixelsPerMeter:349.3286},drive:{canvas:[1536,1024],basis:"ground",feet:[[176,492],[472,487]],hands:[[224,176],[489,217]],propTip:[39,204],contact:null,support:"both",pixelsPerMeter:280.8686},recover:{canvas:[1536,1024],basis:"ground",feet:[[650,485],[790,461]],hands:[[816,246],[930,160]],propTip:[889,454],contact:null,support:"right",pixelsPerMeter:278.6743},kneel:{canvas:[1536,1024],basis:"ground",feet:[[1082,463],[1420,481]],hands:[[1216,320],[1479,230]],propTip:[1159,472],contact:null,support:"left-knee",pixelsPerMeter:280.8686},hit:{canvas:[1536,1024],basis:"pelvis",feet:[[64,849],[301,937]],hands:[[118,597],[476,704]],propTip:null,contact:[318,619],support:"air",pixelsPerMeter:272.0914},tumble:{canvas:[1536,1024],basis:"pelvis",feet:[[900,963],[952,715]],hands:[[560,854],[772,560]],propTip:null,contact:null,support:"air",pixelsPerMeter:276.48},down:{canvas:[1536,1024],basis:"pelvis",feet:[[1494,823],[1494,707]],hands:[[1242,913],[1301,641]],propTip:null,contact:null,support:"torso",pixelsPerMeter:276.48}},vr={welder:_m,coach:vm,fish:Mm},xm={run0:{canvas:[1254,1254],feetR_L:[[207,616],[344,534]],support:"Правая пятка принимает вес",pxPerMeter:348,gripR_L:[[339,355],[409,313]],batKnob:[325,388],weaponFarPoint:[550,142]},run1:{canvas:[1254,1254],feetR_L:[[813,557],[1008,543]],support:"Пролёт, левое колено впереди",pxPerMeter:348,gripR_L:[[965,310],[1028,272]],batKnob:[941,346],weaponFarPoint:[1177,118]},run2:{canvas:[1254,1254],feetR_L:[[225,1135],[408,1242]],support:"Левая подошва принимает вес",pxPerMeter:348,gripR_L:[[333,977],[407,946]],batKnob:[314,1015],weaponFarPoint:[550,796]},run3:{canvas:[1254,1254],feetR_L:[[861,1180],[1017,1166]],support:"Пролёт, правое колено впереди",pxPerMeter:348,gripR_L:[[971,949],[1040,904]],batKnob:[953,985],weaponFarPoint:[1196,758]},wind:{canvas:[1254,1254],feetR_L:[[224,1239],[844,1197]],support:"Вес на левой, правая выставлена",pxPerMeter:620,gripR_L:[[952,375],[892,296]],batKnob:[1004,433],weaponFarPoint:[677,54]},contact:{canvas:[1254,1254],feetR_L:[[308,1202],[967,1167]],support:"Правая плоско, левая на носке",pxPerMeter:630,gripR_L:[[905,493],[839,387]],batKnob:[940,548],weaponFarPoint:[678,273],contactPoint:[678,273]},hit:{canvas:[1254,1254],feetR_L:[[600,1218],[1060,1065]],support:"Обе стопы в воздухе",pxPerMeter:648,contactPoint:[385,205]},down:{canvas:[1536,1024],feetR_L:[[1115,930],[1280,599]],support:"Затылок, верх спины, таз и пятки",pxPerMeter:646}},Sm={run0:{canvas:[1254,1254],feetR_L:[[249,575],[324,487]],support:"Правая плоско, авоська опускается",pxPerMeter:292,gripR_L:[[265,267],[461,270]],weaponFarPoint:[390,507]},run1:{canvas:[1254,1254],feetR_L:[[814,540],[927,505]],support:"Пролёт с левым коленом впереди, груз отстаёт",pxPerMeter:292,gripR_L:[[736,274],[1023,231]],weaponFarPoint:[1104,386]},run2:{canvas:[1254,1254],feetR_L:[[217,1090],[402,1162]],support:"Левая плоско, груз внизу",pxPerMeter:292,gripR_L:[[247,833],[473,870]],weaponFarPoint:[511,1087]},run3:{canvas:[1254,1254],feetR_L:[[821,1107],[926,1115]],support:"Пролёт с правым коленом впереди, груз отстаёт",pxPerMeter:292,gripR_L:[[731,823],[1027,838]],weaponFarPoint:[1097,1023]},wind:{canvas:[1254,1254],feetR_L:[[201,593],[399,537]],support:"Левая несёт вес, правая вытянута. Рука с грузом над левым плечом",pxPerMeter:291,gripR_L:[[168,400],[451,110]],weaponFarPoint:[491,294]},contact:{canvas:[1254,1254],feetR_L:[[805,593],[992,545]],support:"Вес переходит на переднюю правую, левая на носке",pxPerMeter:292,gripR_L:[[716,335],[1003,152]],weaponFarPoint:[1015,455],contactPoint:[1030,362]},hit:{canvas:[1254,1254],feetR_L:[[242,1113],[422,1162]],support:"Обе стопы в воздухе, кисти пусты",pxPerMeter:290,contactPoint:[274,756]},down:{canvas:[1254,1254],feetR_L:[[1084,972],[1083,924]],support:"Затылок, спина, таз и пятки, вид сверху",pxPerMeter:291}},Em={run0:{canvas:[1254,1254],feetR_L:[[222,617],[375,508]],support:"Правая принимает вес на кромку пятки",pxPerMeter:305},run1:{canvas:[1254,1254],feetR_L:[[867,547],[1021,540]],support:"Пролёт, левое колено высоко",pxPerMeter:305},run2:{canvas:[1254,1254],feetR_L:[[197,1124],[405,1246]],support:"Левая подошва принимает вес",pxPerMeter:305},run3:{canvas:[1254,1254],feetR_L:[[852,1140],[978,1174]],support:"Пролёт, правое колено высоко",pxPerMeter:305},wind:{canvas:[1254,1254],feetR_L:[[191,592],[465,566]],support:"Левая нагружена, локти раскрываются",pxPerMeter:255},contact:{canvas:[1254,1254],feetR_L:[[872,592],[996,554]],support:"Передняя правая нагружена. Пузо выходит вперёд, обе кисти раскрыты",pxPerMeter:281,contactPoint:[947,405]},hit:{canvas:[1254,1254],feetR_L:[[316,1184],[489,1098]],support:"Обе стопы в воздухе, кулаки раскрылись",pxPerMeter:252,contactPoint:[281,764]},down:{canvas:[1536,1024],feetR_L:[[1100,874],[1349,556]],support:"Спина, таз и пятки, вид сверху",pxPerMeter:539}},Mr={red:xm,zina:Sm,kaban:Em},oc=48,ac=.4,Tm=[Mr.red,Mr.zina,Mr.kaban,vr.welder,vr.coach,vr.fish].map((e,t)=>["run0","run2"].map((n,i)=>{const{rect:o,anchor:r,height:a}=Zt[t][n],s=e[n];return(("feetR_L"in s?s.feetR_L:s.feet)[i][0]-o[0]-r[0])*a/o[3]}));function bm(){let e;const t=new WeakMap,n=[];return i=>{for(i!==e&&(e=i,n.length=0);n.length&&i.time-n[0].time>=ac;)n.shift();for(const o of i.enemies){if(!o.moving||o.walk<=0)continue;const r=Math.floor(o.walk/Math.PI);if(t.get(o)===r)continue;t.set(o,r);const a=Tm[o.role][r%2],s=Math.atan2(i.player.x-o.x,i.player.z-o.z);n.length===oc&&n.shift(),n.push({x:o.x+a*Math.cos(s),z:o.z-a*Math.sin(s),time:i.time})}return n}}function wm(e){const t=Ct(96,96,a=>{const s=tt(716);a.strokeStyle="#c1eaff";for(let l=0;l<70;l++){const c=s()*6.28;a.lineWidth=.6+s()*2,a.beginPath(),a.arc(48,48,31+s()*13,c,c+s()*.3),a.stroke()}}),n=new zt(new Qt,new At({map:t,transparent:!0,depthWrite:!1,blending:vn}),oc);n.renderOrder=-2,e.add(n);const i=bm(),o=new Jt,r=new De;return o.rotation.x=-Math.PI*.5,a=>{const s=i(a);if(n.count=s.length,n.visible=n.count>0,!!n.visible){for(const[l,c]of s.entries()){const f=(a.time-c.time)/ac,u=.32+f*.88;o.position.set(c.x,.017,c.z),o.scale.set(u,u,1),o.updateMatrix(),n.setMatrixAt(l,o.matrix),n.setColorAt(l,r.setScalar(.52*(1-f)**3))}n.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0),n.computeBoundingSphere()}}}const Rm=[[[23,303,98,327,118,368,216,381,267,404,331,393,375,359,421,308,392,217,363,174,402,28,145,15,20,153],[0,400,111,397,192,403,254,416,295,464,272,511,277,537,245,607,254,707,354,771,341,831,265,834,243,804,251,926,0,935],[433,207,443,265,481,319,578,373,867,251,859,0,567,0],[252,730,324,699,382,690,426,667,528,684,570,757,604,833,694,874,705,1220,341,1220,238,949,243,804,265,834,341,831,354,771],[528,684,595,670,669,681,717,656,815,652,1074,880,1074,1103,723,1080,694,874,604,833,570,757]],[[47,152,108,149,140,128,172,114,198,117,217,108,225,92,250,71,221,0,75,0],[0,227,109,166,140,143,166,150,183,181,176,203,121,243,93,272,88,317,0,316],[236,76,254,104,248,127,275,151,313,157,440,100,440,0,315,0],[101,259,152,237,191,214,224,191,253,175,264,213,287,280,265,349,256,401,186,463,74,462],[253,175,290,154,324,166,350,167,440,173,440,485,260,485,256,401,265,349,287,280,264,213]],[[51,151,111,140,124,161,150,162,174,176,202,181,255,175,278,155,282,113,268,60,211,0,50,0],[0,195,86,184,145,157,165,190,170,217,148,264,88,314,0,336],[273,85,295,122,329,143,336,165,376,183,471,76,479,0,356,0],[116,333,152,312,194,286,225,267,266,278,317,303,313,341,336,390,350,511,173,511],[317,303,363,273,392,259,432,253,495,255,495,453,336,443,336,390,313,341]],[[96,0,270,0,275,79,294,95,276,127,282,145,265,165,227,172,196,166,173,157,150,140,126,126,98,113],[0,73,125,94,144,157,146,203,133,229,110,250,0,259],[462,74,336,69,316,132,309,178,327,208,395,237,462,237],[0,264,111,237,152,233,189,238,215,258,233,300,238,363,232,488,0,488],[238,363,251,318,287,278,328,261,380,259,462,262,462,488,238,488]],[[116,0,255,0,244,64,235,77,244,91,244,103,230,111,205,105,182,89,158,80,119,72],[0,117,127,83,151,94,157,123,166,166,153,196,125,225,0,267],[470,54,300,49,287,86,285,112,295,151,315,176,394,209,470,205],[0,264,146,240,191,217,221,220,232,244,233,280,199,341,201,493,0,493],[237,280,258,231,275,215,301,217,350,230,470,241,470,493,220,493,225,335]],[[198,0,413,0,410,111,363,123,341,124,310,134,281,131,259,115,254,101,244,101,227,84,198,69],[0,0,189,0,211,76,241,100,217,118,194,149,186,169,116,171,0,134],[505,91,411,88,361,114,339,132,328,157,331,191,351,231,406,239,505,266],[0,190,67,180,123,185,158,194,187,209,202,241,220,307,226,364,0,430],[220,307,249,302,306,272,348,264,372,268,419,289,441,467,215,467]]];function Am(e,t){const[,,n,i]=e.rect,o=[[1074,1220],[440,485],[495,511],[462,488],[470,493],[505,467]][t],r=e.cuts??(o?.[0]===n&&o[1]===i?Rm[t]:void 0);if(!r){const a=Math.max(.48,Math.min(.7,e.anchor[1]/i)),s=Math.max(.37,Math.min(.63,e.anchor[0]/n)),l=u=>s+u,c=(u,p)=>[p,0,l(u*.225),0,l(u*.23),.26,l(u*.18),.35,l(u*.25),a,p,a+.13],f=(u,p)=>[p,a+.13,l(u*.25),a,s,a-.025,s,1,p,1];return[[l(-.225),0,l(.225),0,l(.21),.25,l(.125),.32,l(-.08),.36,l(-.24),.28],c(-1,0),c(1,1),f(-1,0),f(1,1)].map(u=>u.map((p,h)=>p*(h%2?i:n)))}if(!Array.isArray(r)||r.length!==5||r.some(a=>!Array.isArray(a)||a.length<6||a.length%2||a.some((s,l)=>!Number.isFinite(s)||s<0||s>(l%2?i:n))||!a.some((s,l)=>l%2===0&&s!==a[0])||!a.some((s,l)=>l%2===1&&s!==a[1])))throw Error("Разметка разрыва вне кадра hit");return r}const ym=["#d23326","#138782","#414d75","#b98845","#9c54d3","#16bfae"],Cm=[["#e7a931","M12 9L49 32L82 7L65 41Q91 47 76 74L51 91L22 72Q10 51 35 41Z M32 52L37 70L61 70L66 52Z","M21 19L50 40L68 23M65 45L74 54M27 67L45 81"],["#82a738","M20 25H79L86 35V91H14V35Z M15 13H84V23H15Z","M14 15H86M31 38L38 75M61 78L68 42"],["#cf872c","M8 5H87L77 27L57 43Q92 61 66 84Q39 104 21 75Q12 51 41 44L8 27Z","M35 9L46 34M50 49L53 72M39 59L67 59"],["#ff351c","M10 3L34 27L55 9L38 1L70 4L73 31L59 42L91 85L78 96L44 55L11 51Z","M33 40L55 30M57 53L82 83"],["#efbb53","M7 25H48V44H61V24H95V45L66 59L58 83L25 84L7 65Z","M23 58L36 45L48 56L38 68ZM74 33H87"],["#b2d8e6","M3 53Q22 12 51 39L45 62L16 71ZM74 51L96 23V80Z","M17 49L20 50M43 50H81M50 26L56 52L45 80M67 32L70 49L61 70"]];function yi(e,t,n,i){e.lineJoin=e.lineCap="round";const o=new Path2D(n);e.strokeStyle="#220d19",e.lineWidth=9,e.stroke(o);const r=e.createLinearGradient(10,0,90,90);r.addColorStop(0,"#ffded3"),r.addColorStop(.27,t),r.addColorStop(.5,"#301b22"),r.addColorStop(.58,t),r.addColorStop(1,"#371921"),e.fillStyle=r,e.fill(o,"evenodd"),e.save(),e.clip(o,"evenodd"),e.lineWidth=1.5,e.strokeStyle="#26151e88";for(let a=14;a<100;a+=8)e.beginPath(),e.moveTo(a,86),e.lineTo(a+20,51),e.stroke();e.restore(),e.strokeStyle="#fff2bf",e.lineWidth=4,e.stroke(new Path2D(i))}function Lm(e){const t=tt(742);for(let n=0;n<72;n++){const i=t()*Math.PI*2,o=t()*44;e.fillStyle=n%4?"#620616":"#9d0013",e.beginPath(),e.ellipse(50+Math.cos(i)*o,50+Math.sin(i)*o,(48-o)*.61,(48-o)*.38,i,0,Math.PI*2),e.fill()}e.fillStyle="#530414",e.beginPath(),e.ellipse(50,50,29,25,0,0,Math.PI*2),e.fill(),e.strokeStyle="#ff5a4999",e.lineWidth=1.5,e.stroke(new Path2D("M21 53Q24 70 43 70 M66 28L78 39 M75 64L69 68"))}const Pm={body:[0,0,512,512],upper:[512,0,512,384],lower:[1024,0,512,256],head:[1024,256,256,256],torso:[1280,256,256,256],armL:[1536,0,256,256],armR:[1792,0,256,256],legL:[1536,256,256,256],legR:[1792,256,256,256]},po=["head","armL","armR","legL","legR","torso"];function Um(e){return po.map(t=>e==="body"?t!=="head":e==="lower"||e==="upper"?e==="lower"==(t==="legL"||t==="legR"):t===e)}const Pn=280;function Dm(e,t,n){const i=new Uint8Array(t*n).fill(po.length-1),o=[];for(let r=e.length-1;r>=0;r--){const a=e[r];for(let s=0;s<n;s++){const l=s+.5;o.length=0;for(let c=0,f=a.length-2;c<a.length;f=c,c+=2){const u=a[f+1],p=a[c+1];if(u>l==p>l)continue;const h=a[f]+(l-u)*(a[c]-a[f])/(p-u);o.push(s*t+Math.ceil(h-.5))}o.sort((c,f)=>c-f);for(let c=0;c<o.length;c+=2)i.fill(r,o[c],o[c+1])}}return i}function Im(e,t,n){const[i,o,r,a]=e.rect,s=document.createElement("canvas"),l=Math.round(e.height*Pn),c=Math.round(l*r/a);s.height=l,s.width=c;const f=s.getContext("2d",{willReadFrequently:!0});if(!f)throw Error("Не удалось разметить фрагменты");const u=Am(e,t).map(v=>v.map((x,M)=>x*(M%2?l/a:c/r))),p=Dm(u,c,l);f.drawImage(n,i,o,r,a,0,0,c,l);const h=f.getImageData(0,0,c,l),_=new Uint32Array(h.data.buffer),g=new Uint8Array(c*l),m=tt(514+t),d=po.map(()=>({left:c,right:0,top:l,bottom:0}));for(let v=0;v<l;v++)for(let x=0;x<c;x++){const M=v*c+x;if(h.data[4*M+3]<38){g[M]=255;continue}const w=x>2&&x<c-3?Math.floor(m()*5)-2:0,R=p[M+w];g[M]=R;const A=d[R];A.left=Math.min(A.left,x),A.right=Math.max(A.right,x+1),A.top=Math.min(A.top,v),A.bottom=Math.max(A.bottom,v+1)}return v=>{const x=Um(v),M=d.filter((F,N)=>x[N]),w=Math.min(...M.map(F=>F.left)),R=Math.min(...M.map(F=>F.top)),A=Math.max(...M.map(F=>F.right))-w,P=Math.max(...M.map(F=>F.bottom))-R;if(A<=0||P<=0)throw Error(`Пустой фрагмент ${v} у роли ${t}`);const E=f.createImageData(A,P),T=new Uint32Array(E.data.buffer);for(let F=R;F<R+P;F++)for(let N=w;N<w+A;N++){const V=F*c+N,k=(F-R)*A+N-w;if(!x[g[V]])continue;T[k]=_[V];const K=6+Math.floor(m()*8);if(N<K||N+K>=c||F<K||F+K>=l||x[g[V-K]]!==!1&&x[g[V+K]]!==!1&&x[g[V-c*K]]!==!1&&x[g[V+c*K]]!==!1)continue;const G=m(),le=G>.94,ue=G>.4;E.data[k*4]=le?255:ue?196+G*50:94,E.data[k*4+1]=le?178:ue?24:4,E.data[k*4+2]=le?131:ue?38:18}f.putImageData(E,0,0);const L=(w+A/2-e.anchor[0]*c/r)/Pn,O=(e.anchor[1]*l/a-R-P/2)/Pn;return{image:s,x:L,y:O,dw:A,dh:P}}}function Nm(e){const n=Zt.length*512+256,i=[];return{map:Ct(2048,n,r=>{for(const[s,{hit:l}]of Zt.entries()){let c=function(_,g,m,d,v,x,M){const[w,R,A,P]=g,E=R+s*512,T=Math.min((A-10)/v,(P-10)/x),L=v*T,O=x*T;r.save(),r.translate(w+5,E+5),r.scale(T,T),r.beginPath(),r.rect(0,0,v,x),r.clip(),M(),r.restore(),h[_]={x:m,y:d,w:v,h:x,uv:[(w+5)/2048,1-(E+5+O)/n,L/2048,O/n]}},f=function(_,g,m,d){c(_,[512+128*g,384,128,128],0,.36,m,m,()=>{r.scale(m/100,m/100),d()})};const u=e[s].hit.map.image,p=Im(l,s,u),h={};i.push(h);for(const[_,g]of Object.entries(Pm)){const{image:m,x:d,y:v,dw:x,dh:M}=p(_);c(_,g,d,v,x/Pn,M/Pn,()=>r.drawImage(m,0,0,x,M,0,0,x/Pn,M/Pn))}f("rag",0,.245,()=>yi(r,ym[s],"M8 21Q37 4 57 29L84 12L73 40L93 36L64 92L64 68L38 86L46 57L12 63Z","M15 29Q44 21 55 42L77 30M20 39L42 39")),f("prize",1,.29,()=>{const[_,g,m]=Cm[s];yi(r,_,g,m)}),f("bone",2,.34,()=>yi(r,"#f3d9a1","M15 35Q0 24 16 15Q30 1 36 22L74 64Q98 52 92 77Q91 96 76 86Q58 97 60 74Z","M19 24L28 21L75 73")),f("gut",3,.38,()=>{r.fillStyle="#75061c",r.fill(new Path2D("M8 37L43 9L62 23L88 26L71 57L85 81L53 79L40 95L27 64Z"));for(const _ of["M10 60C26 19 58 22 40 56S20 15 61 24S92 51 71 64","M25 51C36 70 48 69 54 46S82 68 51 77Q35 72 16 84"]){r.save(),r.lineCap="round";for(const[g,m]of[[22,"#360413"],[17,"#980c27"],[10,"#da3738"],[3,"#ffccc3"]])g===3&&r.setLineDash([2,4,6,9,1,1]),r.lineWidth=g,r.strokeStyle=m,r.stroke(new Path2D(_)),r.translate(-.7,-1.5);r.restore()}})}function a(s,l,c,f){r.save(),r.translate(l*256+5,n-251),r.scale(2.46,2.46),f(),r.restore();for(const u of i)u[s]={x:0,y:.3,w:c,h:c,uv:[(l*256+5)/2048,5/n,246/2048,246/n]}}a("pool",0,1,()=>Lm(r)),a("heart",1,.26,()=>yi(r,"#b21128","M44 31L36 8L52 7L61 29L77 13L84 21L72 39Q106 62 37 94Q-18 15 44 31Z","M22 48Q24 32 34 37 M53 51L65 67M65 31L46 58L43 75")),a("ribbon",2,1,()=>{r.fillStyle="#970416",r.fill(new Path2D("M2 91Q45 21 86 43L68 16L98 38L93 77L85 67Q64 42 21 76L47 50Z M10 65L21 48L29 48Z")),r.strokeStyle="#ff594f",r.lineWidth=2.6,r.stroke(new Path2D("M44 51Q60 37 68 44 M79 51L91 56"))})}),roles:i}}const ja=["head",-1.6,.74,4.2,6.83],$a=["bone",1.22,1.02,3.8,-9.6],xr=["prize",1.68,-.08,3.15,-7.2],Sr=["rag",-.95,1.2,3.32,8.71],Za=["gut",-.34,-.67,1.49,4.6],Om={behead:[["body",.26,.025,.59,-.41],ja,xr,["bone",-1.3,-.49,2.4,8.54],Sr],split:[["upper",-1.36,.73,2.94,1.16],["lower",.66,-.48,.19,-.92],Za,$a,Sr,xr,["heart",.28,.65,1.9,-4.59],["rag",-.68,-.85,4.1,-8.19]],crush:[["torso",.27,.41,2.04,-.87],["armL",-1.72,-.21,2.47,5.67],["armR",1.5,.93,2.17,-5.7],["legL",-.83,-.44,2.65,-4.52],["legR",.92,-.42,3.05,4.1],ja,$a,Sr,xr,Za,["bone",-1.06,.37,4.32,-5.9],["rag",.89,1.63,3.58,-10.03],["heart",.78,.11,3.88,7.6]]},Wn=22;function Wr(e,t,n,i){const o=Math.cos(e.angle),r=Math.sin(e.angle),a=o*t+r*n,s=r*t-o*n,l={x:ft(e.x+a,-10,10),z:ft(e.z+s,-11,11)};if(vt(e,l,i,.12))return l;l.x=e.x,l.z=e.z;const c=Math.ceil(Math.hypot(a,s)/.12);for(let f=0;f<c;f++)Tt(l,a/c,s/c,i,.12);return l}function Fm(e,t,n,i,o){const[,r,a,s,l]=t,c=Math.max(.08,.9+n.y),f=Math.sqrt(s**2+2*Wn*c),u=(s+f)/Wn,p=.38*f/Wn,h=u+p,_=ft((.035+i)*Math.max(1,h/Nn),0,h),g=_-u,m=_===h?0:g<0?c+_*(s-Wn*_/2):Wn*g*(p-g)/2,d=_/h,v=d*(1.68-.68*d),x=Wr(e,n.x+r*v,a*v,o),M=l*v,w=Math.abs(Math.sin(M))*n.w+Math.abs(Math.cos(M))*n.h,R=-Math.acos(ft(m*2/w,0,1));return{...x,y:fo+m,roll:M,pitch:R,dt:g,travel:v,t:_}}function Qa(e,t,n){const i=new At({map:t,transparent:!0,alphaTest:.24,depthWrite:n,side:Rt,forceSinglePass:!0});i.onBeforeCompile=f=>{f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 cell;`).replace("#include <uv_vertex>",`#include <uv_vertex>
 vMapUv = cell.xy + cell.zw * vMapUv;`)};const o=[],r=n?256:1024;let a=0,s=-1;function l(){a=0;for(const f of o)f.count=0}function c(f,u,p){const h=Math.floor(a/r);if(!o[h]){const M=new Qt;M.setAttribute("cell",new Is(new Float32Array(r*4),4));const w=new zt(M,i,r);w.count=0,w.frustumCulled=!1,w.renderOrder=n?0:-.5/(h+1),e.add(w),o.push(w)}const _=o[h],g=a++%r;_.setMatrixAt(g,u),_.setColorAt(g,p);const[m,d,v,x]=f.uv;_.geometry.attributes.cell.setXYZW(g,m,d,v,x),h!==s&&(s=h,_.instanceMatrix.needsUpdate=!0,_.instanceColor&&(_.instanceColor.needsUpdate=!0),_.geometry.attributes.cell.needsUpdate=!0),_.count=g+1}return{clear:l,put:c,begin:()=>{s=-1}}}function Bm(e,t){const n=Qa(e,t.map,!0),i=Qa(e,t.map,!1),o=new Jt,r=new De,a=new De(lo),s=new De;function l(u,p,h,_,g){const m=t.roles[u.role],d=Om[p],v=Math.min((u.force??0)/3,(Nn-h)/.13);function x(w,R,A,P,E){o.rotation.set(-Math.PI/2,-u.angle,E,"YXZ"),o.position.set(w,.013,R),o.scale.set(A*P,A,1),o.updateMatrix(),g.put(m.pool,o.matrix,r)}const M=d.map(w=>Fm(u,w,m[w[0]],h,_));for(let w=0;w<(p==="crush"?6:2);w++){const R=d[w],A=M[w];if(A.t<.37&&A.dt<0&&Math.abs(R[1])>.5){const O=R[1]*Math.min(.56,A.travel),F=A.t*(R[3]-.5*Wn*A.t),N=Wr(u,m[R[0]].x+R[1]*A.travel-O/2,R[2]*A.travel+.18,_);o.position.set(N.x,A.y-F/2,N.z),o.rotation.set(0,-u.angle,Math.atan2(F,O),"YXZ"),o.scale.set(Math.hypot(O,F),.22*(1-A.t/.37),1),o.updateMatrix(),g.put(m.ribbon,o.matrix,r)}if(A.dt<=0||v>=1)continue;const E=ft(Math.min(1-v,A.dt/.17),0,1)*(w===0?1.38:.73),T=Math.atan2(R[2],R[1]);x(A.x,A.z,E,1.37,T);const L=Wr(u,m[R[0]].x+R[1]*(A.travel-.48),R[2]*(A.travel-.48),_);x(L.x,L.z,E*.32,3.9,T)}for(const[w,R]of d.entries()){const A=m[R[0]],P=M[w];o.position.set(P.x,P.y,P.z),o.rotation.set(P.pitch,-u.angle,P.roll,"YXZ"),o.scale.set(A.w,A.h,1),o.updateMatrix(),g.put(A,o.matrix,s.copy(r).lerp(a,P.travel**3))}}let c,f=0;return u=>{n.begin(),i.begin(),n.clear();for(const p of u.enemies){const h=$n(p);p.phase==="down"&&h&&l(p,h,Nn-p.timer,u.broken,n)}for((c!==u.corpses||u.corpses.length<f)&&(c=u.corpses,i.clear(),f=0);f<c.length;){const p=c[f++],h=$n(p);h&&l(p,h,Nn,u.broken,i)}}}const ri=new ne;function Ft(e,t,n,i,o,r){const a=2*Math.PI*o/4,s=Math.max(r-2*o,0),l=Math.PI/4;ri.copy(t),ri[i]=0,ri.normalize();const c=.5*a/(a+s),f=1-ri.angleTo(e)/l;return Math.sign(ri[n])===1?f*c:s/(a+s)+c+c*(1-f)}class vi extends fn{constructor(t=1,n=1,i=1,o=2,r=.1){const a=o*2+1;if(r=Math.min(t/2,n/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:n,depth:i,segments:o,radius:r},a===1)return;const s=this.toNonIndexed();this.index=null,this.attributes.position=s.attributes.position,this.attributes.normal=s.attributes.normal,this.attributes.uv=s.attributes.uv;const l=new ne,c=new ne,f=new ne(t,n,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,p=this.attributes.normal.array,h=this.attributes.uv.array,_=u.length/6,g=new ne,m=.5/a;for(let d=0,v=0;d<u.length;d+=3,v+=2)switch(l.fromArray(u,d),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[d+0]=f.x*Math.sign(l.x)+c.x*r,u[d+1]=f.y*Math.sign(l.y)+c.y*r,u[d+2]=f.z*Math.sign(l.z)+c.z*r,p[d+0]=c.x,p[d+1]=c.y,p[d+2]=c.z,Math.floor(d/_)){case 0:g.set(1,0,0),h[v+0]=Ft(g,c,"z","y",r,i),h[v+1]=1-Ft(g,c,"y","z",r,n);break;case 1:g.set(-1,0,0),h[v+0]=1-Ft(g,c,"z","y",r,i),h[v+1]=1-Ft(g,c,"y","z",r,n);break;case 2:g.set(0,1,0),h[v+0]=1-Ft(g,c,"x","z",r,t),h[v+1]=Ft(g,c,"z","x",r,i);break;case 3:g.set(0,-1,0),h[v+0]=1-Ft(g,c,"x","z",r,t),h[v+1]=1-Ft(g,c,"z","x",r,i);break;case 4:g.set(0,0,1),h[v+0]=1-Ft(g,c,"x","y",r,t),h[v+1]=1-Ft(g,c,"y","x",r,n);break;case 5:g.set(0,0,-1),h[v+0]=Ft(g,c,"x","y",r,t),h[v+1]=1-Ft(g,c,"y","x",r,n);break}}static fromJSON(t){return new vi(t.width,t.height,t.depth,t.segments,t.radius)}}function Xr(e){const t=new Map;for(const n of e.children){if(!(n instanceof lt)||Array.isArray(n.material))continue;n.updateMatrix(),t.has(n.material)||t.set(n.material,[]);const i=n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone();t.get(n.material)?.push(i.applyMatrix4(n.matrix))}e.clear();for(const[n,i]of t)e.add(new lt(ic(i),n));return e}function sc(){const e=Ct(256,768,t=>{const n=tt(315);t.fillStyle="#bc7b45",t.fillRect(0,0,256,768);for(let i=0;i<840;i++){const o=n()*256,r=n()*1160-400;t.strokeStyle=n()<.5?"#5c240747":"#ffd58447",t.lineWidth=n()*2.2,t.beginPath(),t.moveTo(o,r),t.bezierCurveTo(o+n()*12,r+110,o-n()*12,r+180,o+1,r+420),t.stroke()}for(let i=0;i<42;i++)t.fillStyle="#280c0972",t.fillRect(256*n(),n()*768,n()*3,2+n()*22);qi(t,43)});return new mt({map:e,bumpMap:e,bumpScale:.21,specular:9664357,shininess:27})}function km(){const e=Ct(512,512,t=>{const n=tt(211);t.fillStyle="#7d888f",t.fillRect(0,0,512,512);for(let i=0;i<180;i++){const o=n()*512,r=n()*512;t.strokeStyle=n()>.5?"#fcfcff6e":"#210b0b4d",t.beginPath(),t.moveTo(o,r),t.lineTo(o+n()*20-10,r+n()*48),t.stroke()}for(let i=0;i<56;i++){t.fillStyle="#641e0d70";const o=n()*512,r=n()*512;for(let a=0;a<20;a++)t.fillRect(o+n()*17,r+n()*23,4,3)}for(let i=0;i<38;i++){const o=n()*512,r=n()*512;t.fillStyle=i%3?"#3c262063":"#ffefe256";for(let a=0;a<68;a++)t.fillRect(o+n()**3*37,r+n()**2*27,1+n()*4,1+n()*3)}qi(t,66)});return e.wrapS=e.wrapT=_n,new mt({map:e,bumpMap:e,bumpScale:.74,specular:13227498,shininess:44})}function cc(e=sc(),t=km()){const n=new mt({color:3940375,bumpMap:e.map,bumpScale:.6,shininess:18}),i=new mt({color:12567752,specular:16777215}),o={bat:new Ht,axe:new Ht,lid:new Ht};function r(_,g,m,d=0,v=0,x=0){const M=new lt(g,m);return M.position.set(d,v,x),o[_].add(M),M}const a=[[0,-.17],[.029,-.17],[.036,-.164],[.036,-.155],[.021,-.131],[.019,.13],[.026,.31],[.053,.64],[.055,.81],[.052,.84],[.04,.854],[0,.855]],s=e.clone();s.color.setHex(16177086),s.bumpScale=.82,r("bat",new sa(a.map(([_,g])=>new ut(_,g)),28),s);for(const[_,g]of[[.694,.009],[.724,.015],[.775,.006]])r("bat",new rn(.055,.055,g,24),n,0,_);const l=new sa([[0,-.17],[.029,-.17],[.03,-.15],[.022,-.12],[.021,.17],[.027,.4],[.03,.62],[.032,.782],[0,.785]].map(([_,g])=>new ut(_,g)),24);l.scale(1,1,1.08),r("axe",l,s);const c=new kr;c.moveTo(.085,.61),c.lineTo(.085,.75),c.lineTo(-.07,.75),c.quadraticCurveTo(-.15,.75,-.26,.81),c.quadraticCurveTo(-.292,.65,-.25,.515),c.lineTo(-.125,.61),c.lineTo(.085,.61);const f=new Gr(c,{depth:.044,bevelThickness:.014,bevelSize:.01,bevelSegments:2}),u=f.getAttribute("uv"),p=f.getAttribute("position");for(let _=0;_<p.count;_++){const g=p.getX(_);u.setXY(_,(g+.31)*2.46,(p.getY(_)-.49)*2.8),p.setZ(_,.022+(p.getZ(_)-.022)*(.22+.78*In.smoothstep(g,-.29,-.06)))}f.computeVertexNormals(),r("axe",f,t,0,0,-.022);const h=new kr;h.moveTo(-.26,.816),h.quadraticCurveTo(-.326,.65,-.25,.508),h.quadraticCurveTo(-.278,.65,-.26,.816),r("axe",new Gr(h,{depth:.009,bevelThickness:.005,bevelSize:.003,bevelSegments:2}),i,0,0,-.0045);for(let _=0;_<5;_++){const g=.171+_*.019;r("axe",new rn(.0265,.025,.02,20),n,0,g).rotation.z=.097}for(const _ of[-.037,.037])r("axe",new li(.014,10,8),i,0,.688,_);for(const _ of["bat","axe","lid"]){const g=_==="lid"?.0275:.0245;r(_,new rn(g,g,.208,24),n);for(let m=0;m<11;m++)r(_,new rn(g+.0014,g,.018,24),n,0,-.094+m*.0188).rotation.z=.15;for(const m of[-1,1])r(_,new rn(g+.0018,g+.0018,.006,24),t,0,m*.103)}r("lid",new rn(.341,.355,.043,42),t,0,0,-.14).rotation.x=Math.PI/2;for(const _ of[.346,.301,.178,.14])r("lid",new Ds(_,.013,6,42),t,0,0,-.113);for(const _ of[-1,1]){r("lid",new vi(.06,.046,.162,2,.014),t,0,.122*_,-.058),r("lid",new vi(.098,.064,.03,2,.01),t,0,.122*_,-.109),r("lid",new li(.016,8,6),i,0,.122*_,.021);for(let g=0;g<6;g++){const m=g*Math.PI/3;r("lid",new li(.011,8,6),i,.26*Math.cos(m),.26*Math.sin(m),-.14+.02*_)}}for(const _ of Object.values(o))Xr(_);return o}function Gm(e){const t=sc(),n=t.clone();n.color.set(4443844);const i=new mt({color:3159875}),o=new Ht,r=new Ht;e.add(o);const a=new fn,s=(_,g,m,d,v,x,M,w)=>{const R=new lt(a,w);R.position.set(g,m,d),R.scale.set(v,x,M),_.add(R)};for(const _ of ei)for(let g=0;g<3;g++){const m=bt.z+.36-.36*g,d=.43+.314*g;s(r,_.x,d,m,2.52,.092,.331,n),s(r,_.x,d-.112,m,2.48,.133,.28,i);for(const v of[-1,1])s(r,_.x+v*.85,d*.5,m,.077,d,.12,i)}for(const _ of[-1,1]){for(const g of[-.22,.22])s(o,_*1.32,.24,bt.z+g,.09,.48,.117,i);s(o,_*1.32,.62,bt.z-.28,.082,.92,.058,i)}for(let _=0;_<3;_++)s(o,0,.49,bt.z-.163+_*.184,3.38,.074,.168,t);for(const _ of[.785,1.015])s(o,0,_,bt.z-.284,3.38,.184,.076,n);const l=new mt({color:6723987}),c=new mt({color:11908785,specular:16499879}),f=tt(377);for(const _ of[-1,1])for(let g=0;g<3;g++){const m=bt.z+.36-.36*g,d=.43+.314*g;for(const v of[-1,1])s(r,_*3+v*.82,d+.048,m,.073,.02,.071,c),s(r,_*3+v*.85,d-.07,m+.176,.069,.285,.054,i);for(let v=0;v<41;v++)s(r,_*3+f()*2.49-1.25,d+f()*.08-.04,m+.168,.01+f()*.09,.009,.006,l)}Xr(o),e.add(Xr(r));const u=new zt(a,t,24),p=new Jt;e.add(u);let h=!1;return _=>{if(o.visible=!_.broken,u.visible=_.broken,!_.broken){h=!1;return}if(h)return;const g=tt(994),m=_.time-_.smashTime;for(let d=0;d<u.count;d++){const v=.53+.34*g(),x=1+g()*4,M=(x+Math.sqrt(x*x+20*v))/10,w=Math.min(m,M);p.position.set((g()-.5)*(3+w*2),Math.max(.049,v+w*x-5*w*w),bt.z+w*(g()-.65)*4),p.scale.set(.29+g()*.68,.043,.095),p.rotation.set(w*(g()-.5)*8,w*(g()-.5)*6,Math.sin(Math.PI*w/M)*1.78),m>=M&&(p.rotation.x=0),p.updateMatrix(),u.setMatrixAt(d,p.matrix),u.setColorAt(d,new De(d%3===0?6737151:16777215))}u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0),u.computeBoundingSphere(),h=m>1.3}}function Hm(e){const t=[],n=e.nearest();n&&t.push({item:n,lit:n.y===0});for(const i of e.drops){if(i===n)continue;let o=i.y===0;if(o){const r=t.filter(({item:a})=>a.y===0&&$e(i,a)<.6);if(r.some(({item:a})=>i.item===a.item))continue;o=!r.some(a=>a.lit)}t.push({item:i,lit:o})}return t}function zm(e){const t=cc(),n={axe:[],bat:[],lid:[]},i=co();return o=>{const r={axe:0,bat:0,lid:0};for(const{item:a,lit:s}of Hm(o)){const l=r[a.item]++,c=n[a.item];if(!c[l]){const h=new Ht,_=new Os(new Fs({map:i,transparent:!0,color:16751138,blending:vn,opacity:.7,depthWrite:!1}));_.scale.set(1.13,.91,1);const g=t[a.item].clone();g.position.y=a.item==="lid"?0:-.32;const m=new Ht;m.add(g),h.add(m,_),c.push(h),e.add(h)}const f=c[l];f.visible=!0,f.position.set(a.x,.098+a.y,a.z);const[u,p]=f.children;p.visible=s,p.position.y=.137+.033*Math.sin(o.time*4),a.y===0?u.rotation.set(Math.PI/2,a.spin,0,"YXZ"):u.rotation.set(a.spin*.6,a.spin*.39,a.spin)}for(const a of["bat","axe","lid"])for(let s=r[a];s<n[a].length;s++)n[a][s].visible=!1}}function Vm(){const e=new vi(1,1,1,2,.28),t=e.getAttribute("position");for(let n=0;n<t.count;n++){const i=t.getX(n),o=t.getY(n),r=t.getZ(n),a=1+Math.min(0,o)*1.12;t.setXYZ(n,i*a,o+.07*Math.cos(8*i)*Math.min(0,o),r*a)}return e.computeVertexNormals(),new zt(e,new mt({specular:16774866,emissive:6369288,shininess:12}),96)}function Wm(e){const t=Vm(),n=new zt(new Bs(1,1),new mt({specular:16762823,shininess:61}),920),i=new zt(new fn,new mt({specular:16762456,shininess:38}),288),o=new Os(new Fs({map:co(),color:16763520,blending:vn,transparent:!0,depthWrite:!1}));e.add(n,i,t,o);const r=new Jt,a=new De;return s=>{t.count=0,n.count=0,i.count=0,o.visible=!1;for(const l of s.bursts){const c=uo(l),f=l.kind==="wood",u=l.kind==="spark",p=l.age,h=c?178:f?79:34,_=tt(913+Math.round(l.x*58+l.z*71)),g=Math.cos(l.angle),m=Math.sin(l.angle);p<.11&&(o.visible=!0,o.scale.setScalar(c?1.39:.72),o.material.opacity=.79-p*6,o.position.set(l.x-m*.18,l.y,l.z+g*.18));for(let d=0;d<h;d++){const v=ao(l)&&d%15===0,x=(_()-.61)*(c?14:7),M=_()*2.9-.68,w=(_()-.34)*6,R=.003+_()**4*(c?.021:.014),A=p+.018,P=l.x+(x*g-M*m)*A,E=l.z+(x*m+M*g)*A,T=l.y+w*A-A*A*6;if(T<.03||A>.81)continue;const L=v?t:f||u?i:n;L.count>=L.instanceMatrix.count||(r.position.set(P,T,E),v||f||u?(r.rotation.set(d+p*13,p*8,d+p*9),v?r.scale.set(.041,.059,.035).multiplyScalar(ft(1.65-p*3,.08,1)):r.scale.set(.006,.04+R*3,.007),a.set(f?13800274:v&&d%2?16773568:16764467)):(r.rotation.set(.24,l.angle,Math.atan2(w-12*A,x),"YXZ"),r.scale.set(R*(1+2.3*ft(1-5*p,0,1)),R,R),a.set(d%4===0?15862280:10289927)),r.updateMatrix(),L.setMatrixAt(L.count,r.matrix),L.setColorAt(L.count++,a))}}for(const l of[i,n,t])l.visible=l.count>0,l.visible&&(l.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.needsUpdate=!0),l.computeBoundingSphere())}}function lc(){return Ct(256,256,e=>{const t=tt(181);e.fillStyle="#700a0e";for(let n=0;n<190;n++){const i=t()*6.28,o=t()*115;e.beginPath(),e.arc(128+Math.cos(i)*o,128+Math.sin(i)*o,1+t()**3*(113-o)*.49,0,6.29),e.fill()}})}function Xm(e,t,n,i=lc()){const o=new Qt(2.93,2.29).translate(-.15,.1,0),r=new At({map:i,alphaTest:.3,transparent:!0,opacity:.67,depthWrite:!1}),a=new At({map:n,alphaTest:.3,color:lo,transparent:!0,depthWrite:!1});a.onBeforeCompile=p=>{p.vertexShader=p.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
      vMapUv.y = (vMapUv.y + ${Zt.length-1}. - instanceColor.b) / ${Zt.length}.;`),p.fragmentShader=p.fragmentShader.replace("#include <color_fragment>","")};const s=[],l=new Jt;let c=0,f=0,u;return p=>{if(p.corpses!==u||p.corpses.length<c){u=p.corpses,c=f=0;for(const{bodies:h,pools:_}of s)h.count=_.count=0}for(;c<p.corpses.length;){const h=p.corpses[c++];if($n(h))continue;const _=Math.floor(f/100),g=f++%100;if(!s[_]){const v=new zt(t,a,100),x=new zt(o,r,100);x.renderOrder=-3,v.renderOrder=-1/(_+1),s.push({bodies:v,pools:x}),e.add(v,x)}const{bodies:m,pools:d}=s[_];l.rotation.set(-Math.PI*.5,-h.angle,0,"YXZ"),m.setColorAt(g,new De(0,0,h.role)),m.instanceColor&&(m.instanceColor.needsUpdate=!0);for(const v of[m,d])l.position.set(h.x,v===m?fo:.012,h.z),l.updateMatrix(),v.setMatrixAt(g,l.matrix),v.count=g+1,v.instanceMatrix.needsUpdate=!0,v.computeBoundingSphere()}}}function Km(e,t){const n=new eo(12179455,2.71);n.position.set(-5,9,3),e.add(new Ns(16770777,7557448,1.3),n);const i=Gm(e),o=zm(e),r=Wm(e),a=wm(e),s=im(e,lc()),l=Bm(e,Nm(t));return c=>{i(c),o(c),r(c),a(c),s(c),l(c)}}class qm extends Kl{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(n){return new Qm(n)}),this.register(function(n){return new Jm(n)}),this.register(function(n){return new cg(n)}),this.register(function(n){return new lg(n)}),this.register(function(n){return new fg(n)}),this.register(function(n){return new tg(n)}),this.register(function(n){return new ng(n)}),this.register(function(n){return new ig(n)}),this.register(function(n){return new rg(n)}),this.register(function(n){return new Zm(n)}),this.register(function(n){return new og(n)}),this.register(function(n){return new eg(n)}),this.register(function(n){return new sg(n)}),this.register(function(n){return new ag(n)}),this.register(function(n){return new jm(n)}),this.register(function(n){return new ug(n)}),this.register(function(n){return new dg(n)})}load(t,n,i,o){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=fi.extractUrlBase(t);a=fi.resolveURL(c,this.path)}else a=fi.extractUrlBase(t);this.manager.itemStart(t);const s=function(c){o?o(c):console.error(c),r.manager.itemError(t),r.manager.itemEnd(t)},l=new ks(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{r.parse(c,a,function(f){n(f),r.manager.itemEnd(t)},s)}catch(f){s(f)}},i,s)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,n,i,o){let r;const a={},s={},l=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===fc){try{a[Be.KHR_BINARY_GLTF]=new pg(t)}catch(u){o&&o(u);return}r=JSON.parse(a[Be.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){o&&o(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new Rg(r,{path:n||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let f=0;f<this.pluginCallbacks.length;f++){const u=this.pluginCallbacks[f](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),s[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let f=0;f<r.extensionsUsed.length;++f){const u=r.extensionsUsed[f],p=r.extensionsRequired||[];switch(u){case Be.KHR_MATERIALS_UNLIT:a[u]=new $m;break;case Be.KHR_DRACO_MESH_COMPRESSION:a[u]=new hg(r,this.dracoLoader);break;case Be.KHR_TEXTURE_TRANSFORM:a[u]=new mg;break;case Be.KHR_MESH_QUANTIZATION:a[u]=new gg;break;default:p.indexOf(u)>=0&&s[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(s),c.parse(i,o)}parseAsync(t,n){const i=this;return new Promise(function(o,r){i.parse(t,n,o,r)})}}function Ym(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}const Be={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class jm{constructor(t){this.parser=t,this.name=Be.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,n=this.parser.json.nodes||[];for(let i=0,o=n.length;i<o;i++){const r=n[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){const n=this.parser,i="light:"+t;let o=n.cache.get(i);if(o)return o;const r=n.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t];let c;const f=new De(16777215);l.color!==void 0&&f.setRGB(l.color[0],l.color[1],l.color[2],Dt);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new eo(f),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ql(f),c.distance=u;break;case"spot":c=new Ps(f),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Kt(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=n.createUniqueName(l.name||"light_"+t),o=Promise.resolve(c),n.cache.add(i,o),o}getDependency(t,n){if(t==="light")return this._loadLight(n)}createNodeAttachment(t){const n=this,i=this.parser,r=i.json.nodes[t],s=(r.extensions&&r.extensions[this.name]||{}).light;return s===void 0?null:this._loadLight(s).then(function(l){return i._getNodeRef(n.cache,s,l)})}}class $m{constructor(){this.name=Be.KHR_MATERIALS_UNLIT}getMaterialType(){return At}extendParams(t,n,i){const o=[];t.color=new De(1,1,1),t.opacity=1;const r=n.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;t.color.setRGB(a[0],a[1],a[2],Dt),t.opacity=a[3]}r.baseColorTexture!==void 0&&o.push(i.assignTexture(t,"map",r.baseColorTexture,ln))}return Promise.all(o)}}class Zm{constructor(t){this.parser=t,this.name=Be.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,n){const o=this.parser.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=o.extensions[this.name].emissiveStrength;return r!==void 0&&(n.emissiveIntensity=r),Promise.resolve()}}class Qm{constructor(t){this.parser=t,this.name=Be.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:en}extendMaterialParams(t,n){const i=this.parser,o=i.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=[],a=o.extensions[this.name];if(a.clearcoatFactor!==void 0&&(n.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(i.assignTexture(n,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(n.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(i.assignTexture(n,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(i.assignTexture(n,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const s=a.clearcoatNormalTexture.scale;n.clearcoatNormalScale=new ut(s,s)}return Promise.all(r)}}class Jm{constructor(t){this.parser=t,this.name=Be.KHR_MATERIALS_DISPERSION}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:en}extendMaterialParams(t,n){const o=this.parser.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=o.extensions[this.name];return n.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class eg{constructor(t){this.parser=t,this.name=Be.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:en}extendMaterialParams(t,n){const i=this.parser,o=i.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=[],a=o.extensions[this.name];return a.iridescenceFactor!==void 0&&(n.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(i.assignTexture(n,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(n.iridescenceIOR=a.iridescenceIor),n.iridescenceThicknessRange===void 0&&(n.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(i.assignTexture(n,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class tg{constructor(t){this.parser=t,this.name=Be.KHR_MATERIALS_SHEEN}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:en}extendMaterialParams(t,n){const i=this.parser,o=i.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=[];n.sheenColor=new De(0,0,0),n.sheenRoughness=0,n.sheen=1;const a=o.extensions[this.name];if(a.sheenColorFactor!==void 0){const s=a.sheenColorFactor;n.sheenColor.setRGB(s[0],s[1],s[2],Dt)}return a.sheenRoughnessFactor!==void 0&&(n.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(i.assignTexture(n,"sheenColorMap",a.sheenColorTexture,ln)),a.sheenRoughnessTexture!==void 0&&r.push(i.assignTexture(n,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class ng{constructor(t){this.parser=t,this.name=Be.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:en}extendMaterialParams(t,n){const i=this.parser,o=i.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=[],a=o.extensions[this.name];return a.transmissionFactor!==void 0&&(n.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(i.assignTexture(n,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class ig{constructor(t){this.parser=t,this.name=Be.KHR_MATERIALS_VOLUME}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:en}extendMaterialParams(t,n){const i=this.parser,o=i.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=[],a=o.extensions[this.name];n.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(i.assignTexture(n,"thicknessMap",a.thicknessTexture)),n.attenuationDistance=a.attenuationDistance||1/0;const s=a.attenuationColor||[1,1,1];return n.attenuationColor=new De().setRGB(s[0],s[1],s[2],Dt),Promise.all(r)}}class rg{constructor(t){this.parser=t,this.name=Be.KHR_MATERIALS_IOR}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:en}extendMaterialParams(t,n){const o=this.parser.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=o.extensions[this.name];return n.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class og{constructor(t){this.parser=t,this.name=Be.KHR_MATERIALS_SPECULAR}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:en}extendMaterialParams(t,n){const i=this.parser,o=i.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=[],a=o.extensions[this.name];n.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(i.assignTexture(n,"specularIntensityMap",a.specularTexture));const s=a.specularColorFactor||[1,1,1];return n.specularColor=new De().setRGB(s[0],s[1],s[2],Dt),a.specularColorTexture!==void 0&&r.push(i.assignTexture(n,"specularColorMap",a.specularColorTexture,ln)),Promise.all(r)}}class ag{constructor(t){this.parser=t,this.name=Be.EXT_MATERIALS_BUMP}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:en}extendMaterialParams(t,n){const i=this.parser,o=i.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=[],a=o.extensions[this.name];return n.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(i.assignTexture(n,"bumpMap",a.bumpTexture)),Promise.all(r)}}class sg{constructor(t){this.parser=t,this.name=Be.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:en}extendMaterialParams(t,n){const i=this.parser,o=i.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();const r=[],a=o.extensions[this.name];return a.anisotropyStrength!==void 0&&(n.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(n.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(i.assignTexture(n,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class cg{constructor(t){this.parser=t,this.name=Be.KHR_TEXTURE_BASISU}loadTexture(t){const n=this.parser,i=n.json,o=i.textures[t];if(!o.extensions||!o.extensions[this.name])return null;const r=o.extensions[this.name],a=n.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return n.loadTextureImage(t,r.source,a)}}class lg{constructor(t){this.parser=t,this.name=Be.EXT_TEXTURE_WEBP}loadTexture(t){const n=this.name,i=this.parser,o=i.json,r=o.textures[t];if(!r.extensions||!r.extensions[n])return null;const a=r.extensions[n],s=o.images[a.source];let l=i.textureLoader;if(s.uri){const c=i.options.manager.getHandler(s.uri);c!==null&&(l=c)}return i.loadTextureImage(t,a.source,l)}}class fg{constructor(t){this.parser=t,this.name=Be.EXT_TEXTURE_AVIF}loadTexture(t){const n=this.name,i=this.parser,o=i.json,r=o.textures[t];if(!r.extensions||!r.extensions[n])return null;const a=r.extensions[n],s=o.images[a.source];let l=i.textureLoader;if(s.uri){const c=i.options.manager.getHandler(s.uri);c!==null&&(l=c)}return i.loadTextureImage(t,a.source,l)}}class ug{constructor(t){this.name=Be.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const n=this.parser.json,i=n.bufferViews[t];if(i.extensions&&i.extensions[this.name]){const o=i.extensions[this.name],r=this.parser.getDependency("buffer",o.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(s){const l=o.byteOffset||0,c=o.byteLength||0,f=o.count,u=o.byteStride,p=new Uint8Array(s,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(f,u,p,o.mode,o.filter).then(function(h){return h.buffer}):a.ready.then(function(){const h=new ArrayBuffer(f*u);return a.decodeGltfBuffer(new Uint8Array(h),f,u,p,o.mode,o.filter),h})})}else return null}}class dg{constructor(t){this.name=Be.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const n=this.parser.json,i=n.nodes[t];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const o=n.meshes[i.mesh];for(const c of o.primitives)if(c.mode!==Bt.TRIANGLES&&c.mode!==Bt.TRIANGLE_STRIP&&c.mode!==Bt.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=i.extensions[this.name].attributes,s=[],l={};for(const c in a)s.push(this.parser.getDependency("accessor",a[c]).then(f=>(l[c]=f,l[c])));return s.length<1?null:(s.push(this.parser.createNodeMesh(t)),Promise.all(s).then(c=>{const f=c.pop(),u=f.isGroup?f.children:[f],p=c[0].count,h=[];for(const _ of u){const g=new Wt,m=new ne,d=new Qn,v=new ne(1,1,1),x=new zt(_.geometry,_.material,p);for(let M=0;M<p;M++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&d.fromBufferAttribute(l.ROTATION,M),l.SCALE&&v.fromBufferAttribute(l.SCALE,M),x.setMatrixAt(M,g.compose(m,d,v));for(const M in l)if(M==="_COLOR_0"){const w=l[M];x.instanceColor=new Is(w.array,w.itemSize,w.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&_.geometry.setAttribute(M,l[M]);Jt.prototype.copy.call(x,_),this.parser.assignFinalMaterial(x),h.push(x)}return f.isGroup?(f.clear(),f.add(...h),f):h[0]}))}}const fc="glTF",oi=12,Ja={JSON:1313821514,BIN:5130562};class pg{constructor(t){this.name=Be.KHR_BINARY_GLTF,this.content=null,this.body=null;const n=new DataView(t,0,oi),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(t.slice(0,4))),version:n.getUint32(4,!0),length:n.getUint32(8,!0)},this.header.magic!==fc)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const o=this.header.length-oi,r=new DataView(t,oi);let a=0;for(;a<o;){const s=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===Ja.JSON){const c=new Uint8Array(t,oi+a,s);this.content=i.decode(c)}else if(l===Ja.BIN){const c=oi+a;this.body=t.slice(c,c+s)}a+=s}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class hg{constructor(t,n){if(!n)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Be.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=n,this.dracoLoader.preload()}decodePrimitive(t,n){const i=this.json,o=this.dracoLoader,r=t.extensions[this.name].bufferView,a=t.extensions[this.name].attributes,s={},l={},c={};for(const f in a){const u=Kr[f]||f.toLowerCase();s[u]=a[f]}for(const f in t.attributes){const u=Kr[f]||f.toLowerCase();if(a[f]!==void 0){const p=i.accessors[t.attributes[f]],h=Kn[p.componentType];c[u]=h.name,l[u]=p.normalized===!0}}return n.getDependency("bufferView",r).then(function(f){return new Promise(function(u,p){o.decodeDracoFile(f,function(h){for(const _ in h.attributes){const g=h.attributes[_],m=l[_];m!==void 0&&(g.normalized=m)}u(h)},s,c,Dt,p)})})}}class mg{constructor(){this.name=Be.KHR_TEXTURE_TRANSFORM}extendTexture(t,n){return(n.texCoord===void 0||n.texCoord===t.channel)&&n.offset===void 0&&n.rotation===void 0&&n.scale===void 0||(t=t.clone(),n.texCoord!==void 0&&(t.channel=n.texCoord),n.offset!==void 0&&t.offset.fromArray(n.offset),n.rotation!==void 0&&(t.rotation=n.rotation),n.scale!==void 0&&t.repeat.fromArray(n.scale),t.needsUpdate=!0),t}}class gg{constructor(){this.name=Be.KHR_MESH_QUANTIZATION}}class uc extends of{constructor(t,n,i,o){super(t,n,i,o)}copySampleValue_(t){const n=this.resultBuffer,i=this.sampleValues,o=this.valueSize,r=t*o*3+o;for(let a=0;a!==o;a++)n[a]=i[r+a];return n}interpolate_(t,n,i,o){const r=this.resultBuffer,a=this.sampleValues,s=this.valueSize,l=s*2,c=s*3,f=o-n,u=(i-n)/f,p=u*u,h=p*u,_=t*c,g=_-c,m=-2*h+3*p,d=h-p,v=1-m,x=d-p+u;for(let M=0;M!==s;M++){const w=a[g+M+s],R=a[g+M+l]*f,A=a[_+M+s],P=a[_+M]*f;r[M]=v*w+x*R+m*A+d*P}return r}}const _g=new Qn;class vg extends uc{interpolate_(t,n,i,o){const r=super.interpolate_(t,n,i,o);return _g.fromArray(r).normalize().toArray(r),r}}const Bt={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Kn={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},es={9728:Un,9729:jt,9984:hs,9985:Ui,9986:ai,9987:hn},ts={33071:ps,33648:Jr,10497:_n},Er={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Kr={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},un={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Mg={CUBICSPLINE:void 0,LINEAR:Ws,STEP:nf},Tr={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function xg(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new Hs({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:qn})),e.DefaultMaterial}function bn(e,t,n){for(const i in n.extensions)e[i]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[i]=n.extensions[i])}function Kt(e,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(e.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function Sg(e,t,n){let i=!1,o=!1,r=!1;for(let c=0,f=t.length;c<f;c++){const u=t[c];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(o=!0),u.COLOR_0!==void 0&&(r=!0),i&&o&&r)break}if(!i&&!o&&!r)return Promise.resolve(e);const a=[],s=[],l=[];for(let c=0,f=t.length;c<f;c++){const u=t[c];if(i){const p=u.POSITION!==void 0?n.getDependency("accessor",u.POSITION):e.attributes.position;a.push(p)}if(o){const p=u.NORMAL!==void 0?n.getDependency("accessor",u.NORMAL):e.attributes.normal;s.push(p)}if(r){const p=u.COLOR_0!==void 0?n.getDependency("accessor",u.COLOR_0):e.attributes.color;l.push(p)}}return Promise.all([Promise.all(a),Promise.all(s),Promise.all(l)]).then(function(c){const f=c[0],u=c[1],p=c[2];return i&&(e.morphAttributes.position=f),o&&(e.morphAttributes.normal=u),r&&(e.morphAttributes.color=p),e.morphTargetsRelative=!0,e})}function Eg(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,i=t.weights.length;n<i;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){const n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let i=0,o=n.length;i<o;i++)e.morphTargetDictionary[n[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Tg(e){let t;const n=e.extensions&&e.extensions[Be.KHR_DRACO_MESH_COMPRESSION];if(n?t="draco:"+n.bufferView+":"+n.indices+":"+br(n.attributes):t=e.indices+":"+br(e.attributes)+":"+e.mode,e.targets!==void 0)for(let i=0,o=e.targets.length;i<o;i++)t+=":"+br(e.targets[i]);return t}function br(e){let t="";const n=Object.keys(e).sort();for(let i=0,o=n.length;i<o;i++)t+=n[i]+":"+e[n[i]]+";";return t}function qr(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function bg(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?"image/jpeg":e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?"image/webp":e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const wg=new Wt;class Rg{constructor(t={},n={}){this.json=t,this.extensions={},this.plugins={},this.options=n,this.cache=new Ym,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,o=-1,r=!1,a=-1;if(typeof navigator<"u"){const s=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(s)===!0;const l=s.match(/Version\/(\d+)/);o=i&&l?parseInt(l[1],10):-1,r=s.indexOf("Firefox")>-1,a=r?s.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&o<17||r&&a<98?this.textureLoader=new to(this.options.manager):this.textureLoader=new Yl(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ks(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,n){const i=this,o=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){const s={scene:a[0][o.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:o.asset,parser:i,userData:{}};return bn(r,s,o),Kt(s,o),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(s)})).then(function(){for(const l of s.scenes)l.updateMatrixWorld();t(s)})}).catch(n)}_markDefs(){const t=this.json.nodes||[],n=this.json.skins||[],i=this.json.meshes||[];for(let o=0,r=n.length;o<r;o++){const a=n[o].joints;for(let s=0,l=a.length;s<l;s++)t[a[s]].isBone=!0}for(let o=0,r=t.length;o<r;o++){const a=t[o];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(t,n){n!==void 0&&(t.refs[n]===void 0&&(t.refs[n]=t.uses[n]=0),t.refs[n]++)}_getNodeRef(t,n,i){if(t.refs[n]<=1)return i;const o=i.clone(),r=(a,s)=>{const l=this.associations.get(a);l!=null&&this.associations.set(s,l);for(const[c,f]of a.children.entries())r(f,s.children[c])};return r(i,o),o.name+="_instance_"+t.uses[n]++,o}_invokeOne(t){const n=Object.values(this.plugins);n.push(this);for(let i=0;i<n.length;i++){const o=t(n[i]);if(o)return o}return null}_invokeAll(t){const n=Object.values(this.plugins);n.unshift(this);const i=[];for(let o=0;o<n.length;o++){const r=t(n[o]);r&&i.push(r)}return i}getDependency(t,n){const i=t+":"+n;let o=this.cache.get(i);if(!o){switch(t){case"scene":o=this.loadScene(n);break;case"node":o=this._invokeOne(function(r){return r.loadNode&&r.loadNode(n)});break;case"mesh":o=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(n)});break;case"accessor":o=this.loadAccessor(n);break;case"bufferView":o=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(n)});break;case"buffer":o=this.loadBuffer(n);break;case"material":o=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(n)});break;case"texture":o=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(n)});break;case"skin":o=this.loadSkin(n);break;case"animation":o=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(n)});break;case"camera":o=this.loadCamera(n);break;default:if(o=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,n)}),!o)throw new Error("Unknown type: "+t);break}this.cache.add(i,o)}return o}getDependencies(t){let n=this.cache.get(t);if(!n){const i=this,o=this.json[t+(t==="mesh"?"es":"s")]||[];n=Promise.all(o.map(function(r,a){return i.getDependency(t,a)})),this.cache.add(t,n)}return n}loadBuffer(t){const n=this.json.buffers[t],i=this.fileLoader;if(n.type&&n.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+n.type+" buffer type is not supported.");if(n.uri===void 0&&t===0)return Promise.resolve(this.extensions[Be.KHR_BINARY_GLTF].body);const o=this.options;return new Promise(function(r,a){i.load(fi.resolveURL(n.uri,o.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+n.uri+'".'))})})}loadBufferView(t){const n=this.json.bufferViews[t];return this.getDependency("buffer",n.buffer).then(function(i){const o=n.byteLength||0,r=n.byteOffset||0;return i.slice(r,r+o)})}loadAccessor(t){const n=this,i=this.json,o=this.json.accessors[t];if(o.bufferView===void 0&&o.sparse===void 0){const a=Er[o.type],s=Kn[o.componentType],l=o.normalized===!0,c=new s(o.count*a);return Promise.resolve(new an(c,a,l))}const r=[];return o.bufferView!==void 0?r.push(this.getDependency("bufferView",o.bufferView)):r.push(null),o.sparse!==void 0&&(r.push(this.getDependency("bufferView",o.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",o.sparse.values.bufferView))),Promise.all(r).then(function(a){const s=a[0],l=Er[o.type],c=Kn[o.componentType],f=c.BYTES_PER_ELEMENT,u=f*l,p=o.byteOffset||0,h=o.bufferView!==void 0?i.bufferViews[o.bufferView].byteStride:void 0,_=o.normalized===!0;let g,m;if(h&&h!==u){const d=Math.floor(p/h),v="InterleavedBuffer:"+o.bufferView+":"+o.componentType+":"+d+":"+o.count;let x=n.cache.get(v);x||(g=new c(s,d*h,o.count*h/f),x=new jl(g,h/f),n.cache.add(v,x)),m=new rf(x,l,p%h/f,_)}else s===null?g=new c(o.count*l):g=new c(s,p,o.count*l),m=new an(g,l,_);if(o.sparse!==void 0){const d=Er.SCALAR,v=Kn[o.sparse.indices.componentType],x=o.sparse.indices.byteOffset||0,M=o.sparse.values.byteOffset||0,w=new v(a[1],x,o.sparse.count*d),R=new c(a[2],M,o.sparse.count*l);s!==null&&(m=new an(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let A=0,P=w.length;A<P;A++){const E=w[A];if(m.setX(E,R[A*l]),l>=2&&m.setY(E,R[A*l+1]),l>=3&&m.setZ(E,R[A*l+2]),l>=4&&m.setW(E,R[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=_}return m})}loadTexture(t){const n=this.json,i=this.options,r=n.textures[t].source,a=n.images[r];let s=this.textureLoader;if(a.uri){const l=i.manager.getHandler(a.uri);l!==null&&(s=l)}return this.loadTextureImage(t,r,s)}loadTextureImage(t,n,i){const o=this,r=this.json,a=r.textures[t],s=r.images[n],l=(s.uri||s.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(n,i).then(function(f){f.flipY=!1,f.name=a.name||s.name||"",f.name===""&&typeof s.uri=="string"&&s.uri.startsWith("data:image/")===!1&&(f.name=s.uri);const p=(r.samplers||{})[a.sampler]||{};return f.magFilter=es[p.magFilter]||jt,f.minFilter=es[p.minFilter]||hn,f.wrapS=ts[p.wrapS]||_n,f.wrapT=ts[p.wrapT]||_n,f.generateMipmaps=!f.isCompressedTexture&&f.minFilter!==Un&&f.minFilter!==jt,o.associations.set(f,{textures:t}),f}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,n){const i=this,o=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());const a=o.images[t],s=self.URL||self.webkitURL;let l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=i.getDependency("bufferView",a.bufferView).then(function(u){c=!0;const p=new Blob([u],{type:a.mimeType});return l=s.createObjectURL(p),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const f=Promise.resolve(l).then(function(u){return new Promise(function(p,h){let _=p;n.isImageBitmapLoader===!0&&(_=function(g){const m=new Fr(g);m.needsUpdate=!0,p(m)}),n.load(fi.resolveURL(u,r.path),_,void 0,h)})}).then(function(u){return c===!0&&s.revokeObjectURL(l),Kt(u,a),u.userData.mimeType=a.mimeType||bg(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=f,f}assignTexture(t,n,i,o){const r=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),r.extensions[Be.KHR_TEXTURE_TRANSFORM]){const s=i.extensions!==void 0?i.extensions[Be.KHR_TEXTURE_TRANSFORM]:void 0;if(s){const l=r.associations.get(a);a=r.extensions[Be.KHR_TEXTURE_TRANSFORM].extendTexture(a,s),r.associations.set(a,l)}}return o!==void 0&&(a.colorSpace=o),t[n]=a,a})}assignFinalMaterial(t){const n=t.geometry;let i=t.material;const o=n.attributes.tangent===void 0,r=n.attributes.color!==void 0,a=n.attributes.normal===void 0;if(t.isPoints){const s="PointsMaterial:"+i.uuid;let l=this.cache.get(s);l||(l=new $l,or.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(s,l)),i=l}else if(t.isLine){const s="LineBasicMaterial:"+i.uuid;let l=this.cache.get(s);l||(l=new Gs,or.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(s,l)),i=l}if(o||r||a){let s="ClonedMaterial:"+i.uuid+":";o&&(s+="derivative-tangents:"),r&&(s+="vertex-colors:"),a&&(s+="flat-shading:");let l=this.cache.get(s);l||(l=i.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),o&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(s,l),this.associations.set(l,this.associations.get(i))),i=l}t.material=i}getMaterialType(){return Hs}loadMaterial(t){const n=this,i=this.json,o=this.extensions,r=i.materials[t];let a;const s={},l=r.extensions||{},c=[];if(l[Be.KHR_MATERIALS_UNLIT]){const u=o[Be.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(s,r,n))}else{const u=r.pbrMetallicRoughness||{};if(s.color=new De(1,1,1),s.opacity=1,Array.isArray(u.baseColorFactor)){const p=u.baseColorFactor;s.color.setRGB(p[0],p[1],p[2],Dt),s.opacity=p[3]}u.baseColorTexture!==void 0&&c.push(n.assignTexture(s,"map",u.baseColorTexture,ln)),s.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,s.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(n.assignTexture(s,"metalnessMap",u.metallicRoughnessTexture)),c.push(n.assignTexture(s,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(p){return p.getMaterialType&&p.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(p){return p.extendMaterialParams&&p.extendMaterialParams(t,s)})))}r.doubleSided===!0&&(s.side=Rt);const f=r.alphaMode||Tr.OPAQUE;if(f===Tr.BLEND?(s.transparent=!0,s.depthWrite=!1):(s.transparent=!1,f===Tr.MASK&&(s.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==At&&(c.push(n.assignTexture(s,"normalMap",r.normalTexture)),s.normalScale=new ut(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;s.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==At&&(c.push(n.assignTexture(s,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(s.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==At){const u=r.emissiveFactor;s.emissive=new De().setRGB(u[0],u[1],u[2],Dt)}return r.emissiveTexture!==void 0&&a!==At&&c.push(n.assignTexture(s,"emissiveMap",r.emissiveTexture,ln)),Promise.all(c).then(function(){const u=new a(s);return r.name&&(u.name=r.name),Kt(u,r),n.associations.set(u,{materials:t}),r.extensions&&bn(o,u,r),u})}createUniqueName(t){const n=Zl.sanitizeNodeName(t||"");return n in this.nodeNamesUsed?n+"_"+ ++this.nodeNamesUsed[n]:(this.nodeNamesUsed[n]=0,n)}loadGeometries(t){const n=this,i=this.extensions,o=this.primitiveCache;function r(s){return i[Be.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(s,n).then(function(l){return ns(l,s,n)})}const a=[];for(let s=0,l=t.length;s<l;s++){const c=t[s],f=Tg(c),u=o[f];if(u)a.push(u.promise);else{let p;c.extensions&&c.extensions[Be.KHR_DRACO_MESH_COMPRESSION]?p=r(c):p=ns(new Mn,c,n),o[f]={primitive:c,promise:p},a.push(p)}}return Promise.all(a)}loadMesh(t){const n=this,i=this.json,o=this.extensions,r=i.meshes[t],a=r.primitives,s=[];for(let l=0,c=a.length;l<c;l++){const f=a[l].material===void 0?xg(this.cache):this.getDependency("material",a[l].material);s.push(f)}return s.push(n.loadGeometries(a)),Promise.all(s).then(function(l){const c=l.slice(0,l.length-1),f=l[l.length-1],u=[];for(let h=0,_=f.length;h<_;h++){const g=f[h],m=a[h];let d;const v=c[h];if(m.mode===Bt.TRIANGLES||m.mode===Bt.TRIANGLE_STRIP||m.mode===Bt.TRIANGLE_FAN||m.mode===void 0)d=r.isSkinnedMesh===!0?new zs(g,v):new lt(g,v),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),m.mode===Bt.TRIANGLE_STRIP?d.geometry=Ka(d.geometry,Us):m.mode===Bt.TRIANGLE_FAN&&(d.geometry=Ka(d.geometry,Br));else if(m.mode===Bt.LINES)d=new no(g,v);else if(m.mode===Bt.LINE_STRIP)d=new Ql(g,v);else if(m.mode===Bt.LINE_LOOP)d=new Jl(g,v);else if(m.mode===Bt.POINTS)d=new ef(g,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(d.geometry.morphAttributes).length>0&&Eg(d,r),d.name=n.createUniqueName(r.name||"mesh_"+t),Kt(d,r),m.extensions&&bn(o,d,m),n.assignFinalMaterial(d),u.push(d)}for(let h=0,_=u.length;h<_;h++)n.associations.set(u[h],{meshes:t,primitives:h});if(u.length===1)return r.extensions&&bn(o,u[0],r),u[0];const p=new Ht;r.extensions&&bn(o,p,r),n.associations.set(p,{meshes:t});for(let h=0,_=u.length;h<_;h++)p.add(u[h]);return p})}loadCamera(t){let n;const i=this.json.cameras[t],o=i[i.type];if(!o){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?n=new gn(In.radToDeg(o.yfov),o.aspectRatio||1,o.znear||1,o.zfar||2e6):i.type==="orthographic"&&(n=new Cs(-o.xmag,o.xmag,o.ymag,-o.ymag,o.znear,o.zfar)),i.name&&(n.name=this.createUniqueName(i.name)),Kt(n,i),Promise.resolve(n)}loadSkin(t){const n=this.json.skins[t],i=[];for(let o=0,r=n.joints.length;o<r;o++)i.push(this._loadNodeShallow(n.joints[o]));return n.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",n.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(o){const r=o.pop(),a=o,s=[],l=[];for(let c=0,f=a.length;c<f;c++){const u=a[c];if(u){s.push(u);const p=new Wt;r!==null&&p.fromArray(r.array,c*16),l.push(p)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',n.joints[c])}return new Vs(s,l)})}loadAnimation(t){const n=this.json,i=this,o=n.animations[t],r=o.name?o.name:"animation_"+t,a=[],s=[],l=[],c=[],f=[];for(let u=0,p=o.channels.length;u<p;u++){const h=o.channels[u],_=o.samplers[h.sampler],g=h.target,m=g.node,d=o.parameters!==void 0?o.parameters[_.input]:_.input,v=o.parameters!==void 0?o.parameters[_.output]:_.output;g.node!==void 0&&(a.push(this.getDependency("node",m)),s.push(this.getDependency("accessor",d)),l.push(this.getDependency("accessor",v)),c.push(_),f.push(g))}return Promise.all([Promise.all(a),Promise.all(s),Promise.all(l),Promise.all(c),Promise.all(f)]).then(function(u){const p=u[0],h=u[1],_=u[2],g=u[3],m=u[4],d=[];for(let x=0,M=p.length;x<M;x++){const w=p[x],R=h[x],A=_[x],P=g[x],E=m[x];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();const T=i._createAnimationTracks(w,R,A,P,E);if(T)for(let L=0;L<T.length;L++)d.push(T[L])}const v=new tf(r,void 0,d);return Kt(v,o),v})}createNodeMesh(t){const n=this.json,i=this,o=n.nodes[t];return o.mesh===void 0?null:i.getDependency("mesh",o.mesh).then(function(r){const a=i._getNodeRef(i.meshCache,o.mesh,r);return o.weights!==void 0&&a.traverse(function(s){if(s.isMesh)for(let l=0,c=o.weights.length;l<c;l++)s.morphTargetInfluences[l]=o.weights[l]}),a})}loadNode(t){const n=this.json,i=this,o=n.nodes[t],r=i._loadNodeShallow(t),a=[],s=o.children||[];for(let c=0,f=s.length;c<f;c++)a.push(i.getDependency("node",s[c]));const l=o.skin===void 0?Promise.resolve(null):i.getDependency("skin",o.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){const f=c[0],u=c[1],p=c[2];p!==null&&f.traverse(function(h){h.isSkinnedMesh&&h.bind(p,wg)});for(let h=0,_=u.length;h<_;h++)f.add(u[h]);return f})}_loadNodeShallow(t){const n=this.json,i=this.extensions,o=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const r=n.nodes[t],a=r.name?o.createUniqueName(r.name):"",s=[],l=o._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&s.push(l),r.camera!==void 0&&s.push(o.getDependency("camera",r.camera).then(function(c){return o._getNodeRef(o.cameraCache,r.camera,c)})),o._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){s.push(c)}),this.nodeCache[t]=Promise.all(s).then(function(c){let f;if(r.isBone===!0?f=new Hr:c.length>1?f=new Ht:c.length===1?f=c[0]:f=new Jt,f!==c[0])for(let u=0,p=c.length;u<p;u++)f.add(c[u]);if(r.name&&(f.userData.name=r.name,f.name=a),Kt(f,r),r.extensions&&bn(i,f,r),r.matrix!==void 0){const u=new Wt;u.fromArray(r.matrix),f.applyMatrix4(u)}else r.translation!==void 0&&f.position.fromArray(r.translation),r.rotation!==void 0&&f.quaternion.fromArray(r.rotation),r.scale!==void 0&&f.scale.fromArray(r.scale);if(!o.associations.has(f))o.associations.set(f,{});else if(r.mesh!==void 0&&o.meshCache.refs[r.mesh]>1){const u=o.associations.get(f);o.associations.set(f,{...u})}return o.associations.get(f).nodes=t,f}),this.nodeCache[t]}loadScene(t){const n=this.extensions,i=this.json.scenes[t],o=this,r=new Ht;i.name&&(r.name=o.createUniqueName(i.name)),Kt(r,i),i.extensions&&bn(n,r,i);const a=i.nodes||[],s=[];for(let l=0,c=a.length;l<c;l++)s.push(o.getDependency("node",a[l]));return Promise.all(s).then(function(l){for(let f=0,u=l.length;f<u;f++)r.add(l[f]);const c=f=>{const u=new Map;for(const[p,h]of o.associations)(p instanceof or||p instanceof Fr)&&u.set(p,h);return f.traverse(p=>{const h=o.associations.get(p);h!=null&&u.set(p,h)}),u};return o.associations=c(r),r})}_createAnimationTracks(t,n,i,o,r){const a=[],s=t.name?t.name:t.uuid,l=[];un[r.path]===un.weights?t.traverse(function(p){p.morphTargetInfluences&&l.push(p.name?p.name:p.uuid)}):l.push(s);let c;switch(un[r.path]){case un.weights:c=la;break;case un.rotation:c=fa;break;case un.translation:case un.scale:c=ca;break;default:i.itemSize===1?c=la:c=ca;break}const f=o.interpolation!==void 0?Mg[o.interpolation]:Ws,u=this._getArrayFromAccessor(i);for(let p=0,h=l.length;p<h;p++){const _=new c(l[p]+"."+un[r.path],n.array,u,f);o.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),a.push(_)}return a}_getArrayFromAccessor(t){let n=t.array;if(t.normalized){const i=qr(n.constructor),o=new Float32Array(n.length);for(let r=0,a=n.length;r<a;r++)o[r]=n[r]*i;n=o}return n}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(i){const o=this instanceof fa?vg:uc;return new o(this.times,this.values,this.getValueSize()/3,i)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Ag(e,t,n){const i=t.attributes,o=new af;if(i.POSITION!==void 0){const s=n.json.accessors[i.POSITION],l=s.min,c=s.max;if(l!==void 0&&c!==void 0){if(o.set(new ne(l[0],l[1],l[2]),new ne(c[0],c[1],c[2])),s.normalized){const f=qr(Kn[s.componentType]);o.min.multiplyScalar(f),o.max.multiplyScalar(f)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=t.targets;if(r!==void 0){const s=new ne,l=new ne;for(let c=0,f=r.length;c<f;c++){const u=r[c];if(u.POSITION!==void 0){const p=n.json.accessors[u.POSITION],h=p.min,_=p.max;if(h!==void 0&&_!==void 0){if(l.setX(Math.max(Math.abs(h[0]),Math.abs(_[0]))),l.setY(Math.max(Math.abs(h[1]),Math.abs(_[1]))),l.setZ(Math.max(Math.abs(h[2]),Math.abs(_[2]))),p.normalized){const g=qr(Kn[p.componentType]);l.multiplyScalar(g)}s.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}o.expandByVector(s)}e.boundingBox=o;const a=new sf;o.getCenter(a.center),a.radius=o.min.distanceTo(o.max)/2,e.boundingSphere=a}function ns(e,t,n){const i=t.attributes,o=[];function r(a,s){return n.getDependency("accessor",a).then(function(l){e.setAttribute(s,l)})}for(const a in i){const s=Kr[a]||a.toLowerCase();s in e.attributes||o.push(r(i[a],s))}if(t.indices!==void 0&&!e.index){const a=n.getDependency("accessor",t.indices).then(function(s){e.setIndex(s)});o.push(a)}return st.workingColorSpace!==Dt&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${st.workingColorSpace}" not supported.`),Kt(e,t),Ag(e,t,n),Promise.all(o).then(function(){return t.targets!==void 0?Sg(e,t.targets,n):e})}const yg=""+new URL("boxer-BBr-8-79.glb",import.meta.url).href,ho=new ne(1,0,0),Zn=new ne(0,1,0),ki=new ne(0,0,1),Cg=new ne(0,0,-1),dc=Math.atan(.35),Yr=new ne(0,-.014,-.069),Lg=new ne(-.022,.014,-.105),pc=55,Gi=.303,is=Math.tan(pc*Math.PI/360),Vt=(e,t)=>new Qn().setFromAxisAngle(e,t);function mo(e){const t=Vt(Zn,-dc).multiply(Vt(ki,Math.PI/2));return e==="axe"&&t.multiply(Vt(Zn,-Math.PI/2)),{rotation:t,scale:e==="lid"?.6:.68}}function kt(e,t,n){const i=ft((n-e)/(t-e),0,1);return i*i*(3-2*i)}const Pg={hook:.28,upper:.31,hammer:.4,execute:.4},Hi={drive:0,load:0,carry:0,kick:0,turn:0,returning:0,wind:0,release:0};function Ug(e){if(!e||!(e.age>=0&&e.age<e.end&&e.contact>0&&e.contact<e.end)||!Number.isFinite(e.end))return Hi;const{move:t,weapon:n}=e,i=n==="bat"||n==="axe",o=i?.4:t?Pg[t]:e.hand===-1?.07:.2,r=Math.min(1,e.age/e.contact),a=e.end-e.contact,s=e.hit?Math.min(jn,a*.25):0,l=Math.max(0,(e.age-e.contact-s)/(a-s)),c=kt(i?.26:t?.19:.11,1,l),f=kt(0,o,r),u=(Math.max(0,r-o)/(1-o))**(t?1.36:i?1.65:1.54),p=u*(1-c),h=f*(1-u),_=n==="bat"&&t!=="execute"?.57:i?.34:t?.16:0,g=kt(0,i?.29:.2,l)*(1-c)*(e.hit?_:1),m=e.hit?kt(0,.14,l)*(1-kt(.14,.46,l)):0,d=kt(o*.52,.96,r)*(1-kt(.17,.97,l));return{drive:p,load:h,carry:g,kick:m,turn:d,returning:Math.sin(c*Math.PI),wind:f,release:c}}function Dg(e,t,n){const i=e.attack,o=i?.weapon,r=i?.move==="execute",a=i?.move?!r:i?.hand===1&&o!=="bat",s={ray:new ne(-.05,r?-.22:a?.16:-.085,-1),range:r?1.1:1.8};if(!i)return s;const l=!i.aim&&n===i.hand&&i.age<i.contact&&o?e.targets(o).at(-1):void 0,c=l?{x:l.x,y:r?1.05:a?1.59:1.19,z:l.z}:i.aim;if(!c)return s;const f=new ne(c.x,c.y,c.z).project(t);return!Number.isFinite(f.x+f.y+f.z)||f.z>1||f.z<-1?s:{ray:new ne(ft(i.hand*f.x*t.aspect*is,-.72,.72),ft(f.y,-1,1)*is,-1),range:Math.hypot(c.x-e.player.x,c.z-e.player.z)}}function hc(e,t,n,i,o){const a=t.clone().sub(e),s=a.length(),l=Math.min(s,.323+n-.011);a.normalize(),l<s&&t.copy(e).addScaledVector(a,l);const c=(.323**2-n**2+l*l)/(2*l),f=Math.sqrt(Math.max(0,.323**2-c**2)),u=new ne(i,-1+o,.12);return u.addScaledVector(a,-u.dot(a)).normalize(),e.clone().addScaledVector(a,c).addScaledVector(u,f)}function jr(e,t){const n=t.clone().addScaledVector(e,-t.dot(e)).normalize().negate(),i=e.clone().negate(),o=new ne().crossVectors(n,i);return new Qn().setFromRotationMatrix(new Wt().makeBasis(i,o,n)).multiply(Vt(Zn,dc))}function Ig(e,t,n,i){const o=e==="axe",r=o?Math.atan2(.286,.67):0,a=(o?Math.hypot(.286,.67):.758)*mo(e).scale,s=t.clone().normalize(),l=n.dot(s),c=l+Math.sqrt(Math.max(0,a**2-n.lengthSq()+l**2)),f=s.multiplyScalar(c).sub(n).normalize();i.addScaledVector(f,-f.dot(i)).normalize();const u=f.clone().multiplyScalar(Math.cos(r)).addScaledVector(i,-Math.sin(r));return jr(u,i)}function Ng(e,t,{ray:n,range:i},o,r,a,s){const{drive:l,load:c,kick:f,carry:u,returning:p,release:h,turn:_}=o;let g=.53+.59*_+.15*p,m=0;const d=r==="hook",v=r==="upper",x=r==="hammer",M=r==="execute",w=x||M,R=r?(M?.399:x?.48:.413)+.046*Math.min(i,2):ft(.46+.089*i,.55,.657);if(t.lerp(n.normalize().multiplyScalar(R),l),r){const V=4*l*(1-l)*(1-h);d?(t.x+=.089*c+.084*V-.138*u,t.y+=.178*c+.027*V,t.z+=.043*c-.038*V,g+=.65*_,m=1.45*_+.57*c,s-=.82*_):v?(t.x+=.025*c-.063*V-.036*u,t.y+=-.028*c-.092*V+.122*u,t.z+=.009*c+.008*V,g-=1.08*_,s-=2.45*_+.6*c):(t.x+=(x?.086:-.101)*c+(x?.05:-.013)*V-(x?.103:.025)*u,t.y+=(x?.34:.362)*c+.089*V-.135*u,t.z+=.04*c-.047*V,g+=(x?.2:-.65)*_,m=2.58*_+1.04*c,s-=(x?1.66:.77)*_+.48*c),t.x+=.075*p,t.y+=(w?-.086:-.038)*p+(v?-.03:.029)*f,t.z+=.062*f+.029*p-.022*u}else t.x+=c*(a?.048:.017)+.041*p-.028*u,t.y+=c*(a?-.017:.006)+.013*f-.021*p+.012*u,t.z+=c*(a?.044:.014)+.042*f-.032*u+.016*p;const A=Vt(ki,s),P=Lg.clone().multiplyScalar(l),E=P.clone().addScaledVector(ki,-Gi).applyQuaternion(A),T=E.length(),L=hc(e,t,T,g,m),O=t.clone().sub(L).normalize(),F=new Qn().setFromUnitVectors(E.normalize(),O).multiply(A);t.sub(P.applyQuaternion(F));const N=F.clone().multiply(Vt(ho,-.09*(1-l))).multiply(Vt(Zn,.035*(1-l)));return{arm:F,elbow:L,rotation:N}}function Og(e,t,n,i,o){const r=e==="axe",{drive:a,load:s,kick:l,carry:c,returning:f,release:u,wind:p,turn:h}=i,_=o==="upper",g=o==="hammer",m=o==="execute",d=g||m;let v=1.28+h,x=r?2.3*h+.93*s:.96*h;_?(v-=1.84*h,x=-.74*h):d&&(v-=(m?1.82:.92)*h,x=2.87*h+.84*s);const M=new ne(r?.16:.09,.85,r?-.588:-.655).normalize(),w=jr(M,new ne(-.51,.19,-1));if(i===Hi)return{rotation:w,flare:v,high:x};const R=.39*Math.min(0,n.x),A=new ne(r?.158:.166,r?.009:-.078,r?-.423:-.336),P=r?new ne(-.68,-1,-.21):new ne(-1,.27,-.14),E=r?new ne(.016,.248,.041):new ne(.066,.077,.022),T=r?new ne(-.068,-.251,.08):new ne(-.215-R,.102,.034),L=r?new ne(.16,.88,.47):new ne(.87,.44,-.21),O=(r?ho:Zn).clone();let F=r?-.76:.6;_?(P.set(-.52,1,-.27),A.set(.159,-.13,-.358),E.set(-.034,-.069,.018),T.set(-.114-R,.19,.015),L.set(.71,r?-.22:-.12,-.91),O.set(1,.43,0).normalize(),F=r?.5:.56):d&&(P.set(g?-.94:-.2,-1,-.28),A.set(g?.174:.093,r?.041:-.039,r?-.35:-.32),E.set(g?.05:-.138,m?.3:.266,.043),T.set(g?-.118-R:-.035,-.148,.052),L.set((g?.44:-.12)+(r?0:.23),.95,r?.29:.12),O.set(1,g?-.52:-.13,0).normalize(),F=r?-.65:-.72),A.x+=.39*n.x,A.y+=(d?.28:.39)*n.y;const N=Ig(e,n,A,P),V=jr(L.normalize(),new ne(-.44,0,-1));return w.slerp(V,p*(1-u)).slerp(N,a),r||(F*=1-.68*kt(.18,.72,-n.x)),w.premultiply(Vt(O,F*(c-.15*l))),t.lerp(A,a).addScaledVector(E,s).addScaledVector(T,c),t.y+=.023*l-(d?.035:.089)*f,t.z+=.025*l+(d?-.034:.022)*f,{rotation:w,flare:v,high:x}}function Fg(){let e,t=0,n=0;return i=>(e!==i||i.time<t?n=Number(i.guard):n=ft(n+(i.guard?13:-10)*(i.time-t),0,1),e=i,t=i.time,kt(0,1,n))}function Bg(e,t,n,i,o){const r=n===1,a=e.attack,s=Ug(a),l=a?.hand===n&&s!==Hi,c=r?e.right:e.shield?"lid":null,f=l?a.weapon:c,u=a?.move,p=l?s:Hi,{drive:h,load:_,kick:g,carry:m,returning:d,turn:v}=p,x=l?0:s.turn,M=Dg(e,t,n),{ray:w}=M,R=Math.sin(i*2.85+.53*n),A=e.player.walk,P=Math.sin(e.slip/.32*Math.PI),E=Math.sin(A)*n*.013+R*.004-P*e.side*n*.043,T=e.guard?Math.max(0,...e.bursts.map(W=>W.kind==="spark"?1-kt(0,.15,W.age):0)):0,L=-.018*T+Math.sin(2*A)*.009+Math.cos(i*2.85)*.006-e.damage*.12+P*.033,O=u==="execute",F=u==="hammer"||O,N=u==="upper"?.046*s.load:O?.086*s.turn:0,V=new ne(.224-.062*v+.028*_-.019*x,-.178+(F?.15:.068)*v+(F?.11:0)*_+.02*x-N,.035-(u?.115:.068)*v+.036*_+.055*x+.018*g),k=new ne((r?.247:.227)+E-.123*o-.041*x,(r?-.165:-.145)+L+.111*o+.047*x-N,(r?-.422:-.459)+.03*o+.04*x),K=u||a?.weapon?x:0,G=kt(0,.44,-w.x)*K;!l&&!f&&(k.x+=.03*s.load+.016*K+.147*G,k.y+=.038*s.load+(O?.056:-.02)*K,!u&&a?.weapon==="bat"&&(k.y-=.094*x),k.z+=.083*K+.079*G-.044*s.load);const le=1-kt(0,.79,o+.5*_+v+.59*x);if(!f){const W=-.09+.043*R+v*.37-.39*o-.19*x+.17*d;k.z+=.029*T;const Y=Ng(V,k,M,p,l?u:void 0,r,W);return{item:f,shoulder:V,wrist:k,loose:le,...Y}}let ue,ye,he;if(f==="lid"){const W=u==="hook";if(k.set(.295+E-.077*o+(F?.167:.088)*K+.05*G,-.242+L+.075*o-.055*x,-.407-.066*o+.164*K),ue=Vt(Zn,-.36+.33*o+(W?1.15:.53)*h-.46*K).multiply(Vt(ho,.33-.24*o+(W?.07:.24)*h)).multiply(Vt(ki,-1.06)),he=0,W){const Y=mo(f),de=new ne(0,.35,-.14).multiplyScalar(Y.scale).applyQuaternion(Y.rotation).add(Yr);k.lerp(w.normalize().multiplyScalar(.565).sub(de.applyQuaternion(ue)),h),k.x+=.089*_-.104*m,k.y+=.073*_,he=.83*v}else k.lerp(w.multiplyScalar(.523).add(new ne(.104,-.041,.028)),h);k.z+=.029*_-.043*m+.051*g,ye=.1+(W?.92*v:0)}else{const W=new ne(.281+E-.059*o+.054*x,-.147+L+.054*o+.024*x,-.467+.084*x),Y=Og(f,W,w,p,u);ue=Y.rotation,ye=Y.flare,he=Y.high,k.copy(W).sub(Yr.clone().applyQuaternion(ue))}k.z+=.029*T;const We=hc(V,k,Gi,ye,he),Ke=k.clone().sub(We).normalize(),He=new Qn().setFromUnitVectors(Cg.clone().applyQuaternion(ue),Ke).multiply(ue);return{item:f,rotation:ue,arm:He,elbow:We,shoulder:V,wrist:k,loose:le}}function wr(e){const t=e==="linen",n=tt(t?400:919),i=768,o=Ct(i,i,r=>{r.fillStyle=t?"#ded2be":e==="skin"?"#c47e5d":"#b87355",r.fillRect(0,0,i,i);for(let a=0;a<1800;a++){const s=n()*i,l=n()*i,c=n()**3*69+3,f=r.createRadialGradient(s,l,0,s,l,c);f.addColorStop(0,["#1b08051d","#ffbc831f","#73101822","#5444311e"][a%4]),f.addColorStop(1,"#3a0c0900"),r.fillStyle=f,r.fillRect(s-c,l-c,2*c,2*c)}for(let a=0;a<6e3;a++){const s=n()*i,l=n()*i;r.fillStyle=a%2?"#fcebdb44":"#3f0b0661",r.fillRect(s,l,n()*2,n()*2)}if(t)for(let a=0;a<i;a+=3){r.fillStyle=a%2?"#20131563":"#20131541",r.fillRect(a,0,1,i),r.fillRect(0,a,i,1),r.fillStyle="#fffffc5f",r.fillRect(0,a+1,i,1);for(let s=0;s<i;s+=6)r.fillRect(s+a%2*3,a,1.6,2)}for(let a=0;a<(t?4200:e==="skin"?1e3:4900);a++){const s=n()*i,l=n()*i,c=3+27*n()**2;r.strokeStyle=t?a%2?"#31190c41":"#ffebcf60":"#240f0b55",r.lineWidth=n()*1.24+.4,r.beginPath(),r.moveTo(s,l),t?r.lineTo(s+c,l+n()*3-1.5):r.quadraticCurveTo(s+n()*9,l+2,s+c*.35,l+c*(e==="skin"?.26:1)),r.stroke()}for(let a=0;a<(t?73:24);a++){const s=n()*i,l=n()*i,c=n()**2*(t?13:4);r.fillStyle=a%3?"#30161389":"#661012a4";for(let f=0;f<52;f++)r.beginPath(),r.arc(s+n()**2*62,l+n()**2*41,n()**5*c+.6,0,6.29),r.fill()}qi(r,t?71:58)});return o.wrapS=o.wrapT=_n,new mt({vertexColors:!0,map:o,bumpMap:o,bumpScale:t?1.28:1.83,specularMap:o,specular:t?9537147:12560291,shininess:t?18:62})}function kg(){return{cuff:wr("linen"),forearm:wr("forearm"),skin:wr("skin"),nail:new mt({vertexColors:!0,color:12288107,shininess:28}),rain:new mt({color:10247750,specular:16777215,shininess:11})}}function Rr(e,t,n){const i=tt(n),o=e.geometry.getAttribute("position"),r=e.geometry.getAttribute("normal"),a=e.geometry.morphAttributes.position?.[0],s=Array.from({length:o.count},(p,h)=>h).filter(p=>o.getZ(p)<.237&&(!a||a.getY(p)===0&&a.getZ(p)===0)),l=new zt(new Bs(1),t,n===313?320:158),c=new Jt,f=new ne,u=new ne(0,0,1);for(let p=0;p<l.count;p++){const h=s[Math.floor(i()*s.length)],_=53e-5+.00154*i()**3;f.fromBufferAttribute(r,h),c.position.fromBufferAttribute(o,h),c.quaternion.setFromUnitVectors(u,f),c.scale.set(_,_*(1+i()*.5),_*.64),c.updateMatrix(),l.setMatrixAt(p,c.matrix)}e.add(l)}const Gg=new ne(0,0,1);function Hg(e){const t=e.geometry;if(!t.hasAttribute("skinWeight")){const r=t.getAttribute("position"),a=[],s=[];for(let l=0;l<r.count;l++){const c=r.getZ(l)-Gi,f=In.smoothstep(c,-.065,.065);a.push(0,1,0,0),s.push(1-f,f,0,0)}t.setAttribute("skinIndex",new Ls(a,4)),t.setAttribute("skinWeight",new $t(s,4))}const n=new zs(t,e.material),i=new Hr,o=new Hr;return o.position.z=Gi,i.add(o),n.add(i),n.bind(new Vs([i,o])),n.frustumCulled=!1,{forearm:n,upper:o}}function rs(e,t,n){e.add(t);for(const i of[e,t]){const o=i.geometry;if(!o.morphAttributes.position){const r=o.getAttribute("position"),a=new an(new Float32Array(r.count*3),3);for(let s=0;s<r.count;s++){const l=-r.getY(s),f=In.smoothstep(-r.getZ(s),.036,.079)*In.smoothstep(l,.001,.026),u=f*In.smoothstep(l,.025,.041);n?a.setXYZ(s,0,-.003*u,0):a.setXYZ(s,-.003*u,-.005*u,-.007*f)}o.morphAttributes.position=[a],o.morphTargetsRelative=!0}i.updateMorphTargets()}return i=>{e.morphTargetInfluences&&t.morphTargetInfluences&&(e.morphTargetInfluences[0]=t.morphTargetInfluences[0]=i)}}function os(e,t,n,i,o){function r(d,v){const x=t.getObjectByName(d);if(!x?.isMesh||!x.geometry.hasAttribute("color"))throw Error(`Модель рук — ${d}`);const M=x.clone();return M.material=v,M}const a=new Ht,s=new Ht,{forearm:l,upper:c}=Hg(r("Forearm",i.forearm));l.add(r("Cuff",i.cuff));const f=r("Fist",i.skin),u=r("Grip",i.skin),p=rs(f,r("FistNail",i.nail),!1),h=rs(u,r("GripNail",i.nail),!0);Rr(l,i.rain,313),Rr(f,i.rain,723),Rr(u,i.rain,673),s.add(f,u,r("Strap",i.cuff));const _=o===1?["bat","axe"]:["lid"];for(const d of _){const v=n[d],{scale:x,rotation:M}=mo(d);v.scale.setScalar(x),v.position.copy(Yr),v.quaternion.copy(M),s.add(v)}a.scale.x=o,a.add(l,s),e.add(a);let g,m=0;return(d,v,x,M)=>{const w=Bg(v,d,o,x,M);for(const E of _)n[E].visible=E===w.item;u.visible=!!w.item,f.visible=!w.item;const R=v.time-m,A=v.attack?.hand===o&&v.attack.age>=v.attack.contact;if(g===v&&!A&&!R&&v.time>0)return;if(g===v&&R>0&&!A){const E=w.wrist.distanceTo(s.position),T=s.quaternion.angleTo(w.rotation),L=Math.max(E/(R*7.6),T/(R*27));L>1&&(w.wrist.lerp(s.position,1-1/L),w.rotation.slerp(s.quaternion,1-1/L),w.arm.slerp(l.quaternion,1-1/L))}w.item?h(w.loose):p(w.loose),m=v.time,g=v;const P=w.shoulder.clone().sub(w.elbow).normalize().applyQuaternion(w.arm.clone().invert());c.quaternion.setFromUnitVectors(Gg,P),s.position.copy(w.wrist),l.position.copy(w.wrist),l.quaternion.copy(w.arm),s.quaternion.copy(w.rotation)}}async function zg(){const{scene:e}=await new qm().loadAsync(yg),t=new Xs,n=new gn(pc,16/9,.018,3),i=cc(),o=kg(),r=os(t,e,i,o,-1),a=os(t,e,i,o,1);t.add(new Ns(16770773,9008527,.91));function s(f,u,p,h,_){const g=new eo(h,_);return g.position.set(f,u,p),t.add(g),g}s(-2,3,-5,10668799,7.3),s(3,2,1,16764083,1.23),s(-.5,2,4,16766404,.69),s(-4,2,-1,8694015,1.57);const l=s(4,1,-5,16724770,3.8),c=Fg();return(f,u,p,h)=>{l.intensity=3.8+1.16*Math.sin(h*8),n.aspect=u.aspect,n.updateProjectionMatrix();const _=c(p);r(u,p,h,_),a(u,p,h,_),f.autoClear=!1,f.clearDepth(),f.render(t,n),f.autoClear=!0}}const Vg=""+new URL("yard-school-DNOmioU4.webp",import.meta.url).href,Wg=""+new URL("yard-sedan-DH-Pz2Bp.webp",import.meta.url).href,Xg=""+new URL("yard-doors-CfCQXFoo.webp",import.meta.url).href,Kg=""+new URL("yard-block-CZTTr2MM.webp",import.meta.url).href,qg=""+new URL("yard-road-DD02PCKi.webp",import.meta.url).href,Yg=""+new URL("yard-weeds-KsKUibDK.webp",import.meta.url).href,jg=""+new URL("yard-elm-DWqyhbZk.webp",import.meta.url).href,$g=""+new URL("yard-garage-DttUdZia.webp",import.meta.url).href,Zg=""+new URL("yard-birch-DHszStka.webp",import.meta.url).href,Qg=""+new URL("yard-relay-CIMV-EtU.webp",import.meta.url).href,Jg=""+new URL("yard-surfaces-DgqS3xqP.webp",import.meta.url).href;function e_(e,{box:t,tube:n,post:i},o,r){const a=new Mt,s=14.9,l=-21.8,c=3.12,f=.62,u=[[6,2,1,7,5,4,7,2,0,3],[7,5,0,1,3,2,6,4,5,7],[1,3,6,4,0,2,1,5,6,2]],p=tt(1717),h=10.6,_=.23,g=h-2*(h-f)/3;t(s+5.25,(h+g)/2,-6.36,9.96,h-g,30.88,4339002);for(const[M,w]of[[-12.44,18.72],[6.12,5.92]])t(s+5.25,g/2,M,9.96,g,w,2368299),t(s+5,f/2,M,10.03,f,w,4670027);t(s+5,g-.26,.04,10.06,.53,6.32,2630964);for(const M of[-1,1]){const w=.04+M*2.85;t(s+5,1.72,w,10,.5,.47,4798516),t(s+5,1.62,w,10,3.38,.46,2433323);for(const R of[15.15,19.5,23.54])i(R,w-M*.38,0,1.12,.106,6504252),i(R,w-M*.38,.87,1.04,.121,13745043)}for(const[M,w,R]of[[l,10,!1],[9.4,3,!0]])for(let A=0;A<w;A++){const P=M+A*c,E=(T,L,O=0)=>R?[s+c*A+T*c,L,M-O]:[s+O,L,P+T*c];for(let T=0;T<3;T++){if(!R&&(A===6||A===7)&&T===2)continue;const L=u[T][R?A+5:A],O=he=>(15+(L+he)*245.7)/1983,F=he=>(T+he)/3,N=he=>h-(h-f)*F(he),V=(he,We,Ke,He,W,Y)=>{a.quad(E(he,N(Ke),W),E(We,N(Ke),W),E(We,N(He),W),E(he,N(He),W),O(he),F(Ke),O(We),F(He),Y)},k=T===2?[.19,.22,.32]:[.28,.32,.43],K=[.15,.16,.17][T],G=[.83,.84,.85][T];V(0,1,0,K,0,k),V(0,1,G,1,0,k),V(0,.1,K,G,0,k),V(.91,1,K,G,0,k);const le=(R?.58:1)*(.25+1.01*p()),ue=L===2||L===5||T===0&&L===7;V(.1,.91,K,G,_,ue?[.43,.58,.92]:[1.76*le,1.08*le,.87*le]);const ye=ue?4210500:9989193;for(const he of[.105,.54,.902])t(...E(he,N((K+G)/2),.166),R?.059:.112,N(K)-N(G),R?.112:.059,ye);t(...E(.505,N(K+.133),.16),R?2.54:.12,.058,R?.12:2.54,ye);for(const he of[.1,.91]){const We=he===.1?.063:.95;a.quad(E(he,N(K)),E(he,N(K),_),E(he,N(G),_),E(he,N(G)),O(We),F(K),O(he),F(G),[.16,.14,.15])}for(const he of[K,G])a.quad(E(.1,N(he)),E(.91,N(he)),E(.91,N(he),_),E(.1,N(he),_),O(.1),F(he-.03),O(.91),F(he),[.2,.18,.18]);t(...E(.505,N(G)-.022,.045),R?2.67:.45,.074,R?.45:2.67,9994869)}}a.lit(e,o,`
      vec3 viewDir=normalize(cameraPosition-place);
      float porch=exp(-length((place-vec3(14.9,3.8,-9.32))*vec3(1.,.51,.4)));
      float wet=exp(-abs(place.x-15.13)*100.);
      float sky=pow(1.-abs(viewDir.x),3.);
      diffuseColor.rgb*=vec3(.76,.81,.94)+vec3(3.,1.4,.51)*porch;
      diffuseColor.rgb+=vec3(.064,.103,.17)*(sky+.085)*wet;
      `);for(const M of[-21.55,-15.56,-6.18,3.13,9.16]){i(s-.15,M,.44,h,.143,5589325),n([s-.15,.44,M],[s-.4,.19,M],.15,6443866);for(let w=0;w<7;w++)i(s-.15,M,.56+1.55*w,.62+1.55*w,.174,9995641)}t(s+5,h,-6.2,10.55,.18,31.65,3222581),t(s+5,h+.128,-6.2,10.61,.08,31.69,8813427);for(const M of[-18,-11,-7.2,4.2])t(17,11,M,1.12,1.3,1.51,4141876);const m=-9.32;for(let M=0;M<6;M++){const w=11.26+M*.267,R=.14*(M+1);t((w+s)/2,R/2,m,s-w,R,5.77,6641492),t(w,R-.018,m,.081,.035,5.81,10717555)}t(14.55,2.4,m,.72,3.2,6.21,4470584);const d=new Mt;d.quad([14.18,3.94,m-3.1],[14.18,3.94,m+3.1],[14.18,.83,m+3.1],[14.18,.83,m-3.1]),d.add(e,r),t(13.13,4.02,m,3.79,.31,6.74,4997184),t(13.08,4.19,m,3.99,.076,6.93,6640720);const v=Ct(768,96,M=>{M.fillStyle="#192127",M.fillRect(0,0,768,96),M.font="bold 68px Arial",M.fillStyle="#c9b69a",M.textAlign="center",M.fillText("Ш К О Л А   №  1 7",384,72),qi(M,43)}),x=new Mt;x.quad([11.2,4.2,m-1.92],[11.2,4.2,m+1.92],[11.2,3.72,m+1.92],[11.2,3.72,m-1.92]),x.add(e,v);for(const M of[-1,1]){const w=m+M*2.7;i(12.88,w,.84,3.87,.21,7626838);for(let R=0;R<6;R++)i(11.37+R*.262,w,.14*(R+1),1.04+R*.14,.041,8812663);n([11.34,1.04,w],[12.88,1.86,w],.06,11509913)}}function t_(e,{box:t,post:n,tube:i},o,r,a){const s=new Mt,l=new Mt,c=tt(3214);for(const[d,v,x,M,w]of[[-15,-45,16.9,.39,28],[6,-55,22.1,-.39,18],[-35,-12,21,1.47,30],[-43,17,14.4,1.96,25],[-9,40,17.4,3.29,33],[20,35,22,2.9,25],[40,4,13,-1.47,29]]){const R=Math.cos(M),A=Math.sin(M),P=(N,V,k=0)=>[d+(N-.5)*w*R+k*A,V,v-(N-.5)*w*A+k*R];t(...P(.5,x*.5,-4.06),w,x,8,2041653,M);const E=[.38+c()*.12,.41+c()*.17,.54+c()*.19],T=Math.min(1,Math.round(x/3)/7),L=c()<.5?1-T:0,O=c()<.5,F=[0,.167,.262,.59,.682,1];O&&F.reverse();for(let N=0;N<5;N++){const V=O?1-F[N]:F[N],k=O?1-F[N+1]:F[N+1],K=N%2===0?0:1;if(s.quad(P(V,x,K),P(k,x,K),P(k,0,K),P(V,0,K),F[N],L,F[N+1],L+T,E),K)for(const G of[V,k])t(...P(G,x/2,.45),.072,x,1.14,2437448,M)}for(const N of[-.001,1.001])s.quad(P(N,x,0),P(N,x,-8),P(N,0,-8),P(N,0,0),.7,L,1,L+T,[.21,.24,.31]);t(...P(.5,x,-3.96),w+.21,.21,8.5,1581101,M);for(let N=0;N<7;N++){const V=(N+c()*.5)/7;if(t(...P(V,x+.35,-1.6),.61,.88,1.2,1580585,M),c()<.7){const[k,,K]=P(V,0,-2),G=x+1.64+c()*1.14;n(k,K,x,G,.066,1054755);for(const le of[G,G-.48])i([k-.6,le,K],[k+.6,le,K],.059,1185574)}}}const f=s.add(e,o);f.material.onBeforeCompile=d=>{d.fragmentShader=d.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float lit=smoothstep(.028,.19,diffuseColor.r);
      vec2 window=floor(vMapUv*vec2(12.,7.));
      float curtains=fract(dot(window,vec2(.456,.832))+vColor.r*18.);
      diffuseColor.rgb*=mix(vec3(.28,.35,.47),vec3(4.1,3.5,2.6)*(.09+curtains*1.63),lit);
    `)};const u=new Mt,p=(d,v)=>[d,v,-28+.31*(d-10)];u.quad(p(3.5,14.5),p(16.5,14.5),p(16.5,1),p(3.5,1),0,0,1,1,[.32,.34,.44]),u.add(e,a),t(11.45,7.3,-32.86,13.6,14.6,10,2501430,-.301),t(11.45,14.64,-32.86,14.04,.31,10.37,3487044,-.301);for(const d of[3.58,16.42]){const[,,v]=p(d,0);n(d,v+.17,0,14.56,.21,5724507)}const h=[];for(const[d,v,x,M,w,R]of[[-9.4,7.73,-15.65,14.81,9.91,-21.2],[-9.4,7.67,-15.65,-12.6,7.3,11.8],[9.6,8.33,12.27,-12.6,7.21,11.8]])for(const A of[1.31,1.84]){const P=E=>[d+(M-d)*E,v+(w-v)*E-4*E*(1-E)*A,x+(R-x)*E];for(let E=0;E<12;E++)h.push(...P(E/12),...P((E+1)/12))}const _=new Mn;_.setAttribute("position",new $t(h,3));const g=new Gs({color:658708,transparent:!0,opacity:.67,depthWrite:!1}),m=new no(_,g);m.renderOrder=-7,e.add(m);for(const[d,v,x,M]of[[-18,-9.6,1.43,14.1],[.5,23,3.29,8],[12,-22.5,-.42,9.7]]){const w=(A,P,E=0)=>[d+Math.cos(x)*A*M+Math.sin(x)*E,P,v-Math.sin(x)*A*M+Math.cos(x)*E];t(...w(0,1.56,-2.36),M,3.12,4.68,3224388,x),t(...w(0,3.14,-2.36),M+.25,.13,5.08,4409697,x),l.quad(w(-.5,3.1),w(.5,3.1),w(.5,0),w(-.5,0),0,0,v>0?.6:1,1,[.71,.76,.9]);const R=v>0?3:5;for(let A=0;A<=R;A++){const[P,,E]=w(A/R-.5,0);n(P,E,0,3.1,.088,4405569)}}l.lit(e,r,`
    float lamp=min(distance(place,vec3(9.08,4.17,-19.34)),distance(place,vec3(-14.45,3.91,-3.76)));
    diffuseColor.rgb*=vec3(.71,.81,1.)+vec3(4.,2.,.41)*exp(-.51*max(0.,lamp-3.));
    diffuseColor.rgb*=.21+.79*smoothstep(.0,1.35,place.y);
  `)}const as=10.63,zi=11.57,n_=[[-6.3,-10.7],[6.3,-10.7],[-5.6,10.5],[5.6,10.5],[-9.6,0],[9.6,0]],Ci=1.58;function go(){const e=[];for(const t of[-1,1])for(const n of[!1,!0]){const i=(s,l=0)=>n?[t*(as+l),s]:[s,t*(zi+l)],o=n?zi:as,r=n_.filter(([s,l])=>n?l===0&&s*t>0:l*t>0).map(([s,l])=>n?l:s);let a=-o;for(const s of[...r,o+Ci]){const l=s-Ci,c=Math.ceil((l-a)/3.45);for(let f=0;f<c;f++)e.push({a:i(a+(l-a)*f/c),b:i(a+(l-a)*(f+1)/c),gate:!1});if(s<o){const f=s+Math.sign(s||t)*Ci;e.push({a:i(f),b:i(f+Math.sign(s||t)*.6,1.97),gate:!0})}a=s+Ci}}return e}function ss(e){const t=Ct(256,256,n=>{const i=tt(1071);n.lineCap="round";for(let o=0;o<=4;o++)for(let r=0;r<=4;r++){const a=o*64,s=r*64;for(const l of[!0,!1]){const c=(i()-.5)*(e?10:4),f=i();for(const[u,p]of[[e?6:8,e?"#654c43":"#191c27"],[e?3.7:4,e?f>.23?"#cab89b":"#927566":f>.5?"#5f666b":"#8d5b41"],[1.5,f>.6?"#fff0d6":"#baa592"]]){n.strokeStyle=p,n.lineWidth=u;const h=u===1.5?-1:0;n.beginPath(),n.moveTo(a+h,s+h),l?n.quadraticCurveTo(a+c+h,s+31,a+h,s+64):n.quadraticCurveTo(a+31,s+c+h,a+64,s+h),n.stroke()}}n.fillStyle=e?"#b39a79":"#3e2f29",n.fillRect(a-4,s-4,9,10),n.fillStyle="#efe2c4",n.fillRect(a-2,s-2,4,2)}});return t.wrapS=t.wrapT=_n,t}function i_(e,{box:t,tube:n,post:i}){const r=new Mt,a=new Mt,s=tt(9947),l=new Map;for(const{a:p,b:h,gate:_}of go()){const[g,m]=p,[d,v]=h,x=Math.hypot(g-d,m-v);l.set(String(p),p),_||l.set(String(h),h);const M=m===-zi&&g>-4.9&&g<1&&!_,w=_?1.98:M?.88:2.07,R=(A,P)=>[g+(d-g)*A,P-.17*Math.sin(A*Math.PI)*(M?1:.22),m+(v-m)*A];for(let A=0;A<4;A++){const P=A/4,E=P+.25,T=F=>w+(M?.09*(g+F*(d-g)):0),L=R(P,T(P)),O=R(E,T(E));r.quad(L,O,R(E,.19),R(P,.19),P*x*2.45,0,E*x*2.45,w*2.45),n(L,O,.055,7227712)}if(n(R(0,.14),R(1,.14),.045,3487289),_){n(R(1,.11),R(1,w+.03),.058,7227712),n(R(0,.17),R(1,w),.038,8475461);for(const A of[.37,1.71])i(g,m,A,A+.16,.126,12425327)}}const c=ss(!1);c.rotation=Math.PI/4;const f=r.add(e,c,{transparent:!0,opacity:.83,depthWrite:!1});f.renderOrder=-5;for(const[p,h]of l.values()){const _=h===-zi&&p>-2&&p<0?1.01:2.19;i(p,h,0,_,.087,3753296),i(p,h,_-.19,_-.079,.094,9851192),i(p,h,_,_+.03,.117,11182491),t(p,.092,h,.24,.184,.24,5524809)}for(const p of[-1,1]){const h=-8.55*p,_=-4.5*p,g=(d,v)=>[h-p*(.86*v+.22*Math.sin(d*Math.PI)*Math.sin(v*Math.PI)),2.4*(1-v)-(.81+.27*Math.sin(d*19))*Math.sin(d*Math.PI)*(1-v)*Math.sin(v*Math.PI),_+5.2*(d-.5)+.158*Math.sin(d*6.28)*Math.sin(v*4)];for(let d=0;d<10;d++)for(let v=0;v<4;v++){const x=d/10,M=(d+1)/10,w=v/4,R=(v+1)/4,A=1.16-.91*w;a.quad(g(x,w),g(M,w),g(M,R),g(x,R),x*9.5,w*5,M*9.5,R*5,[A,A,A])}for(const d of[0,1]){const v=_+5.2*(d-.5);n([h,0,v],[h,2.45,v],.115,13946307),n([h,.07,v],g(d,1),.115,7623238),n(g(d,1),g(d,0),.048,9669247);const x=[h,0,v];a.quad(g(d,0),g(d,0),g(d,1),x,0,0,1.9,5)}n(g(0,0),g(1,0),.116,13946307);for(let d=1;d<17;d++){const v=d/17;if(n(g(v-.003,0),g(v+.003,0),.127,8676944),d%5===3){const[x,M,w]=g(v,0);n([x+p*.056,M,w],[x+p*.02,M-.16-s()*.12,w+.03],.019,13286822)}}for(let d=0;d<36;d++){const v=.16+s()*2.2,x=_+(d%2?2.6:-2.6),M=s()*2.62,w=p*.052*Math.sin(M),R=.052*Math.cos(M);n([h+w,v,x+R],[h+w,v+.015+s()*.086,x+R],.013+s()*.019,8669745)}const m=p*8.9;for(let d=0;d<4;d++){const v=-4.8*p+(d-1.5)*1.46,x=1.6+d*.35;i(m,v,0,x,.097,3302498),i(m,v,x-.075,x,.104,12559767),d<3&&n([m,x-.11,v],[m,x-.11,v+1.46],.059,10905159),t(m,.064,v,.272,.128,.281,5590858)}}const u=a.add(e,ss(!0),{transparent:!0,depthWrite:!1,opacity:.79});u.renderOrder=-4}function r_(){const e=Ct(1536,1536,t=>{t.fillStyle="white",t.fillRect(0,0,1536,1536),t.translate(768,768),t.scale(38.4,38.4);function n(o,r,a,s,l,c=0){t.save(),t.translate(o,r),t.rotate(c),t.scale(a,s);const f=t.createRadialGradient(0,0,.15,0,0,1);f.addColorStop(0,"black"),f.addColorStop(.5,"#0009"),f.addColorStop(1,"#0000"),t.fillStyle=f,t.globalAlpha=l,t.fillRect(-1,-1,2,2),t.restore()}function i(o,r,a,s){const[l,c,f]=Bn[0],u=(o-l)*a/(c-a),p=(r-f)*a/(c-a);n(o+u*.46,r+p*.46,Math.hypot(u,p)*.73,s,.72,Math.atan2(p,u))}for(const{x:o,z:r}of ei){n(o,r,2.1,1.14,.91),n(o+.19,r+.34,1.89,.9,.59);for(const a of[-1,1])for(const s of[-.36,0,.36])n(o+.85*a,r+s,.19,.26,.96),i(o+.85*a,r+s,.74-s,.15)}for(const{a:[o,r],b:[a,s]}of go())n(o,r,.44,.47,.85),r<0&&o<8&&i(o,r,2.1,.12),n((o+a)/2,(r+s)/2,Math.hypot(a-o,s-r)*.88,.27,.54,Math.atan2(s-r,a-o));for(const o of[-1,1]){for(let r=0;r<4;r++){const a=-4.8*o+(r-1.5)*1.46;n(8.9*o,a,.39,.45,.96),i(8.9*o,a,1.6+r*.35,.115)}for(const r of[-2.6,2.6])n(-8.96*o,r-4.5*o,.95,.28,.97),i(-8.55*o,r-4.5*o,2.45,.14)}n(-3.89,-16.35,2.09,3.8,1,-.54),n(18,0,6.6,3.9,.67);for(const[o,r]of[[-12.1,-8.51],[-15,-18],[12.4,-17],[1,16]])n(o,r,1.66,1.74,.94);n(12.54,-9.32,2.54,5.3,1),n(14.98,-6.2,1.6,32,1);for(const[o,,r]of Bn)n(o,r,1.4,1.36,1)});return e.colorSpace=pn,e}function o_(){const t=tt(2912),n=new Uint8Array(4*512*512),i=new Float32Array(512*512);for(const[a,s]of[[4,135],[8,89],[16,57],[32,46],[64,32],[128,23],[256,18]]){const l=Float32Array.from({length:a*a},()=>t()-.5),c=(f,u)=>l[f%a+u%a*a];for(let f=0;f<512*512;f++){const u=f%512*a/512,p=Math.floor(f/512)*a/512,h=Math.floor(u),_=Math.floor(p),g=u-h,m=p-_;i[f]+=s*((c(h,_)*(1-g)+c(h+1,_)*g)*(1-m)+(c(h,_+1)*(1-g)+c(h+1,_+1)*g)*m)}}const o=a=>In.clamp(Math.round(a),0,255);for(let a=0;a<512*512;a++){const s=i[a-a%512+(a+1)%512]-i[a],l=i[(a+512)%(512*512)]-i[a],c=4*a;n[c]=o(i[a]+127),n[c+1]=o(128+s*3+t()*39-19),n[c+2]=o(128+l*3+t()*39-19),n[c+3]=t()*255}const r=new cf(n,512,512);return r.wrapS=r.wrapT=_n,r.magFilter=jt,r.minFilter=hn,r.generateMipmaps=!0,r.needsUpdate=!0,r}const a_=`
  uniform sampler2D pool,road,noise,shadow,depthMap,surfaces;
  uniform float nearPlane;
  uniform vec3 lamps[10];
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
    float tilt=(light.y-ray.y)*mix(.74,1.19,smoothstep(1.,5.,lamp.y));
    vec2 lobe=vec2(side*spread,tilt)+warp;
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
    float coarse=texture2D(road,p.yx*.068,-.55).r;
    float scuff=texture2D(road,p*vec2(.041,.122)+.47,-.6).r;
    float track=length(vec2(p.x-5.8,max(0.,abs(p.y)-4.5)));
    float lane=1.-smoothstep(2.6,2.63,abs(track-5.8)+.065*(coarse-.26));
    float strips=marking(fract((track-3.2)/1.04+.5)-.5,.033)*lane;
    float arc=marking(length(p)-3.,.043);
    float field=max(arc,marking(p.y,.037))*(1.-lane*.92);
    float paint=max(strips,field)*smoothstep(.12,.32,scuff+depth.r*.23-.11);
    float outer=smoothstep(.0,1.8,max(abs(p.x)-9.8,abs(p.y)-10.7));
    vec3 albedo=mix(vec3(.014,.019,.027),vec3(.083,.017,.018),lane);
    float seam=marking(fract((track-3.2)/1.04+scuff*.013)-.5,.007)*lane;
    albedo*=1.-.61*seam*smoothstep(.19,.31,coarse);
    albedo=mix(albedo,vec3(.255,.212,.172),paint*.91);
    albedo=mix(albedo,vec3(.023,.021,.027),outer*.86);
    float grit=mix(stone,scuff,lane*.53);
    float pavement=smoothstep(10.49,10.53,abs(p.x))*(1.-smoothstep(10.62,10.65,abs(p.y)));
    if(pavement>0.){
      vec2 tile=1.-abs(mod((p+vec2(.2,.37))/vec2(4.8,1.2),2.)-1.);
      vec3 slab=texture2D(surfaces,vec2(tile.x,.253+tile.y*.244)).rgb;
      albedo=mix(albedo,slab*vec3(.19,.21,.25),pavement);
      grit=mix(grit,slab.r+.079,pavement);
    }
    float level=depth.r+.41*(pebble.r-.5)-.46*(grit-.26)-.048*lane-.055*outer;
    float water=smoothstep(.442,.481,level);
    float rough=(1.-water)*(.46+.22*lane)+.043;
    float occlusion=texture2D(shadow,.5+vec2(p.x,-p.y)*.025).r;
    vec2 ring=splash(p*3.71)*(1.-smoothstep(3.,11.,dist))*water;
    vec2 slope=(depth.gb-.5)*.8+(pebble.gb-.5)*.62+vec2(grit-.25,coarse-.25)*.36;
    vec2 wave=slope*(rough+.064)+.041*ring+(pebble.ag-.5)*vec2(.053,.102)+vec2(scuff-.26,coarse-.26)*.052;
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
    vec3 color=albedo*(.1+3.1*grit)*(.18+2.9*coarse)*(.68+.81*depth.r)*(.69-.47*water);
    color+=reflection*(.045+.26*fresnel+.33*water)*(.19+pebble.a+1.16*scuff);
    vec2 warp=wave*vec2(1.16,4.35)+vec2(.28,2.6)*(grain-.265);
    float cold=streak(lamps[0],ray,warp,3.2)+streak(lamps[1],ray,warp,3.7)+streak(lamps[2],ray,warp,4.);
    float warm=streak(lamps[3],ray,warp,4.5)+streak(lamps[4],ray,warp,8.)+streak(lamps[5],ray,warp,8.);
    float blue=streak(lamps[6],ray,warp,7.)*(.19+pulse*1.92);
    float red=streak(lamps[7],ray,warp,7.)*(2.11-pulse*1.92);
    warm+=.67*(streak(lamps[8],ray,warp,5.3)+streak(lamps[9],ray,warp,5.3));
    vec3 lights=vec3(.49,.69,1.)*cold+vec3(1.,.51,.19)*warm+vec3(.025,.16,1.)*blue+vec3(1.,.025,.043)*red;
    float spark=smoothstep(.16,.42,scuff+pebble.g*.47-.224);
    color+=lights*(.08+water*.85+spark*1.68);
    color+=pow(max(.0,grain*1.98+pebble.a*.42-.255),12.)*vec3(.19,.178,.217)*(1.-water);
    color*=1.-outer*.49;
    color+=vec3(.046,.06,.085)*(.12+.68*pebble.a)*dot(ring,ring)*(.4+cold+warm);
    color+=vec3(.02,.031,.066)*exp(-length(p-lamps[0].xz)*.155)*grit*4.;
    color+=vec3(.084,.029,.008)*exp(-length(p-lamps[3].xz)*.31)*grit*4.;
    color+=vec3(.21,.097,.022)*exp(-length(p-vec2(16.32,0.))*.83)*grit*4.;
    float sodium=min(distance(p,lamps[8].xz),distance(p,lamps[9].xz));
    color+=vec3(.38,.132,.029)*exp(-sodium*.43)*grit;
    color*=.09+.91*occlusion;
    color=mix(color,vec3(.022,.035,.063),smoothstep(18.,46.,dist));
    gl_FragColor=vec4(color,1.);
    #include <colorspace_fragment>
  }`;function s_(e,t,n,i,o){const r=new On(1,1,{depthTexture:new Qr(1,1)}),a={pool:{value:r.texture},depthMap:{value:r.depthTexture},nearPlane:{value:0},road:{value:t},surfaces:{value:o},noise:{value:i},shadow:{value:r_()},lamps:{value:[...Bn,tc,...ec,...Js,...nc].map(c=>new ne(...c))},t:{value:0},pulse:{value:0}},s=new lt(new Qt(104,104),new It({uniforms:a,vertexShader:`
      varying vec3 pos;
      varying vec4 proj;
      void main(){
        pos=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
        proj=gl_Position;
      }`,fragmentShader:a_}));s.rotation.x=-Math.PI*.5,e.add(s);const l=c_(e,s,n,r);return(c,f,u,p)=>{a.t.value=u,a.pulse.value=p,a.nearPlane.value=f.near,l(c,f)}}function c_(e,t,n,i){const o=new ut,r=new gn;return(a,s)=>{a.getDrawingBufferSize(o);const l=Math.min(.56,640/o.x,400/o.y);i.setSize(Math.max(1,Math.round(o.x*l)),Math.max(1,Math.round(o.y*l))),r.copy(s,!1),r.position.y*=-1,r.quaternion.x*=-1,r.quaternion.z*=-1;const c=a.getRenderTarget(),f=n.visible,u=t.visible;t.visible=n.visible=!1;try{a.setRenderTarget(i),a.render(e,r)}finally{a.setRenderTarget(c),t.visible=u,n.visible=f}}}const mc=.479,gc=.314;function l_(e,{tube:t},n){const{x:i,z:o}=ei[1],r=mc+2*gc,a=(g,m,d=0)=>[i+g,r+m,o-.36+d],s=new fn(.69,.318,.32,22,10,8),{position:l,uv:c}=s.attributes,f=new ne,u=new ne,p=new ne(.26,.074,.075),h=p.clone().negate();for(let g=0;g<l.count;g++){f.fromBufferAttribute(l,g),u.copy(f).clamp(h,p),f.sub(u).setLength(.085).add(u);const m=Math.sin(f.y*72+f.x*19)*Math.sin(f.x*12-f.y*8);f.z*=1+.071*m-.11*Math.exp(-((Math.abs(f.x)-.18)**2)*720),f.y-=Math.max(0,f.y)*(.18*Math.cos(8*f.x)+.05*m),l.setXYZ(g,f.x,f.y,f.z),c.setXY(g,c.getX(g)*.19,c.getY(g)*.081)}s.computeVertexNormals();const _=new lt(s,new mt({color:14308399,map:n,specular:12294288,specularMap:n,bumpMap:n,bumpScale:.072}));_.position.set(...a(0,.158)),e.add(_);for(const g of[-1,1]){const m=g*.184;t(a(0,.292),a(g*.24,.328),.014,2301473);for(const d of[-.16,.16])t(a(m,.009,d*.72),a(m,.074,d),.038,12423259),t(a(m,.074,d),a(m,.26,d),.041,15187326),t(a(m,.26,d),a(g*.119,.44,d*.37),.028,15977360),t(a(m,.217,d),a(m,.245,d),.047,4271141),t(a(0,.117,d*1.04),a(g*.245,.119,d*1.04),.009,12814691);t(a(-.123,.44,g*.06),a(.123,.44,g*.06),.045,3744030)}}function f_(e,t,n,i){const{box:o,tube:r,post:a}=t;l_(e,t,i);const s=new Mt;for(const{x:l,z:c}of ei)for(let f=0;f<3;f++){const u=mc+f*gc,p=c+.533-.36*f,h=(g,m=0,d=0)=>[l+1.263*g,u+m,p+d],_=.754+f*.084;s.quad(h(-1),h(1),h(1,-.11),h(-1,-.11),0,_,1,_+.074),s.quad(h(-1,0,-.34),h(1,0,-.34),h(1),h(-1),.08,_,.92,_+.074),s.quad(h(1,0,-.34),h(-1,0,-.34),h(-1,-.11,-.34),h(1,-.11,-.34),0,_,1,_+.074);for(const g of[-1,1]){const m=l+g*.85;s.quad(h(g),h(g,0,-.34),h(g,-.11,-.34),h(g,-.11),.17,_,.31,_+.074),r([m+g*.32,u-.13,p-.12],[m,.05,p-.14],.037,6050123),o(m,.032,p-.17,.21,.064,.22,7492673),r([m,u-.044,p],[m,u-.044,p+.018],.04,12826018)}}for(const l of[-1,1]){const c=.04+l*2.6,f=(h,_)=>[h,_,c],u=l>0?0:1;s.quad(f(14.9,3.41),f(25,3.41),f(25,0),f(14.9,0),u,0,1-u,.496),r(f(14.9,3.05),f(25,3.05),.094,5525847),r(f(14.9,2.87),f(25,2.87),.061,10322283);for(const h of[15.1,18.2,21.3,24.4])a(h,c-l*.042,2.79,3.2,.048,2106155),l>0&&o(h,3.37,.04,.17,.096,5.2,6971742);const p=.04+l*2.11;o(12.4,.009,p,2.35,.018,.32,461586);for(let h=0;h<24;h++)o(11.25+h*.1,.023,p,.046,.022,.334,6842215)}for(const l of[16.32,22])o(l,3.37,.04,.29,.09,1.24,5589059);for(let l=0;l<6;l++){const c=11.26+l*.267,f=.14*(l+1),u=(_,g=0,m=0)=>[c+m,f+g,-9.32+_*2.885],p=l%2,h=.51+l%3*.061;s.quad(u(-1,-.02,-.004),u(1,-.02,-.004),u(1,-.14,-.004),u(-1,-.14,-.004),p,h,1-p,h+.034),s.quad(u(-1,.004,.269),u(1,.004,.269),u(1,.004),u(-1,.004),p,h,1-p,h+.058)}s.lit(e,n,`
      vec3 eye=normalize(cameraPosition-place);
      float top=abs(normalize(cross(dFdx(place),dFdy(place))).y);
      if(place.x>14.){
        vec3 d=place-vec3(16.32,3.32,0.);
        float fixture=1./(1.+d.x*d.x*.41+d.y*d.y*.29);
        float rear=1./(1.+pow(abs(place.x-22.),2.)*.7+d.y*d.y*.24);
        diffuseColor.rgb*=vec3(.066,.098,.16)+vec3(1.,.51,.19)*fixture+vec3(.21,.36,.48)*rear;
        diffuseColor.rgb*=.21+.79*smoothstep(.0,1.31,place.y);
      }else if(place.x>10.){
        diffuseColor.rgb*=vec3(.26,.26,.31)+vec3(1.28,.6,.19)*exp(-abs(place.z+9.32)*.51);
      }else{
        vec3 lamp=normalize(vec3(-9.4,8.66,-15.65)-place);
        float shine=pow(max(0.,dot(eye,lamp*vec3(-1.,1.,-1.))),13.);
        diffuseColor.rgb*=vec3(.48,.62,.75)+top*.35;
        diffuseColor.rgb+=top*vec3(.24,.4,.65)*shine;
        diffuseColor.rgb*=.14+.86*smoothstep(.55,1.23,length((place-vec3(3.,1.107,-2.66))*vec3(2.6,6.,5.6)));
      }
      `)}function u_(e){const t=new Mt;for(const[i,o,r]of Bn){const a=-i*.79,s=-r*.49,l=(c,f)=>[i+a*f+c*(.86+f*7),o-f*o,r+s*f-c*(.35+f*3.8)*Math.sign(i*r)];for(let c=0;c<8;c++){const f=c/8,u=(c+1)/8;t.quad(l(-1,f),l(1,f),l(1,u),l(-1,u),0,f,1,u)}}const n=Ct(256,128,i=>{const o=tt(772),r=i.createLinearGradient(0,0,0,128);r.addColorStop(0,"#b1ceff77"),r.addColorStop(.35,"#9cc0ff38"),r.addColorStop(1,"#7899ff00"),i.fillStyle=r;for(let a=0;a<256;a++)i.globalAlpha=(.51+.26*o()+.16*Math.sin(a*.142))*Math.sin(Math.PI*a/256)**2,i.fillRect(a,0,1,128)});t.add(e,n,{transparent:!0,blending:vn,depthWrite:!1,fog:!1}).renderOrder=-7}function d_(e,t){u_(e);const n=new lt(new li(64,44,24,0,Math.PI*2,0,1.66),new It({uniforms:{clouds:{value:t}},side:Ut,depthWrite:!1,vertexShader:`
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
          float cloud=smoothstep(.37,.96,mass);
          vec3 night=mix(vec3(.002,.004,.014),vec3(.05,.074,.12),exp(-3.9*max(.0,d.y)));
          float city=exp(-5.*length(d.xz-vec2(.11,-.95)));
          night+=vec3(.14,.083,.05)*city*exp(-3.5*max(.0,d.y));
          gl_FragColor=vec4(night*(.38+1.01*cloud),1.);
          #include <colorspace_fragment>
        }`}));n.renderOrder=1,e.add(n)}function p_(e,t){const n=new Mt,i=tt(1710);for(const[r,a,s,l,c]of[[-11.87,3.64,-8.65,3.7,.28],[-14.7,2.71,-18,3.21,.18],[12.61,2.58,-16.9,3.31,.14],[.05,2.1,-21.1,2.91,.13],[-13.3,4.24,8.4,4.1,.26],[.93,2.47,16,2.86,.22],[12.17,3.7,14.2,4.25,.34],[-11.6,0,-6.31,1.24,.24],[-3.9,0,-12.64,.59,.24],[2.4,0,-12.56,1.24,.31],[11.81,0,-3.4,1.45,.29],[-10.91,0,3.61,1.35,.34],[2.24,0,12.5,1.2,.28],[11.7,0,5.3,1.81,.28]])for(let f=0;f<(a>0?16:9);f++){const u=f*2.4,p=l*(.43+i()*.54),h=l*(.49+i()*.49),_=a>0?l*(f%4)*.27:0,g=a>0?l*(.64*i()-.35):-.07,m=(v,x)=>[r+Math.cos(u)*v*p+Math.sin(u)*x*l*.07,a+_+x*h+v*g,s+Math.sin(u)*v*p-Math.cos(u)*x*l*.07],d=c*(.34+i());n.quad(m(0,1),m(1,1),m(1,0),m(0,0),0,0,1,1,[d*.69,d*.82,d*1.14])}const o=n.add(e,t,{alphaTest:.32});o.geometry.computeVertexNormals(),o.material.onBeforeCompile=r=>{const a=`#include <common>
varying float facing;`;r.vertexShader=r.vertexShader.replace("#include <common>",a).replace("#include <begin_vertex>",`#include <begin_vertex>
facing=abs(dot(normal,normalize(cameraPosition-position)));`),r.fragmentShader=r.fragmentShader.replace("#include <common>",a).replace("#include <alphatest_fragment>",`diffuseColor.a*=smoothstep(.06,.32,facing);
#include <alphatest_fragment>`)}}function h_(e,t,n,{box:i}){const o=tt(107),r=new Mt,a=new Mt;function s(u,p,h,_,g){const m=(x,M)=>[u+Math.cos(_)*x*g,M,p-Math.sin(_)*x*g],d=[.21,.32,.49],v=h-(h+.12)*.72;r.quad(m(-.22,h),m(.78,h),m(.78,v),m(-.22,v),0,0,1,.72,d),r.quad(m(-.08,v),m(.17,v),m(.17,-.12),m(-.08,-.12),.14,.72,.39,1,d)}for(const[u,p,h,_,g]of[[-12.1,-8.51,13.8,.46,7.17],[-15,-18,10,.63,-6],[-13.4,8.5,15,2.1,14],[12,14.4,13,3.98,-12],[12.4,-17,9,-.74,6],[1,16,9,2.91,6],[.18,-21,7.3,-.26,-5.6],[12.1,-22,12.2,-.26,8]])s(u,p,h,_,g);for(let u=0;u<25;u++){const p=2*Math.PI*u/25,h=Math.sin(p)*(23+7*o()),_=Math.cos(p)*(26+9*o());h>11&&_<14&&_>-25||Math.abs(h)<10&&_<0||s(h,_,5+8*o(),p+Math.PI,(u%2?1:-1)*(4+3.4*o()))}r.add(e,t,{alphaTest:.38});const l=new Mt;function c(u,p,h,_,g,m){const d=Math.cos(h)*_*.5,v=Math.sin(h)*_*.5;l.quad([u-d,g,p-v],[u+d,g,p+v],[u+d,-.036,p+v],[u-d,-.036,p-v],0,0,1,1,[m,m,m*1.29])}for(const{a:[u,p],b:[h,_],gate:g}of go()){if(g)continue;const m=Math.atan2(_-p,h-u),d=Math.hypot(h-u,_-p),v=_===p?0:Math.sign(u),x=_===p?Math.sign(p):0;i((u+h)/2+v*.13,.066,(p+_)/2+x*.13,d-.033,.132,.24,6576468,-m);for(let M=0;M<6;M++){const w=o(),R=M%2?.33:-.13;c(u+w*(h-u)+v*R,p+w*(_-p)+x*R,m+.61*o()-.3,.5+o()*.77,.14+o()**2*.37,.38+o()*.69)}}for(let u=0;u<136;u++){const p=u/136*Math.PI*2,h=Math.sin(p)*(14+o()*7),_=Math.cos(p)*(15+o()*8),g=.73*o()+.29,m=.21+o()*.23;h>10&&_<12||_<0&&h>-9&&h<0||_<-12&&Math.abs(h-6.3)<2.8||h<-10&&Math.abs(_)<2.5||_>12&&Math.abs(Math.abs(h)-5.6)<2||c(h,_,-p,3.3,g,m)}for(let u=0;u<86;u++){const p=u/86*Math.PI*2;c(Math.sin(p)*30,Math.cos(p)*32,-p,5.91,1.21+o(),.14)}l.add(e,n,{alphaTest:.38});const f=Ct(128,128,u=>{const p=new Path2D("M64 99 L26 105 L31 91 L4 65 L18 60 L15 38 L39 48 L47 77 L39 24 L55 34 L64 3 L75 35 L87 25 L82 67 L97 45 L114 47 L109 64 L124 69 L95 90 L98 105 Z"),h=u.createLinearGradient(28,11,101,108);h.addColorStop(0,"#efbb69"),h.addColorStop(.42,"#9b5126"),h.addColorStop(.71,"#683819"),h.addColorStop(1,"#bb7432"),u.fillStyle=h,u.fill(p),u.strokeStyle="#ffcb7a",u.lineWidth=2,u.stroke(p),u.stroke(new Path2D("M66 126 L64 25 M64 95 L24 59 M65 94 L104 64"))});for(let u=0;u<980;u++){const p=o()*6.28,h=u%3!==0,_=o()<.5?1:-1;let g=20.8*o()-10.4,m=22.8*o()-11.4;h&&(o()<.5?g=_*(10.3-2.4*o()**3):m=_*(11.17-2.3*o()**3));const d=.024+.053*o(),v=Math.sin(p)*d,x=Math.cos(p)*d,M=(R,A)=>[g+R*v+A*x,.006+.004*R-.002*A,m+R*x-A*v],w=o()**2*.63+.06;a.quad(M(-1,-1),M(1,-1),M(1,1),M(-1,1),0,0,1,1,[w,w*1.13,w*1.26])}a.add(e,f,{alphaTest:.35})}function m_(e){const t=tt(1023),n=new Mn,i=[];for(let a=0;a<3350;a++){const s=27*t()-13.5,l=29*t()-14.5,c=13*t(),f=.08+.156*t();i.push(s,c,l,s+.16*f,c,l)}n.setAttribute("position",new $t(i,3));const o={value:0},r=new no(n,new It({uniforms:{time:o},transparent:!0,blending:vn,depthWrite:!1,vertexShader:`
      uniform float time;
      varying float strength;
      void main(){
        vec3 p=position;
        float offset=mod(float(gl_VertexID),2.);
        float d=.09+.13*fract(sin(p.z*31.)*417.73);
        p.y=mod(p.y-time*(7.2+11.7*d),13.)-offset*d;
        p.x+=.12*sin(p.z)-.079*p.y;
        float light=1.-smoothstep(1.,13.,distance(p.xz,vec2(-10.,-14.)));
        float amber=1.-smoothstep(.6,5.,distance(p.xz,vec2(12.,-9.)));
        strength=(.059+.129*offset+.22*light+.19*amber)*smoothstep(.85,3.2,distance(p,cameraPosition))*smoothstep(-.05,.16,p.y);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      varying float strength;
      void main(){
        gl_FragColor=vec4(.7,.82,1.,strength);
      }`}));return e.add(r),{drops:r,time:o}}async function g_(e){const t=new to,[n,i,o,r,a,s,l,c,f,u,p]=await Promise.all([Vg,Wg,Xg,Kg,qg,jg,$g,Yg,Zg,Qg,Jg].map(async v=>{const x=await t.loadAsync(v);return x.colorSpace=ln,x}));n.anisotropy=i.anisotropy=p.anisotropy=4,f.anisotropy=2,a.wrapS=a.wrapT=Jr,a.anisotropy=2,a.colorSpace=pn,e.background=new De(2504018),e.fog=new lf(2636114,.019);const h=o_();d_(e,h);const _=G0(e,a);e_(e,_,n,o),t_(e,_,r,l,u),f_(e,_,p,a),i_(e,_);const g=X0(e,_,i,a);p_(e,f),h_(e,s,c,_),_.finish();const m=m_(e),d=s_(e,a,m.drops,h,p);return(v,x,M)=>{const w=g(M);m.time.value=M,d(v,x,M,w)}}async function __(){const e=Object.assign({"../assets/cast/kaban-actions.png":u0,"../assets/cast/kaban-down.png":d0,"../assets/cast/kaban-run.png":p0,"../assets/cast/red-contact.png":h0,"../assets/cast/red-down.png":m0,"../assets/cast/red-hit.png":g0,"../assets/cast/red-run.png":_0,"../assets/cast/red-wind.png":v0,"../assets/cast/zina-actions.png":M0,"../assets/cast/zina-run.png":x0,"../assets/inbetweens/kaban-mid-actions.png":S0,"../assets/inbetweens/kaban-mid-run.png":E0,"../assets/inbetweens/red-mid-actions.png":T0,"../assets/inbetweens/red-mid-run.png":b0,"../assets/inbetweens/zina-mid-actions.png":w0,"../assets/inbetweens/zina-mid-run.png":R0,"../assets/outsiders/coach-counter.png":A0,"../assets/outsiders/coach-finish.png":y0,"../assets/outsiders/coach-keys.png":C0,"../assets/outsiders/coach-mid.png":L0,"../assets/outsiders/coach-run.png":P0,"../assets/outsiders/fish-finish.png":U0,"../assets/outsiders/fish-keys.png":D0,"../assets/outsiders/fish-run.png":I0,"../assets/outsiders/welder-finish.png":N0,"../assets/outsiders/welder-keys.png":O0,"../assets/outsiders/welder-mid.png":F0,"../assets/outsiders/welder-run.png":B0}),t=new to;async function n(_){const g=await t.loadAsync(_);return g.colorSpace=ln,g}const[i,o,r]=await Promise.all([n(rm),n(om),Promise.all(Object.entries(e).map(async([_,g])=>[_.split("/").pop(),await n(g)]))]),a=new Map(r),s={map:i,geo:qa("stance")},l={map:o,geo:qa("follow")},c=Zt.map(_=>{const g={};for(const m of Object.keys(_)){const d=_[m],v=a.get(d.file);if(!v)throw Error(`Отсутствует лист ${d.file}`);const{width:x,height:M}=v.image;g[m]={map:v,geo:rc(d,x,M)}}return g}),f={geo:new Qt(Gt.width,Gt.height),map:Ct(Gt.width*Gt.density,Gt.height*Gt.density*Zt.length,_=>{for(const[g,{down:m}]of Zt.entries()){const[d,v,x,M]=m.rect,[w,R,A,P]=gm(m,g);_.drawImage(c[g].down.map.image,d,v,x,M,w,R,A,P)}})},u=new De(lo),p=Ct(128,128,_=>{const g=_.createRadialGradient(64,64,6,64,64,64);g.addColorStop(0,"#000008ef"),g.addColorStop(1,"#00000000"),_.fillStyle=g,_.fillRect(0,0,128,128)});function h(_){const g=new At({map:s.map,transparent:!0,alphaTest:.3,side:Rt,forceSinglePass:!0}),m=new lt(s.geo,g),d=q0(_,m),v=k0(g),x=new lt(new Qt(2.42,1.3),new At({map:p,transparent:!0,depthWrite:!1}));return x.rotation.x=-Math.PI*.5,x.renderOrder=-2,_.add(m,x),(M,w,R)=>{if(m.visible=x.visible=$0(M),!M||!m.visible)return d();const A=M.phase==="down"?Q0(M):void 0,P=mm(M,A?.grounded),E=P==="stance"?s:P==="follow"?l:c[M.role][P],T=ft(M.flinch/.2,0,1);m.geometry=E.geo,m.material.map=E.map,m.material.color.setRGB(1+.18*T,1-.31*T,1-.34*T).lerp(u,A?.turn??0),m.position.set(A?.x??M.x,A?.y??ci,A?.z??M.z),m.rotation.set(A?.pitch??0,A?-M.angle:Math.atan2(w.x-M.x,w.z-M.z),A?.roll??.109*T,"YXZ"),v(M,m.rotation.y,R,A?.turn??0),m.scale.y=A||M.walk>0?1:1+.007*Math.sin(R*5+M.role),d(A?.turn),x.position.set(M.x,.014,M.z),x.material.opacity=A?ft(.88-A.y*.55,.19,.8):.58}}return{actor:h,landed:f,frames:c}}async function v_(e){const t=new Xh({canvas:e,antialias:!1,alpha:!1}),n=new Xs,i=new gn(64,16/9,.06,88);function o(){i.aspect=innerWidth/innerHeight,i.updateProjectionMatrix(),t.setSize(innerWidth,innerHeight,!1)}o(),window.addEventListener("resize",o);const[{actor:r,landed:a,frames:s},l,c]=await Promise.all([__(),g_(n),zg()]),f=[r(n)],u=Km(n,s),p=Xm(n,a.geo,a.map);return(h,_)=>{const g=h.player,m=h.damage*.12+Math.max(0,h.freeze)*.23,d=J0(h.bursts);i.fov=64+4.8*d,i.updateProjectionMatrix();const v=Math.sin(h.slip/.32*Math.PI);for(i.position.set(g.x,1.49+Math.sin(g.walk*2)*.018-.283*v,g.z),i.rotation.set(g.pitch+m+d*.047,-g.yaw,-.043*d-m*.4-h.side*.135*v,"YXZ");f.length<h.enemies.length;)f.push(r(n));for(const[x,M]of f.entries())M(h.enemies[x],g,_);u(h),p(h),l(t,i,_),t.render(n,i),c(t,i,h,_)}}function nt(e){const t=document.querySelector(e);if(!t)throw Error(e);return t}const kn=nt("canvas"),Yi=nt("#menu"),sn=nt("#fight"),Mi=nt("#practice"),M_=nt("#training"),x_=nt("#wave span"),S_=nt("#reticle"),ji=nt("#hud"),_c=nt("h1"),_o=nt("h2"),E_=nt("#health strong"),T_=nt("#health"),b_=nt("#score"),cs=nt("aside"),w_=nt("#hurt"),vc=r0(nt("#lens")),di=o0(),ls=nt("#record"),R_=nt("#wave strong"),A_=nt("#between"),y_=nt("#gear"),Li=nt("#warning");let $i=!1;function vo(){const{waves:e,score:t}=di.value;if(Mi.textContent=oe instanceof yt?"К ВОЛНАМ [T]":"СПАРРИНГ [T]",oe instanceof yt){ls.textContent="СПАРРИНГ   /   БЕЗ ЗАПИСИ РЕКОРДА";return}ls.textContent=di.exists?`${$i?"НОВЫЙ ":""}РЕКОРД   •   ВОЛН ${e}   /   ОЧКОВ ${t}${di.saved?"":"   •   ДО ПЕРЕЗАГРУЗКИ"}`:"БЕСКОНЕЧНЫЕ ВОЛНЫ    /    P — ПАУЗА"}let pi=0,oe=new so;vo();oe.enemies=[Cn(-.1,.31),Cn(-1.8,-.81,5),Cn(1.14,-.91,3),Cn(-.85,-.34,4)];oe.enemies[0].phase="wind";oe.enemies[0].timer=.4;oe.player.yaw=-.42;oe.player.z=2.77;oe.player.pitch=-.19;let ot="start",An,$r;const cn=new Set,hi=nt("#music input"),Mc=nt("#music strong"),fs=nt("#music-status"),Zi=l0((e,t)=>{hi.checked=e,hi.disabled=t==="unavailable",hi.dataset.track=t,Mc.textContent=t==="unavailable"?"НЕТ ЗВУКОВОЙ ДОРОЖКИ":e?"МУЗЫКА ВКЛ":"МУЗЫКА ВЫКЛ"});let us=0;function xc(){hi.disabled||(Zi.toggle(),ot==="play"&&(fs.textContent=Mc.textContent,clearTimeout(us),us=window.setTimeout(()=>{fs.textContent=""},1100)))}hi.onchange=xc;const Gn=a0();let Pi=!1;function Mo(){ot==="play"&&(ot="pause",Yi.hidden=!1,ji.hidden=!0,cn.clear(),oe.block(!1),vo(),_c.textContent="ПАУЗА",_o.textContent="Бой приостановлен",sn.textContent="ПРОДОЛЖИТЬ",document.pointerLockElement&&document.exitPointerLock(),An?.suspend())}function Vi(e,t=!1){if(!(ot==="play"||sn.disabled)){(ot!=="pause"||t)&&(oe=oe instanceof yt!==t?new yt(oe instanceof yt?oe.slot:0):new so,pi=0,$i=!1),ot="play",Yi.hidden=!0,ji.hidden=!1,cn.clear();try{An||(An=new AudioContext,$r=s0(An)),An.resume(),Zi.play(An,f0)}catch{$r=void 0}Sc(e)}}function Sc(e){document.pointerLockElement||!kn.requestPointerLock||(Gn.button(e),kn.requestPointerLock()?.catch(()=>Gn.button()))}sn.onclick=e=>Vi(e);Mi.onclick=e=>Vi(e,!0);document.addEventListener("pointerlockerror",()=>Gn.button());document.addEventListener("pointerlockchange",()=>{const e=Pi;Pi=!!document.pointerLockElement,Pi||Gn.button(),e&&!Pi&&Mo()});window.addEventListener("blur",Mo);window.addEventListener("keydown",e=>{if(e.repeat)return;if(e.code==="KeyM"){xc();return}if(e.code==="Escape"||e.code==="KeyP"){Mo();return}if(ot!=="play"){if(e.code==="KeyT"){Vi(void 0,!0);return}if(e.code==="Enter"&&e.target===Mi)return;(e.code==="Enter"||ot==="end"&&e.code==="KeyR")&&(e.preventDefault(),Vi());return}if(oe instanceof yt){if(/^Digit[1-6]$/.test(e.code)){oe=new yt(Number(e.code.slice(-1))-1,oe.right),pi=0;return}e.code==="KeyG"&&oe.gear()}const t=n0.get(e.code);t&&oe.special(t),cn.add(e.code),(e.code==="ShiftLeft"||e.code==="ShiftRight")&&oe.block(!0),e.code==="Space"&&(e.preventDefault(),oe.dodge(cn.has("KeyA")?-1:1)),e.code==="KeyE"&&oe.pickup(),(e.code==="KeyQ"||e.code==="KeyF")&&oe.discard(e.code==="KeyF")});window.addEventListener("keyup",e=>{cn.delete(e.code),e.code.startsWith("Shift")&&!cn.has("ShiftLeft")&&!cn.has("ShiftRight")&&oe.block(!1)});window.addEventListener("contextmenu",e=>e.preventDefault());window.addEventListener("mousedown",e=>{ot==="play"&&(e.button===0||e.button===2)&&(document.pointerLockElement===kn?Gn.edge():Sc(e),oe.punch(e.button===0?-1:1))});window.addEventListener("mouseup",()=>{ot==="play"&&document.pointerLockElement===kn&&Gn.edge()});window.addEventListener("mousemove",e=>{ot==="play"&&Gn.move(oe.player,e,document.pointerLockElement===kn)});function C_(){Zi.end(),vc([]),ot="end",ji.hidden=!0,Yi.hidden=!1,_c.textContent="НОКАУТ",_o.textContent=`${oe instanceof yt?"Побед":"Пройдено волн"}   ${oe.cleared}     /     Очки   ${oe.score}`,!(oe instanceof yt)&&di.update(oe.cleared,oe.score)&&($i=!0),vo(),sn.textContent="ЕЩЁ РАЗ  [R]",document.pointerLockElement&&document.exitPointerLock()}const Vn=e=>Number(cn.has(e));function L_(){const e=oe.player;e.yaw+=(Vn("ArrowRight")-Vn("ArrowLeft"))*2.35*jn,oe.tick(jn,Vn("KeyD")-Vn("KeyA"),Vn("KeyW")-Vn("KeyS"));for(const t of oe.events){const n=(t.x-e.x)*Math.cos(e.yaw)+(t.z-e.z)*Math.sin(e.yaw);t.cue==="win"&&!(oe instanceof yt)&&di.update(oe.cleared,oe.score)&&($i=!0),$r?.(t.cue,n*.46),Zi.duck(t.cue)}oe.events.length=0,oe.state!=="play"&&C_()}function P_(){E_.textContent=String(oe.player.hp),T_.style.setProperty("--hp",`${oe.player.hp}%`),vc(oe.bursts),w_.style.opacity=String(oe.damage*1.52),b_.textContent=String(oe.score).padStart(6,"0"),R_.textContent=String(oe.wave).padStart(2,"0"),x_.textContent=oe instanceof yt?"РАУНД":"ВОЛНА",M_.textContent=oe instanceof yt?`1–6   /   ${oe.name}      •      G   /   ОРУЖИЕ`:"",A_.textContent=oe.nextWave?oe instanceof yt?"ПОБЕДА":`ВОЛНА ${oe.wave} ПРОЙДЕНА`:"",y_.textContent=[oe.right==="bat"?"БИТА   /   Q":oe.right==="axe"?"ТОПОР   /   Q":"",oe.shield?"ЩИТ   /   F":""].filter(Boolean).join(`
`);const e=oe.enemies.filter(r=>r.phase==="wind").sort((r,a)=>r.timer-a.timer)[0];if(e){const r=oe.player,a=Math.atan2(e.x-r.x,r.z-e.z)-r.yaw;Li.textContent=" ",Li.style.transform=`translate(-50%,-50%) rotate(${a}rad) translateY(-${7+e.timer*8}vh)`,Li.style.background=e.timer<=.19?"#ff3321":"#ffc163"}else Li.textContent="";const t=oe.nearest(),n={bat:"биту",lid:"щит",axe:"топор"};let i="";oe instanceof yt?oe.enemies.some(r=>r.hp>0)&&(i=oe.right?"Парируй   •   SHIFT → V":"Молот   •   C → V"):oe.wave===1&&!oe.nextWave&&(i=e?"На красном   •   SHIFT или ПРОБЕЛ":"Двойка   •   ЛКМ  →  ПКМ"),oe.guard&&(i=oe.shield?"ЩИТ":"БЛОК"),t&&!e&&(i=`E   •   Взять ${n[t.item]}`),oe.until>oe.time&&(i=oe.feedback);const o=oe.canFinish();S_.classList.toggle("ready",o),cs.classList.toggle("ready",o),(oe.attack?.move==="execute"&&!oe.attack.hit||typeof oe.queued=="object"&&oe.queued.move==="execute")&&(i="ДОБИВАНИЕ"),o&&(i=oe.counter>oe.time?"ПАРИРОВАНИЕ   •   V ДОБИТЬ":"V   •   ДОБИТЬ"),cs.textContent=i}async function U_(){const e=ar.onProgress;ar.onProgress=(a,s,l)=>{ot==="start"&&(sn.textContent=s<l?`ЗАГРУЗКА  ${s} / ${l}`:"НА СТАРТ…")};const t=await v_(kn).finally(()=>{ar.onProgress=e});let n=performance.now(),i=0,o=!1;function r(a){const s=ft((a-n)/1e3,0,.2);if(n=a,ot==="play"){for(pi+=s;pi>=jn&&ot==="play";)L_(),pi-=jn;P_()}ot==="start"&&(i+=s),(ot==="play"||ot==="start"||ot==="end"&&o)&&t(oe,ot==="start"?i:oe.time),o=ot==="play",requestAnimationFrame(r)}ot!=="error"&&(r(n),Mi.disabled=sn.disabled=!1,sn.textContent="НАЧАТЬ БОЙ")}function Ec(){ot="error",cn.clear(),An?.suspend(),document.pointerLockElement&&document.exitPointerLock(),_o.textContent="Проверьте WebGL 2 и загрузку файлов игры",Mi.disabled=sn.disabled=!0,sn.textContent="АРЕНА НЕДОСТУПНА",Yi.hidden=!1,ji.hidden=!0}kn.addEventListener("webglcontextlost",Ec);U_().catch(e=>{console.error(e),Ec()});
