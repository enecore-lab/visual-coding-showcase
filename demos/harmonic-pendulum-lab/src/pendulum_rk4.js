// Pure headless RK4 Lagrangian double-pendulum solver
export function derivatives(state, p) {
  const { th1, w1, th2, w2 } = state;
  const { m1, m2, l1, l2, g, damping = 0 } = p;
  const d = th1 - th2;
  const sinD = Math.sin(d);
  const cosD = Math.cos(d);
  const denom1 = l1 * (2 * m1 + m2 - m2 * Math.cos(2 * d));
  const denom2 = l2 * (2 * m1 + m2 - m2 * Math.cos(2 * d));

  const dw1 =
    (-g * (2 * m1 + m2) * Math.sin(th1) -
      m2 * g * Math.sin(th1 - 2 * th2) -
      2 * sinD * m2 * (w2 * w2 * l2 + w1 * w1 * l1 * cosD)) /
      denom1 -
    damping * w1;

  const dw2 =
    (2 *
      sinD *
      (w1 * w1 * l1 * (m1 + m2) +
        g * (m1 + m2) * Math.cos(th1) +
        w2 * w2 * l2 * m2 * cosD)) /
      denom2 -
    damping * w2;

  return { th1: w1, w1: dw1, th2: w2, w2: dw2 };
}

export function stepRK4(state, p, dt = 0.005) {
  const add = (s, k, h) => ({
    th1: s.th1 + k.th1 * h,
    w1: s.w1 + k.w1 * h,
    th2: s.th2 + k.th2 * h,
    w2: s.w2 + k.w2 * h
  });
  const k1 = derivatives(state, p);
  const k2 = derivatives(add(state, k1, dt * 0.5), p);
  const k3 = derivatives(add(state, k2, dt * 0.5), p);
  const k4 = derivatives(add(state, k3, dt), p);
  return {
    th1: state.th1 + (dt / 6) * (k1.th1 + 2 * k2.th1 + 2 * k3.th1 + k4.th1),
    w1: state.w1 + (dt / 6) * (k1.w1 + 2 * k2.w1 + 2 * k3.w1 + k4.w1),
    th2: state.th2 + (dt / 6) * (k1.th2 + 2 * k2.th2 + 2 * k3.th2 + k4.th2),
    w2: state.w2 + (dt / 6) * (k1.w2 + 2 * k2.w2 + 2 * k3.w2 + k4.w2)
  };
}

export function computeEnergy(state, p) {
  const { th1, w1, th2, w2 } = state;
  const { m1, m2, l1, l2, g } = p;
  const v1Sq = (l1 * w1) ** 2;
  const v2Sq = v1Sq + (l2 * w2) ** 2 + 2 * l1 * l2 * w1 * w2 * Math.cos(th1 - th2);
  const kinetic = 0.5 * m1 * v1Sq + 0.5 * m2 * v2Sq;
  const y1 = -l1 * Math.cos(th1);
  const y2 = y1 - l2 * Math.cos(th2);
  const potential = m1 * g * y1 + m2 * g * y2;
  return { kinetic, potential, total: kinetic + potential };
}
