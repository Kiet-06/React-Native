import { useEffect, useRef, useState } from 'react';
import { AppState, Platform } from 'react-native';
import * as Location from 'expo-location';
import { toPoint, haversine, downsample } from '../utils/geo';


const MAX_ACCURACY = Platform.OS === 'web' ? 1000000 : 200;
const MIN_SEGMENT = 3; // bỏ nhiễu nhỏ hơn 3 m

export function useTracker(enabled) {
  const [current, setCurrent] = useState(null);
  const [watching, setWatching] = useState(false);
  const [status, setStatus] = useState('idle'); // idle | tracking
  const [points, setPoints] = useState([]);
  const [distance, setDistance] = useState(0);
  const [startedAt, setStartedAt] = useState(null);
  const [endedAt, setEndedAt] = useState(null);
  const [now, setNow] = useState(Date.now());
  const [bgNote, setBgNote] = useState(null);
  const [error, setError] = useState('');

  const subRef = useRef(null);
  const statusRef = useRef('idle');
  const currentRef = useRef(null);
  const lastRef = useRef(null);
  const pointsRef = useRef([]);
  const distanceRef = useRef(0);
  const startRef = useRef(null);

  // Thêm một điểm vào hành trình và cộng quãng đường
  const addPoint = (p) => {
    const last = lastRef.current;
    if (last) {
      const d = haversine(last, p);
      if (d < MIN_SEGMENT) return;
      distanceRef.current += d;
      setDistance(distanceRef.current);
    }
    lastRef.current = p;
    pointsRef.current = [...pointsRef.current, p];
    setPoints(pointsRef.current);
  };

  // Mỗi lần nhận được vị trí mới
  const onFix = (loc) => {
    const p = toPoint(loc);
    currentRef.current = p;
    setCurrent(p);
    setError('');
    if (statusRef.current !== 'tracking') return;
    if (p.accuracy != null && p.accuracy > MAX_ACCURACY) return;
    addPoint(p);
  };

  const refresh = async () => {
    try {
      const loc = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });
      onFix(loc);
    } catch (e) {
      setError('Không lấy được vị trí. Hãy bật GPS rồi thử lại.');
    }
  };

  // Theo dõi vị trí khi app đang hoạt động
  useEffect(() => {
    if (!enabled) return undefined;
    let alive = true;

    const begin = async () => {
      if (subRef.current) return;
      try {
        const sub = await Location.watchPositionAsync(
          { accuracy: Location.Accuracy.High, timeInterval: 2000, distanceInterval: 2 },
          onFix
        );
        if (!alive) {
          sub.remove();
          return;
        }
        subRef.current = sub;
        setWatching(true);
      } catch (e) {
        setError('Không theo dõi được vị trí: ' + e.message);
      }
    };

    const end = () => {
      if (subRef.current) {
        subRef.current.remove();
        subRef.current = null;
      }
      setWatching(false);
    };

    refresh();
    begin();

    const appSub = AppState.addEventListener('change', (next) => {
      if (next === 'background') {
        end();
        if (statusRef.current === 'tracking') {
          setBgNote({ leftAt: Date.now(), backAt: null });
        }
      } else if (next === 'active') {
        begin();
        setBgNote((old) => (old && !old.backAt ? { ...old, backAt: Date.now() } : old));
      }
    });

    // Hủy listener khi component bị gỡ
    return () => {
      alive = false;
      appSub.remove();
      end();
    };
  }, [enabled]);

  // Đồng hồ chạy khi đang ghi hành trình
  useEffect(() => {
    if (status !== 'tracking') return undefined;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [status]);

  const start = () => {
    pointsRef.current = [];
    distanceRef.current = 0;
    lastRef.current = null;
    setPoints([]);
    setDistance(0);
    setBgNote(null);
    setEndedAt(null);

    const t = Date.now();
    startRef.current = t;
    setStartedAt(t);
    setNow(t);
    statusRef.current = 'tracking';
    setStatus('tracking');

    const c = currentRef.current;
    if (c && (c.accuracy == null || c.accuracy <= MAX_ACCURACY)) addPoint(c);
  };

  const stop = () => {
    const t = Date.now();
    const trip = {
      id: t.toString(36) + Math.random().toString(36).slice(2, 6),
      startedAt: startRef.current,
      endedAt: t,
      distance: distanceRef.current,
      points: downsample(pointsRef.current, 200),
    };
    statusRef.current = 'idle';
    setStatus('idle');
    setEndedAt(t);
    return trip;
  };

  const elapsed = startedAt ? (endedAt || now) - startedAt : 0;

  return {
    current,
    watching,
    status,
    points,
    distance,
    elapsed,
    bgNote,
    error,
    start,
    stop,
    refresh,
  };
}