'use strict';
/* ==================== GÖZ: ekranda olmayan çizilmez ==================== */
/* Kameranın görmediği canlının duruşu seyrek hesaplanır, gölgesi görüşe düşmeyen ağaç ve yapı gölgeye de girmez.
   Görüş açısına her yandan 12 derece pay eklenir; dönünce görünen şey hep hazırdır, sonradan belirmez. */
const Goz = {
  F: new THREE.Frustum(), M: new THREE.Matrix4(), S: new THREE.Sphere(), v: new THREE.Vector3(), y: new THREE.Vector3(0, -1, 0), d: new THREE.Vector3(), PAY: 12 * PI / 180, /* hep: gölge donduruldu, eksiksiz kalsın */ hep: 0, var: 0,
  /** bu karenin görüş alanı */
  kur(c) {
    const P = this.M.copy(c.projectionMatrix).elements, g = i => { P[i] = 1 / Math.tan(Math.min(1.5, Math.atan(1 / P[i]) + this.PAY)); }; g(0); g(5); c.updateMatrixWorld(); this.F.setFromProjectionMatrix(this.M.multiply(c.matrixWorldInverse)); this.var = 1;
    const s = World.sun; if (s) { this.y.copy(s.target.position).sub(s.position).normalize(); this.yer = s.target.position.y - 10; }
  },
  /** küre görüşte mi; gol verilirse küreden yere uzanan gölgesine de bakar */
  gor(p, r, gol) {
    if (!this.var || gol && this.hep) return true; const L = gol ? clamp((p.y + r - this.yer) / Math.max(.15, -this.y.y), 0, 90) : 0, Y = this.y;
    for (const q of this.F.planes) { const a = q.distanceToPoint(p); if (a < -r && (!L || a + q.normal.dot(Y) * L < -r)) return false; } return true;
  },
  /** gölge haritası: ışığın gördüğü ama gölgesi ekrana düşmeyen yapı ve canlı atlanır */
  bagla(sun) {
    const f = sun.shadow.getFrustum(); if (f.goz) return; f.goz = 1; const S = this.S;
    f.intersectsObject = function (o) { const b = o.boundingSphere || o.geometry.boundingSphere; if (!b) return THREE.Frustum.prototype.intersectsObject.call(this, o); S.copy(b).applyMatrix4(o.matrixWorld); return this.intersectsSphere(S) && Goz.gor(S.center, S.radius, 1); };
  },
  /** son gölgeden beri kamera payı yiyecek kadar döndü mü */
  dondu(c) { c.getWorldDirection(this.v); return this.v.dot(this.d) < .988; },
  /** gölge şimdi çizilecek */
  cizildi(c) { c.getWorldDirection(this.d); },
  /** canlının duruşu bu adımda hesaplanacak mı: 0 ya da birikmiş süre. Görünmeyen dört adımda bir hesaplanır, görünür görünmez o adımda yetişir */
  sure(b, dt) {
    const s = b._gs = (b._gs || 0) + dt; if (this.var && !b.snap) { let r = b.root; while (r.parent) r = r.parent; if (r === Rn.scene) { const e = b.root.matrixWorld.elements; this.v.set(e[12], e[13] + 1, e[14]); if (!this.gor(this.v, 3 + (b.h || 1.8) * 1.5, !this.hep) && (b._gn = (b._gn || 0) + 1) % 4) return 0; } } b._gs = 0; return s;
  }
};
