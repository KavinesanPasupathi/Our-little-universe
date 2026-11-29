import * as THREE from 'three';
// Gradient sky sphere (cheap shader) that follows nothing: it is simply huge.
export default function SkyDome({ top = '#3b1a52', mid = '#c4577a', bottom = '#ffb27a' }) {
  return (
    <mesh renderOrder={-10} frustumCulled={false}>
      <sphereGeometry args={[180, 24, 16]} />
      <shaderMaterial side={THREE.BackSide} depthWrite={false} fog={false}
        uniforms={{ top: { value: new THREE.Color(top) }, mid: { value: new THREE.Color(mid) }, bottom: { value: new THREE.Color(bottom) } }}
        vertexShader={`varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`}
        fragmentShader={`uniform vec3 top; uniform vec3 mid; uniform vec3 bottom; varying vec3 vP;
          void main(){ float h = normalize(vP).y; vec3 c = mix(bottom, mid, smoothstep(-0.1, 0.18, h)); c = mix(c, top, smoothstep(0.12, 0.75, h)); gl_FragColor = vec4(c, 1.0); }`} />
    </mesh>
  );
}
