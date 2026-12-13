"use client";
import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls, RoundedBox } from "@react-three/drei";
import { CanvasTexture, SRGBColorSpace } from "three";
import { useState, useEffect, type ReactNode } from "react";
type P = [number, number, number];
type Props = {
  night: boolean;
  go: (s: string) => void;
  hover: (s: string) => void;
};
const ink = "#242634",
  ivory = "#ffe4ba",
  red = "#ff6843",
  gold = "#ffc254",
  mint = "#64baa5";
function Box({
  p,
  s,
  c = ink,
  r = 0.04,
}: {
  p: P;
  s: P;
  c?: string;
  r?: number;
}) {
  return (
    <RoundedBox
      position={p}
      args={s}
      radius={Math.min(r, ...s.map((i) => i * 0.45))}
      smoothness={2}
      castShadow
      receiveShadow
    >
      <meshStandardMaterial color={c} />
    </RoundedBox>
  );
}
function Tube({
  p,
  a,
  b,
  h,
  c,
}: {
  p: P;
  a: number;
  b: number;
  h: number;
  c: string;
}) {
  return (
    <mesh position={p} castShadow receiveShadow>
      <cylinderGeometry args={[a, b, h, 32]} />
      <meshStandardMaterial color={c} />
    </mesh>
  );
}
function Screen({
  kind,
  p,
  w,
  h,
}: {
  kind: string;
  p: P;
  w: number;
  h: number;
}) {
  const [map] = useState(() => {
    const el = document.createElement("canvas");
    el.width = 768;
    el.height = 432;
    const ctx = el.getContext("2d")!;
    const g = ctx.createLinearGradient(0, 0, 0, 432);
    g.addColorStop(0, "#332365");
    g.addColorStop(1, "#ff8b55");
    ctx.fillStyle = kind === "os" ? g : "#131825";
    ctx.fillRect(0, 0, 768, 432);
    if (kind === "os") {
      ctx.fillStyle = "#ffd880";
      ctx.beginPath();
      ctx.arc(570, 220, 110, 0, Math.PI * 2);
      ctx.fill();
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = ["#c45a60", "#7e3558", "#452548", "#221b38"][i];
        for (let x = 0; x < 768; x++)
          ctx.fillRect(
            x,
            219 + i * 47 + Math.sin(x / 85 + i) * 44 + Math.cos(x / 42) * 14,
            1,
            360,
          );
      }
    }
    ctx.fillStyle = kind === "os" ? "#fff9da" : "#7affbf";
    ctx.font = "bold 90px monospace";
    ctx.fillText(kind === "os" ? "HariOS" : "~ $ _", 48, 150);
    ctx.font = "34px monospace";
    ctx.fillText(kind === "os" ? "Click to start" : "cd projects", 50, 210);
    const t = new CanvasTexture(el);
    t.colorSpace = SRGBColorSpace;
    return t;
  });
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    if (kind === "photo") {
      const img = new Image();
      img.onload = () => {
        map.image.getContext("2d")!.drawImage(img, 0, 0, 768, 432);
        map.needsUpdate = true;
        invalidate();
      };
      img.src = "/work/github-avatar.webp";
      return () => {
        img.onload = null;
        map.dispose();
      };
    }
    return () => map.dispose();
  }, [map, kind, invalidate]);
  return (
    <mesh position={p}>
      <planeGeometry args={[w, h]} />
      <meshBasicMaterial map={map} toneMapped={false} />
    </mesh>
  );
}
function Item({
  at,
  id,
  angle = 0,
  actions,
  children,
}: {
  at: P;
  id: string;
  angle?: number;
  actions: Props;
  children: ReactNode;
}) {
  const [active, set] = useState(false);
  return (
    <group
      position={at}
      rotation-y={angle}
      onPointerOver={(e) => {
        e.stopPropagation();
        set(true);
        actions.hover(id);
      }}
      onPointerOut={() => {
        set(false);
        actions.hover("");
      }}
      onClick={(e) => {
        e.stopPropagation();
        if (e.delta < 6) actions.go(id);
      }}
    >
      <group position-y={active ? 0.085 : 0}>{children}</group>
    </group>
  );
}
function Model(props: Props) {
  const { night } = props;
  const size = useThree((s) => s.size);
  const scale = Math.min(size.width / 12.3, size.height / 8.1);
  return (
    <>
      <OrbitControls
        makeDefault
        enablePan={false}
          enableZoom={false}
        minPolarAngle={0.72}
        maxPolarAngle={1.48}
        minAzimuthAngle={-0.95}
        maxAzimuthAngle={0.95}
        minZoom={70}
        maxZoom={205}
        target={[0, -0.38, 0]}
      />
      <hemisphereLight
        intensity={night ? 0.75 : 1.85}
        color={night ? "#849afe" : "#fff8ef"}
        groundColor="#b58178"
      />
      <directionalLight
        position={[5, 9, 4]}
        intensity={night ? 0.5 : 2.2}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0003}
      />
      <pointLight
        position={[2.95, 2, -0.53]}
        intensity={night ? 0 : 7}
        color="#ffb855"
      />
      <pointLight
        position={[0, 1, 0.1]}
        intensity={night ? 5 : 1}
        color="#8c72ff"
      />
      <group scale={scale / 100}>
        <Box p={[0, -2.72, 0]} s={[10, 0.3, 5.95]} c="#724837" r={0.14} />
        {Array.from({ length: 12 }, (_, i) => (
          <Box
            key={i}
            p={[0, -2.55, -2.7 + i * 0.49]}
            s={[9.95, 0.09, 0.48]}
            c={i % 3 ? "#ab7052" : "#b57c56"}
          />
        ))}
        <Box p={[0, -2.46, 0.45]} s={[6.6, 0.06, 4.3]} c="#963e39" />
        <Box p={[0, -2.42, 0.45]} s={[6.3, 0.03, 4]} c="#cf6244" />
        {[-3.65, 3.65].map((x) => (
          <group key={x}>
            {[-1.28, 1.28].map((z) => (
              <Box key={z} p={[x, -1.3, z]} s={[0.22, 2.4, 0.24]} />
            ))}
            <Box p={[x, -2.36, 0]} s={[0.26, 0.2, 2.99]} />
          </group>
        ))}
        <Box p={[0, -0.14, 0]} s={[8.65, 0.28, 3.74]} c="#cc8050" r={0.11} />
        <Box p={[0, 0.02, 0.85]} s={[3.85, 0.035, 1.66]} c="#374154" />
        <Item at={[0, 0, -1.05]} id="HariOS" actions={props}>
          <Box p={[0, 0.05, 0]} s={[1.36, 0.1, 0.74]} />
          <Box p={[0, 0.46, 0]} s={[0.36, 0.88, 0.18]} />
          <Box p={[0, 1.56, 0]} s={[3.42, 2.1, 0.19]} r={0.09} />
          <Screen kind="os" p={[0, 1.59, 0.1]} w={3.23} h={1.83} />
          <Box p={[0, 0.605, 0.1]} s={[0.17, 0.03, 0.02]} c={mint} />
        </Item>
        <Item at={[-2.68, 0, 0.54]} angle={0.36} id="Terminal" actions={props}>
          <Box p={[0, 0.08, 0]} s={[1.95, 0.12, 1.25]} c="#888a99" />
          <Box p={[0, 0.15, -0.16]} s={[1.66, 0.04, 0.65]} />
          <Box p={[0, 0.15, 0.36]} s={[0.59, 0.02, 0.34]} c="#51566c" />
          <group position={[0, 0.14, -0.57]} rotation-x={-0.21}>
            <Box p={[0, 0.61, 0]} s={[1.95, 1.23, 0.1]} />
            <Screen kind="term" p={[0, 0.61, 0.055]} w={1.79} h={1.03} />
          </group>
        </Item>
        <Item at={[-0.23, 0.04, 0.91]} id="Projects" actions={props}>
          <Box p={[0, 0.07, 0]} s={[2.5, 0.14, 0.87]} />
          {Array.from({ length: 48 }, (_, i) => (
            <Box
              key={i}
              p={[
                ((i % 12) - 5.5) * 0.198,
                0.17,
                (Math.floor(i / 12) - 1.5) * 0.2,
              ]}
              s={[0.173, 0.095, 0.17]}
              c={i === 0 || i === 35 ? red : i > 35 ? mint : ivory}
              r={0.018}
            />
          ))}
        </Item>
        <Box p={[1.48, 0.13, 0.89]} s={[0.38, 0.2, 0.63]} c={ivory} r={0.1} />
        <Item id="Academics" at={[2.19, 0, -0.89]} actions={props}>
          {[mint, red, gold].map((c, i) => (
            <group key={c} rotation-y={i * 0.1}>
              <Box p={[0, 0.13 + i * 0.26, 0]} s={[1.04, 0.25, 1.24]} c={c} />
              <Box
                p={[0.05, 0.13 + i * 0.26, 0.01]}
                s={[0.96, 0.14, 1.24]}
                c={ivory}
              />
            </group>
          ))}
        </Item>
        <Item id="Awards" at={[2.19, 0.79, -0.9]} actions={props}>
          <Box p={[0, 0.08, 0]} s={[0.5, 0.16, 0.47]} />
          <Tube p={[0, 0.33, 0]} a={0.06} b={0.13} h={0.4} c={gold} />
          <Tube p={[0, 0.67, 0]} a={0.31} b={0.1} h={0.48} c={gold} />
          {[-0.25, 0.25].map((x) => (
            <mesh key={x} position={[x, 0.69, 0]}>
              <torusGeometry args={[0.15, 0.035, 8, 20]} />
              <meshStandardMaterial color={gold} />
            </mesh>
          ))}
        </Item>
        <Item id="Lamp" at={[3.52, 0, -1.21]} actions={props}>
          <Tube p={[0, 0.07, 0]} a={0.37} b={0.42} h={0.14} c={ink} />
          <Tube p={[0, 1.24, 0]} a={0.055} b={0.055} h={2.48} c={ink} />
          <Box p={[-0.31, 2.47, 0]} s={[0.76, 0.12, 0.12]} />
          <group position={[-0.67, 2.27, 0]} rotation-z={-0.4}>
            <Tube p={[0, 0, 0]} a={0.18} b={0.48} h={0.6} c={red} />
            <mesh position={[0, -0.27, 0]}>
              <sphereGeometry args={[0.23]} />
              <meshBasicMaterial color={night ? "#615971" : "#fff2b4"} />
            </mesh>
          </group>
        </Item>
        <Item id="Resume" at={[2.76, 0, 1.02]} angle={-0.25} actions={props}>
          <Box p={[0, 0.08, 0]} s={[1, 0.15, 1.29]} c={ivory} />
          {[0, 1, 2, 3, 4].map((i) => (
            <Box
              key={i}
              p={[-0.06, 0.16, -0.41 + i * 0.16]}
              s={[i ? 0.67 : 0.36, 0.01, 0.04]}
              c={i ? ink : red}
            />
          ))}
        </Item>
        <Item id="Contact" at={[2.92, 0, -0.01]} angle={-0.25} actions={props}>
          <Box p={[0, 0.06, 0]} s={[0.82, 0.1, 0.46]} />
          <Box p={[0, 0.12, 0]} s={[0.71, 0.015, 0.39]} c={mint} />
          <Box p={[0, 0.13, 0]} s={[0.25, 0.01, 0.16]} c={ivory} />
        </Item>
        <Item id="Coffee" at={[3.78, 0, 0.45]} actions={props}>
          <Tube p={[0, 0.31, 0]} a={0.3} b={0.26} h={0.62} c={red} />
          <Tube p={[0, 0.624, 0]} a={0.258} b={0.258} h={0.01} c="#482615" />
          <mesh position={[0.29, 0.33, 0]}>
            <torusGeometry args={[0.17, 0.05, 12, 24]} />
            <meshStandardMaterial color={red} />
          </mesh>
        </Item>
        <Item id="About" at={[-2.44, 0, -1.44]} actions={props} angle={0.23}>
          <Box p={[0, 0.62, 0]} s={[1.12, 1.23, 0.15]} c={ivory} />
          <Screen kind="photo" p={[0, 0.64, 0.08]} w={0.94} h={0.94} />
        </Item>
        <group position={[-3.74, 0, -1.2]}>
          <Tube p={[0, 0.35, 0]} a={0.41} b={0.29} h={0.7} c="#fbac7c" />
          {Array.from({ length: 10 }, (_, i) => (
            <group key={i} rotation-y={i * 2.4} position-y={0.56}>
              <mesh
                rotation-z={i * 0.12}
                position={[-i * 0.046, 1 - i * 0.054, 0]}
                scale={[0.18, 0.75, 0.11]}
                castShadow
              >
                <sphereGeometry />
                <meshStandardMaterial color={i % 2 ? "#219274" : "#507a44"} />
              </mesh>
            </group>
          ))}
        </group>
      </group>
    </>
  );
}
export default function Scene(props: Props) {
  return (
    <Canvas
      orthographic
      camera={{ position: [3.6, 5, 11], zoom: 100 }}
      shadows
      frameloop="demand"
      dpr={[1, 1.6]}
      fallback={<p>Use the shortcuts below.</p>}
    >
      <Model {...props} />
    </Canvas>
  );
}
