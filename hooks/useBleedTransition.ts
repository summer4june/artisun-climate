import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { sections } from '@/data/sections';
import { bleedVert } from '@/shaders/bleed.vert';
import { bleedFrag } from '@/shaders/bleed.frag';

export function useBleedTransition(activeIndex: number) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const texturesRef = useRef<THREE.Texture[]>([]);
  const materialRef = useRef<THREE.ShaderMaterial | null>(null);
  const prevIndexRef = useRef(0);

  useEffect(() => {
    if (!mountRef.current) return;

    const w = window.innerWidth;
    const h = window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    
    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mountRef.current.appendChild(renderer.domElement);

    const geometry = new THREE.PlaneGeometry(2, 2);
    
    const material = new THREE.ShaderMaterial({
      vertexShader: bleedVert,
      fragmentShader: bleedFrag,
      uniforms: {
        textureA: { value: null },
        textureB: { value: null },
        progress: { value: 0.0 },
        time: { value: 0.0 },
        uMouse: { value: new THREE.Vector2(0, 0) }
      }
    });
    materialRef.current = material;

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const manager = new THREE.LoadingManager();
    manager.onProgress = (url, itemsLoaded, itemsTotal) => {
      setLoadingProgress((itemsLoaded / itemsTotal) * 100);
    };

    const imageLoader = new THREE.TextureLoader(manager);
    imageLoader.setCrossOrigin('anonymous');

    const loadMedia = (sec: typeof sections[0]) => {
      return new Promise<THREE.Texture>((resolve) => {
        if (sec.mediaType === 'video') {
          const video = document.createElement('video');
          video.src = sec.mediaUrl;
          video.crossOrigin = 'anonymous';
          video.loop = true;
          video.muted = true;
          video.playsInline = true;
          video.autoplay = true;
          
          // Crucial for strict browsers like Safari
          video.setAttribute('muted', 'true');
          video.setAttribute('playsinline', 'true');
          video.setAttribute('webkit-playsinline', 'true');
          video.setAttribute('autoplay', 'true');
          
          const handleLoad = () => {
            const texture = new THREE.VideoTexture(video);
            texture.generateMipmaps = false;
            texture.minFilter = THREE.LinearFilter;
            texture.magFilter = THREE.LinearFilter;
            texture.colorSpace = THREE.SRGBColorSpace;
            manager.itemStart(sec.mediaUrl);
            manager.itemEnd(sec.mediaUrl);
            resolve(texture);
          };

          video.onloadeddata = handleLoad;
          video.onerror = () => {
            console.error("Failed to load video:", sec.mediaUrl);
            manager.itemStart(sec.mediaUrl);
            manager.itemEnd(sec.mediaUrl);
            resolve(new THREE.Texture()); // prevent infinite hang
          };
          
          video.load();
          video.play().catch(e => console.warn("Video play blocked:", e));
        } else {
          manager.itemStart(sec.mediaUrl);
          imageLoader.load(sec.mediaUrl, (tex) => {
            tex.generateMipmaps = false;
            tex.minFilter = THREE.LinearFilter;
            tex.magFilter = THREE.LinearFilter;
            tex.colorSpace = THREE.SRGBColorSpace;
            manager.itemEnd(sec.mediaUrl);
            resolve(tex);
          });
        }
      });
    };

    Promise.all(sections.map(s => loadMedia(s))).then((loaded) => {
      texturesRef.current = loaded;
      
      const updateAspects = (width: number, height: number) => {
        const screenAspect = width / height;
        loaded.forEach(tex => {
          let imageAspect = 1;
          if (tex.image instanceof HTMLVideoElement) {
            imageAspect = tex.image.videoWidth / tex.image.videoHeight;
          } else if (tex.image instanceof HTMLImageElement) {
            imageAspect = tex.image.width / tex.image.height;
          }

          if (screenAspect > imageAspect) {
            tex.repeat.set(1, imageAspect / screenAspect);
            tex.offset.set(0, (1 - imageAspect / screenAspect) / 2);
          } else {
            tex.repeat.set(screenAspect / imageAspect, 1);
            tex.offset.set((1 - screenAspect / imageAspect) / 2, 0);
          }
        });
      };
      
      updateAspects(w, h);

      if (materialRef.current) {
        materialRef.current.uniforms.textureA.value = loaded[0];
        materialRef.current.uniforms.textureB.value = loaded[0];
      }
    });

    const clock = new THREE.Clock();
    let animationFrameId: number;

    const renderLoop = () => {
      if (materialRef.current) {
        materialRef.current.uniforms.time.value = clock.getElapsedTime();
      }
      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(renderLoop);
    };
    renderLoop();

    const handleResize = () => {
      const newW = window.innerWidth;
      const newH = window.innerHeight;
      renderer.setSize(newW, newH);
      
      const screenAspect = newW / newH;
      texturesRef.current.forEach(tex => {
        let imageAspect = 1;
        if (tex.image instanceof HTMLVideoElement) {
          imageAspect = tex.image.videoWidth / tex.image.videoHeight;
        } else if (tex.image instanceof HTMLImageElement) {
          imageAspect = tex.image.width / tex.image.height;
        }

        if (screenAspect > imageAspect) {
          tex.repeat.set(1, imageAspect / screenAspect);
          tex.offset.set(0, (1 - imageAspect / screenAspect) / 2);
        } else {
          tex.repeat.set(screenAspect / imageAspect, 1);
          tex.offset.set((1 - screenAspect / imageAspect) / 2, 0);
        }
      });
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!materialRef.current) return;
      // Normalize mouse to -1 to 1
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      
      gsap.to(materialRef.current.uniforms.uMouse.value, {
        x: x,
        y: y,
        duration: 1.0,
        ease: "power2.out"
      });
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
    };
  }, []);

  useEffect(() => {
    if (activeIndex === prevIndexRef.current || !materialRef.current || texturesRef.current.length === 0) return;

    const uniforms = materialRef.current.uniforms;
    
    uniforms.textureB.value = texturesRef.current[activeIndex];
    
    gsap.killTweensOf(uniforms.progress);
    uniforms.progress.value = 0.0;

    gsap.to(uniforms.progress, {
      value: 1.0,
      duration: 2.4,
      ease: "power2.inOut",
      onComplete: () => {
        uniforms.textureA.value = uniforms.textureB.value;
        uniforms.progress.value = 0.0;
      }
    });

    prevIndexRef.current = activeIndex;
  }, [activeIndex]);

  return { mountRef, loadingProgress };
}
