import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Upload,
  ShieldCheck,
  ShieldAlert,
  LogOut,
  Loader2,
  CheckCircle2,
  Mail,
  ImagePlus,
} from 'lucide-react';
import type { Session } from '@supabase/supabase-js';
import { supabase, isSupabaseConfigured, GalleryUploadRow } from '../lib/supabase';
import { convertImageToWebp } from '../utils/imageToWebp';
import type { GalleryFrame } from '../data/clubData';

interface CrewUploadModalProps {
  open: boolean;
  onClose: () => void;
  onUploaded: (frame: GalleryFrame) => void;
}

const CATEGORIES: GalleryFrame['category'][] = [
  'Crew Clicks',
  'Event Coverage',
  'Cinematography',
  'Shutter Stories Winners',
];

export default function CrewUploadModal({
  open,
  onClose,
  onUploaded,
}: CrewUploadModalProps) {
  const [session, setSession] = useState<Session | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [isCrew, setIsCrew] = useState<boolean | null>(null);
  const [magicEmail, setMagicEmail] = useState('');
  const [magicSent, setMagicSent] = useState(false);

  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<GalleryFrame['category']>('Crew Clicks');
  const [eventOrPlace, setEventOrPlace] = useState('OGI Bhopal');
  const [camera, setCamera] = useState('Smartphone');
  const [lens, setLens] = useState('Prime Lens');
  const [aperture, setAperture] = useState('f/1.8');
  const [shutter, setShutter] = useState('1/500s');
  const [iso, setIso] = useState('ISO 100');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open || !supabase) {
      setAuthLoading(false);
      return;
    }

    let mounted = true;
    const checkSession = async () => {
      setAuthLoading(true);
      const { data } = await supabase!.auth.getSession();
      if (!mounted) return;
      setSession(data.session);
      setAuthLoading(false);
    };
    checkSession();

    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!mounted) return;
      setSession(nextSession);
    });

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, [open]);

  useEffect(() => {
    if (!session || !supabase) {
      setIsCrew(null);
      return;
    }

    let mounted = true;
    const verifyCrew = async () => {
      const email = session.user.email?.trim().toLowerCase();
      if (!email) {
        setIsCrew(false);
        return;
      }
      const { data, error: qErr } = await supabase!
        .from('allowed_crew')
        .select('email')
        .ilike('email', email)
        .maybeSingle();

      if (!mounted) return;
      if (qErr) {
        setError('Could not verify crew status. Make sure schema.sql has been run.');
        setIsCrew(false);
        return;
      }
      setIsCrew(Boolean(data));
    };

    verifyCrew();
    return () => {
      mounted = false;
    };
  }, [session]);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleFileChange = (selected: File | null) => {
    setError(null);
    setSuccessMsg(null);
    if (!selected) return;
    if (!selected.type.startsWith('image/')) {
      setError('Please select a valid image file (JPG, PNG, or WebP).');
      return;
    }
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setFile(selected);
    setPreviewUrl(URL.createObjectURL(selected));
  };

  const handleGoogleSignIn = async () => {
    if (!supabase) return;
    setError(null);
    const { error: err } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.href },
    });
    if (err) setError(err.message);
  };

  const handleMagicLink = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase || !magicEmail.trim()) return;
    setError(null);
    const { error: err } = await supabase.auth.signInWithOtp({
      email: magicEmail.trim().toLowerCase(),
      options: { emailRedirectTo: window.location.href },
    });
    if (err) {
      setError(err.message);
    } else {
      setMagicSent(true);
    }
  };

  const handleSignOut = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setSession(null);
    setIsCrew(null);
    setError(null);
    setSuccessMsg(null);
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase || !session || !isCrew) return;
    if (!file) {
      setError('Please choose a photo to upload.');
      return;
    }
    if (!title.trim()) {
      setError('Please enter a title for this photo.');
      return;
    }

    setSubmitting(true);
    setError(null);
    setSuccessMsg(null);

    try {
      const { blob } = await convertImageToWebp(file, 1600, 0.82);
      const storagePath = `uploads/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.webp`;

      const { error: uploadErr } = await supabase.storage
        .from('gallery')
        .upload(storagePath, blob, {
          contentType: 'image/webp',
          upsert: false,
        });
      if (uploadErr) throw uploadErr;

      const { data: pubData } = supabase.storage.from('gallery').getPublicUrl(storagePath);
      const imageUrl = pubData.publicUrl;
      const frameNumber = `PX_${String(Math.floor(300 + Math.random() * 699))}`;
      const year = String(new Date().getFullYear());

      const { data: inserted, error: insertErr } = await supabase
        .from('gallery_uploads')
        .insert({
          frame_number: frameNumber,
          title: title.trim(),
          category,
          photographer: 'Pixela Crew',
          unit: 'Pixela Collective',
          event_or_place: eventOrPlace.trim() || 'OGI Bhopal',
          date: year,
          camera: camera.trim() || 'Digital Camera',
          lens: lens.trim() || 'Prime Lens',
          aperture: aperture.trim() || 'f/2.0',
          shutter: shutter.trim() || '1/250s',
          iso: iso.trim() || 'ISO 100',
          image_url: imageUrl,
          storage_path: storagePath,
          uploaded_by_email: (session.user.email || '').toLowerCase(),
          approved: true,
        })
        .select('*')
        .single();

      if (insertErr) throw insertErr;

      const row = inserted as GalleryUploadRow;
      onUploaded({
        id: `sb-${row.id}`,
        frameNumber: row.frame_number,
        title: row.title,
        category: row.category,
        photographer: row.photographer,
        unit: row.unit,
        eventOrPlace: row.event_or_place,
        date: row.date,
        camera: row.camera,
        lens: row.lens,
        aperture: row.aperture,
        shutter: row.shutter,
        iso: row.iso,
        image: row.image_url,
      });

      setSuccessMsg('Uploaded live to the Pixela Gallery (auto-compressed to WebP)!');
      setFile(null);
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
      setTitle('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0e0e12] border border-white/15 shadow-2xl p-6 text-white"
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
              <div>
                <p className="text-[11px] font-mono-exif uppercase tracking-[0.2em] text-indigo-400">
                  CREW-ONLY UPLOAD
                </p>
                <h2 className="font-syne font-bold text-2xl mt-0.5">
                  Add Frame to Gallery
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close upload modal"
                className="p-2 rounded-lg border border-white/15 text-zinc-400 hover:text-white hover:border-white/40 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {!isSupabaseConfigured ? (
              <div className="py-8 space-y-3 text-sm text-zinc-300">
                <div className="flex items-center gap-2 text-amber-400 font-semibold">
                  <ShieldAlert className="w-5 h-5" />
                  <span>Supabase Not Configured Yet</span>
                </div>
                <p className="text-zinc-400 leading-relaxed">
                  To enable live crew-only uploads, add{' '}
                  <code className="px-1.5 py-0.5 rounded bg-white/10 text-indigo-300">
                    VITE_SUPABASE_URL
                  </code>{' '}
                  and{' '}
                  <code className="px-1.5 py-0.5 rounded bg-white/10 text-indigo-300">
                    VITE_SUPABASE_ANON_KEY
                  </code>{' '}
                  to your <code className="text-white">.env</code> (and Vercel environment
                  variables), then run{' '}
                  <code className="px-1.5 py-0.5 rounded bg-white/10 text-indigo-300">
                    supabase/schema.sql
                  </code>{' '}
                  in your Supabase SQL Editor.
                </p>
              </div>
            ) : authLoading ? (
              <div className="py-12 flex flex-col items-center gap-3 text-zinc-400 text-sm">
                <Loader2 className="w-6 h-6 animate-spin text-indigo-400" />
                <span>Checking crew session…</span>
              </div>
            ) : !session ? (
              <div className="py-6 space-y-5">
                <p className="text-sm text-zinc-300">
                  Only verified Pixela crew members can upload photos. Sign in using your
                  registered Gmail / email address.
                </p>

                <button
                  type="button"
                  onClick={handleGoogleSignIn}
                  className="w-full py-3 rounded-xl bg-white text-black font-semibold text-sm hover:bg-zinc-200 transition-colors cursor-pointer"
                >
                  Continue with Google
                </button>

                <div className="flex items-center gap-3 text-xs text-zinc-500">
                  <span className="flex-1 h-px bg-white/10" />
                  <span>OR EMAIL LINK</span>
                  <span className="flex-1 h-px bg-white/10" />
                </div>

                {magicSent ? (
                  <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-400/30 text-sm text-emerald-300 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Magic sign-in link sent! Check your email inbox.</span>
                  </div>
                ) : (
                  <form onSubmit={handleMagicLink} className="flex gap-2">
                    <div className="relative flex-1">
                      <Mail className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        required
                        value={magicEmail}
                        onChange={(e) => setMagicEmail(e.target.value)}
                        placeholder="your-crew-email@gmail.com"
                        className="w-full bg-white/[0.04] border border-white/15 rounded-xl pl-9 pr-3 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-indigo-400"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-4 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-medium cursor-pointer transition-colors"
                    >
                      Send Link
                    </button>
                  </form>
                )}

                {error && <p className="text-xs text-rose-400">{error}</p>}
              </div>
            ) : isCrew === null ? (
              <div className="py-12 flex flex-col items-center gap-3 text-zinc-400 text-sm">
                <Loader2 className="w-6 h-6 animate-spin text-indigo-400" />
                <span>Verifying crew membership…</span>
              </div>
            ) : !isCrew ? (
              <div className="py-8 space-y-4">
                <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-400/30 space-y-1">
                  <div className="flex items-center gap-2 text-rose-300 font-semibold text-sm">
                    <ShieldAlert className="w-4 h-4" />
                    <span>Access Restricted to Pixela Crew</span>
                  </div>
                  <p className="text-xs text-zinc-300">
                    Signed in as <strong>{session.user.email}</strong>, which is not on the
                    verified Pixela crew list. Ask an admin to add your email in Supabase if
                    you are an active member.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-white/15 text-xs text-zinc-200 hover:border-white/40 cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out &amp; Switch Account</span>
                </button>
                {error && <p className="text-xs text-rose-400">{error}</p>}
              </div>
            ) : (
              <form onSubmit={handleUpload} className="pt-5 space-y-4">
                <div className="flex items-center justify-between px-3.5 py-2 rounded-xl bg-emerald-500/10 border border-emerald-400/25 text-xs">
                  <span className="inline-flex items-center gap-1.5 text-emerald-300">
                    <ShieldCheck className="w-4 h-4" />
                    Verified Crew · {session.user.email}
                  </span>
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="text-zinc-400 hover:text-white inline-flex items-center gap-1 cursor-pointer"
                  >
                    <LogOut className="w-3 h-3" />
                    Sign out
                  </button>
                </div>

                {/* File Drop Zone */}
                <div
                  onClick={() => fileInputRef.current?.click()}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    handleFileChange(e.dataTransfer.files?.[0] || null);
                  }}
                  className="border-2 border-dashed border-white/15 hover:border-indigo-400/70 rounded-xl p-4 text-center cursor-pointer transition-colors bg-white/[0.02]"
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleFileChange(e.target.files?.[0] || null)}
                  />
                  {previewUrl ? (
                    <div className="space-y-2">
                      <img
                        src={previewUrl}
                        alt="Upload preview"
                        className="max-h-56 mx-auto rounded-lg object-contain"
                      />
                      <p className="text-[11px] text-zinc-400">
                        {file?.name} · Will auto-convert to optimized WebP
                      </p>
                    </div>
                  ) : (
                    <div className="py-6 flex flex-col items-center gap-2 text-zinc-400">
                      <ImagePlus className="w-7 h-7 text-indigo-400" />
                      <p className="text-xs font-medium text-white">
                        Click or drop a photo here
                      </p>
                      <p className="text-[11px] text-zinc-500">
                        JPG, PNG, or WebP · Automatically optimized for fast loading
                      </p>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] uppercase tracking-wider text-zinc-400">
                      Title *
                    </label>
                    <input
                      type="text"
                      required
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="Golden Hour at OGI"
                      className="mt-1 w-full bg-white/[0.04] border border-white/15 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-400"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] uppercase tracking-wider text-zinc-400">
                      Category
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value as GalleryFrame['category'])}
                      className="mt-1 w-full bg-[#16161d] border border-white/15 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-400"
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] uppercase tracking-wider text-zinc-400">
                      Event / Location
                    </label>
                    <input
                      type="text"
                      value={eventOrPlace}
                      onChange={(e) => setEventOrPlace(e.target.value)}
                      className="mt-1 w-full bg-white/[0.04] border border-white/15 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-400"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] uppercase tracking-wider text-zinc-400">
                      Camera / Device
                    </label>
                    <input
                      type="text"
                      value={camera}
                      onChange={(e) => setCamera(e.target.value)}
                      className="mt-1 w-full bg-white/[0.04] border border-white/15 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { label: 'Lens', val: lens, set: setLens },
                    { label: 'Aperture', val: aperture, set: setAperture },
                    { label: 'Shutter', val: shutter, set: setShutter },
                    { label: 'ISO', val: iso, set: setIso },
                  ].map((field) => (
                    <div key={field.label}>
                      <label className="text-[10px] uppercase tracking-wider text-zinc-500">
                        {field.label}
                      </label>
                      <input
                        type="text"
                        value={field.val}
                        onChange={(e) => field.set(e.target.value)}
                        className="mt-1 w-full bg-white/[0.04] border border-white/15 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-400"
                      />
                    </div>
                  ))}
                </div>

                {error && <p className="text-xs text-rose-400">{error}</p>}
                {successMsg && (
                  <p className="text-xs text-emerald-300 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    {successMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-blue-600 hover:from-indigo-400 hover:to-blue-500 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 cursor-pointer transition-all disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Compressing &amp; Uploading…</span>
                    </>
                  ) : (
                    <>
                      <Upload className="w-4 h-4" />
                      <span>Publish to Gallery</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
