/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  BrowserRouter as Router, 
  Routes, 
  Route, 
  Link, 
  useParams, 
  useNavigate,
  useLocation
} from 'react-router-dom';
import { 
  Upload, 
  File, 
  Image as ImageIcon, 
  Video, 
  Package, 
  Trash2, 
  Download, 
  Search,
  HardDrive,
  Share2,
  Copy,
  Check,
  ArrowRight,
  ExternalLink,
  Eye,
  Zap,
  Shield,
  Cloud,
  Calendar,
  Globe,
  Maximize2,
  Minimize2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HostedFile {
  id: number;
  filename: string;
  original_name: string;
  mime_type: string;
  size: number;
  upload_date: string;
  url: string;
}

// --- Components ---

const Navbar = () => (
  <nav className="border-b border-white/5 bg-[#0A0A0B]/80 backdrop-blur-xl sticky top-0 z-50">
    <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
      <Link to="/" className="flex items-center gap-3 group">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-600/20 group-hover:scale-110 transition-transform">
          <HardDrive className="w-5 h-5 text-white" />
        </div>
        <h1 className="text-lg font-semibold tracking-tight text-white">Growvix <span className="text-blue-500">Host</span></h1>
      </Link>
      
      <div className="flex items-center gap-6">
        <Link to="/dashboard" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Dashboard</Link>
        <Link 
          to="/dashboard"
          className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2 rounded-full text-sm font-medium transition-all shadow-lg shadow-blue-600/20 active:scale-95"
        >
          Get Started
        </Link>
      </div>
    </div>
  </nav>
);

const LandingPage = () => (
  <div className="min-h-screen bg-[#0A0A0B]">
    <Navbar />
    
    {/* Hero Section - Recipe 11 Split Layout */}
    <main className="max-w-7xl mx-auto px-6 pt-24 pb-32">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col gap-8"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-widest">
            <Zap className="w-3 h-3" />
            Next-Gen File Hosting
          </div>
          
          <h1 className="text-6xl lg:text-8xl font-bold text-white leading-[0.9] tracking-tighter">
            Host your <br />
            <span className="text-blue-500">Media</span> with <br />
            No Limits.
          </h1>
          
          <p className="text-xl text-gray-400 max-w-lg leading-relaxed">
            A professional hosting platform for your photos, videos, and APKs. 
            Lightning fast, secure, and built for creators who value simplicity.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Link 
              to="/dashboard"
              className="w-full sm:w-auto bg-white text-black px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-200 transition-all flex items-center justify-center gap-2 group"
            >
              Start Uploading
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a 
              href="#features"
              className="w-full sm:w-auto bg-white/5 border border-white/10 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white/10 transition-all text-center"
            >
              Learn More
            </a>
          </div>
          
          <div className="flex items-center gap-8 pt-8 border-t border-white/5">
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-white">100MB</span>
              <span className="text-xs text-gray-500 uppercase tracking-widest font-bold">Per File</span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-white">∞</span>
              <span className="text-xs text-gray-500 uppercase tracking-widest font-bold">Storage</span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-white">0s</span>
              <span className="text-xs text-gray-500 uppercase tracking-widest font-bold">Wait Time</span>
            </div>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="relative"
        >
          <div className="aspect-square bg-gradient-to-br from-blue-600/20 to-purple-600/20 rounded-[40px] border border-white/10 overflow-hidden backdrop-blur-3xl shadow-2xl shadow-blue-500/10">
            <div className="absolute inset-0 grid grid-cols-2 gap-4 p-8">
              <div className="bg-white/5 rounded-2xl border border-white/10 p-6 flex flex-col justify-between">
                <ImageIcon className="w-10 h-10 text-blue-400" />
                <span className="text-sm font-medium text-gray-400">Photo Hosting</span>
              </div>
              <div className="bg-white/5 rounded-2xl border border-white/10 p-6 flex flex-col justify-between">
                <Video className="w-10 h-10 text-purple-400" />
                <span className="text-sm font-medium text-gray-400">Video Player</span>
              </div>
              <div className="bg-white/5 rounded-2xl border border-white/10 p-6 flex flex-col justify-between">
                <Package className="w-10 h-10 text-green-400" />
                <span className="text-sm font-medium text-gray-400">APK Distribution</span>
              </div>
              <div className="bg-blue-600 rounded-2xl p-6 flex flex-col justify-between shadow-xl shadow-blue-600/30">
                <Cloud className="w-10 h-10 text-white" />
                <span className="text-sm font-medium text-white">Cloud Sync</span>
              </div>
            </div>
          </div>
          
          {/* Floating elements */}
          <div className="absolute -top-8 -right-8 w-32 h-32 bg-blue-500/20 blur-[80px] rounded-full"></div>
          <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-purple-500/20 blur-[80px] rounded-full"></div>
        </motion.div>
      </div>
    </main>
    
    {/* Features Section */}
    <section id="features" className="py-32 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold text-white mb-4">Everything you need to host.</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            We built Growvix to be the fastest way to share your media. 
            No complex dashboards, no hidden fees, just pure hosting.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: <Zap />, title: "Lightning Fast", desc: "Optimized delivery for all your media assets." },
            { icon: <Shield />, title: "Secure Storage", desc: "Your files are stored with enterprise-grade security." },
            { icon: <Share2 />, title: "Easy Sharing", desc: "One-click links for HTML views or direct downloads." }
          ].map((feature, i) => (
            <div key={i} className="p-8 bg-white/5 border border-white/10 rounded-3xl hover:border-white/20 transition-all">
              <div className="w-12 h-12 bg-blue-600/10 rounded-xl flex items-center justify-center text-blue-400 mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

const FileViewPage = () => {
  const { id } = useParams();
  const [file, setFile] = useState<HostedFile | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const fetchFile = async () => {
      try {
        const response = await fetch(`/api/files/${id}`);
        if (response.ok) {
          const data = await response.json();
          setFile(data);
        }
      } catch (error) {
        console.error('Error fetching file:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchFile();
  }, [id]);

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  if (loading) return (
    <div className="min-h-screen bg-[#0A0A0B] flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  if (!file) return (
    <div className="min-h-screen bg-[#0A0A0B] flex flex-col items-center justify-center text-white p-6">
      <h1 className="text-4xl font-bold mb-4">File Not Found</h1>
      <p className="text-gray-400 mb-8">The file you are looking for doesn\'t exist or has been removed.</p>
      <Link to="/" className="bg-blue-600 px-6 py-3 rounded-full font-bold">Go Home</Link>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-gray-200">
      <Navbar />
      
      <main className="max-w-6xl mx-auto px-6 py-12 lg:py-20">
        <div className="flex flex-col gap-12">
          {/* Header Section */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-bold uppercase tracking-widest">
                <Cloud className="w-3 h-3" />
                Asset View
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold text-white tracking-tighter leading-tight max-w-2xl break-words">
                {file.original_name}
              </h1>
              <div className="flex items-center gap-4 text-gray-500 text-sm font-medium">
                <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> {new Date(file.upload_date).toLocaleDateString()}</span>
                <span className="flex items-center gap-1.5"><HardDrive className="w-4 h-4" /> {(file.size / 1024 / 1024).toFixed(2)} MB</span>
              </div>
            </div>
            
            <div className="flex flex-wrap items-center gap-3">
              <button 
                onClick={copyLink}
                className="flex-1 md:flex-none bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-full font-bold transition-all flex items-center justify-center gap-2 shadow-xl shadow-blue-600/20 active:scale-95"
              >
                {copied ? <Check className="w-5 h-5" /> : <Share2 className="w-5 h-5" />}
                {copied ? 'Copied Link' : 'Share Link'}
              </button>
              <a 
                href={file.url} 
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 md:flex-none bg-white/5 hover:bg-white/10 border border-white/10 text-white px-8 py-4 rounded-full font-bold transition-all flex items-center justify-center gap-2 active:scale-95"
              >
                <Eye className="w-5 h-5" />
                View Original
              </a>
              <a 
                href={file.url} 
                download={file.original_name}
                className="flex-1 md:flex-none bg-white/5 hover:bg-white/10 border border-white/10 text-white px-8 py-4 rounded-full font-bold transition-all flex items-center justify-center gap-2 active:scale-95"
              >
                <Download className="w-5 h-5" />
                Download
              </a>
            </div>
          </div>

          {/* Preview Section - Recipe 7 Atmospheric */}
          <div className={`relative group ${isFullscreen ? 'fixed inset-0 z-[100] bg-black flex items-center justify-center p-0' : ''}`}>
            <div className={`${isFullscreen ? 'w-full h-full rounded-none border-none' : 'rounded-[40px] bg-white/5 border border-white/10 shadow-2xl min-h-[400px] p-4 lg:p-12'} overflow-hidden flex items-center justify-center relative`}>
              {file.mime_type.startsWith('image/') ? (
                <img 
                  src={file.url} 
                  alt={file.original_name} 
                  className={`${isFullscreen ? 'max-w-full max-h-full' : 'max-w-full max-h-[70vh] rounded-2xl'} shadow-2xl object-contain`} 
                  referrerPolicy="no-referrer" 
                />
              ) : file.mime_type.startsWith('video/') ? (
                <video controls className={`${isFullscreen ? 'w-full h-full' : 'max-w-full max-h-[70vh] rounded-2xl'} shadow-2xl`}>
                  <source src={file.url} type={file.mime_type} />
                  Your browser does not support the video tag.
                </video>
              ) : (
                <div className="flex flex-col items-center gap-6 py-20">
                  <div className="w-32 h-32 bg-white/5 rounded-[40px] flex items-center justify-center border border-white/10">
                    <File className="w-16 h-16 text-blue-500" />
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-white mb-2">Binary File</p>
                    <p className="text-gray-500">This file type cannot be previewed directly.</p>
                  </div>
                </div>
              )}

              {/* Fullscreen Toggle Button */}
              {(file.mime_type.startsWith('image/') || file.mime_type.startsWith('video/')) && (
                <button 
                  onClick={toggleFullscreen}
                  className="absolute top-8 right-8 w-12 h-12 bg-black/50 hover:bg-black/80 backdrop-blur-md text-white rounded-full flex items-center justify-center transition-all z-10"
                  title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
                >
                  {isFullscreen ? <Minimize2 className="w-6 h-6" /> : <Maximize2 className="w-6 h-6" />}
                </button>
              )}
            </div>
            
            {/* Ambient Background Glow */}
            {!isFullscreen && <div className="absolute -z-10 inset-0 opacity-20 blur-[100px] bg-gradient-to-br from-blue-600 to-purple-600 rounded-full"></div>}
          </div>

          {/* Quick Actions Bar below preview */}
          <div className="flex flex-wrap items-center justify-center gap-4 py-4 md:hidden">
            <button 
              onClick={copyLink}
              className="flex-1 bg-blue-600 text-white px-6 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 active:scale-95"
            >
              {copied ? <Check className="w-5 h-5" /> : <Share2 className="w-5 h-5" />}
              Share
            </button>
            <a 
              href={file.url} 
              download={file.original_name}
              className="flex-1 bg-white/10 text-white px-6 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 active:scale-95 border border-white/10"
            >
              <Download className="w-5 h-5" />
              Download
            </a>
          </div>

          {/* Details & Metadata */}
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-8">
              <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 lg:p-10">
                <h3 className="text-xl font-bold text-white mb-8">Asset Specifications</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-8">
                  <div className="space-y-1">
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Mime Type</p>
                    <p className="text-white font-medium text-lg">{file.mime_type}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">File Size</p>
                    <p className="text-white font-medium text-lg">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Asset ID</p>
                    <p className="text-white font-medium font-mono text-lg">#{file.id}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Direct Access</p>
                    <a href={file.url} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 font-medium text-lg flex items-center gap-2 group">
                      Open in new tab
                      <ExternalLink className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="bg-blue-600 rounded-[32px] p-10 text-white shadow-2xl shadow-blue-600/20 relative overflow-hidden group">
                <div className="relative z-10">
                  <Cloud className="w-12 h-12 mb-6" />
                  <h3 className="text-2xl font-bold mb-3">Host your own.</h3>
                  <p className="text-blue-100 mb-8 leading-relaxed">
                    Join thousands of users who trust Growvix for their asset hosting needs.
                  </p>
                  <Link to="/dashboard" className="block w-full bg-white text-blue-600 py-4 rounded-full font-bold text-center hover:scale-105 transition-transform">
                    Start Hosting
                  </Link>
                </div>
                {/* Decorative circle */}
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

const Dashboard = () => {
  const [files, setFiles] = useState<HostedFile[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'image' | 'video' | 'apk'>('all');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [copiedId, setCopiedId] = useState<number | null>(null);

  useEffect(() => {
    fetchFiles();
  }, []);

  const fetchFiles = async () => {
    try {
      const response = await fetch('/api/files');
      if (response.ok) {
        const data = await response.json();
        setFiles(data);
      }
    } catch (error) {
      console.error('Error fetching files:', error);
    }
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);

    try {
      // 1. Try to get Cloudinary signature for direct upload (Vercel-friendly)
      const sigResponse = await fetch('/api/auth/cloudinary-signature');
      const sigData = await sigResponse.json();

      if (sigData.signature && sigData.cloud_name) {
        // Direct upload to Cloudinary
        const formData = new FormData();
        formData.append('file', file);
        formData.append('api_key', sigData.api_key);
        formData.append('timestamp', sigData.timestamp);
        formData.append('signature', sigData.signature);
        formData.append('upload_preset', sigData.upload_preset);

        const cloudinaryUrl = `https://api.cloudinary.com/v1_1/${sigData.cloud_name}/auto/upload`;
        const uploadResponse = await fetch(cloudinaryUrl, {
          method: 'POST',
          body: formData,
        });

        if (uploadResponse.ok) {
          const uploadData = await uploadResponse.json();
          // Save metadata to our database
          await fetch('/api/files/metadata', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              original_name: file.name,
              mime_type: file.type,
              size: file.size,
              url: uploadData.secure_url,
              filename: uploadData.public_id
            }),
          });
          await fetchFiles();
          return;
        }
      }

      // 2. Fallback to local server upload (for Cloud Run or small files)
      const formData = new FormData();
      formData.append('file', file);
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        await fetchFiles();
      }
    } catch (error) {
      console.error('Upload failed:', error);
      // If Cloudinary failed, try fallback immediately if not already tried
      try {
        const formData = new FormData();
        formData.append('file', file);
        await fetch('/api/upload', { method: 'POST', body: formData });
        await fetchFiles();
      } catch (fallbackError) {
        console.error('Fallback upload also failed:', fallbackError);
      }
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const deleteFile = async (id: number) => {
    if (!confirm('Are you sure you want to delete this file?')) return;
    try {
      const response = await fetch(`/api/files/${id}`, { method: 'DELETE' });
      if (response.ok) {
        setFiles(files.filter(f => f.id !== id));
      }
    } catch (error) {
      console.error('Delete failed:', error);
    }
  };

  const copyViewLink = (id: number) => {
    const link = `${window.location.origin}/v/${id}`;
    navigator.clipboard.writeText(link);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const formatSize = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getFileIcon = (mime: string) => {
    if (mime.startsWith('image/')) return <ImageIcon className="w-5 h-5 text-blue-400" />;
    if (mime.startsWith('video/')) return <Video className="w-5 h-5 text-purple-400" />;
    if (mime.includes('android') || mime.includes('apk')) return <Package className="w-5 h-5 text-green-400" />;
    return <File className="w-5 h-5 text-gray-400" />;
  };

  const filteredFiles = files.filter(file => {
    const matchesSearch = file.original_name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = 
      filterType === 'all' || 
      (filterType === 'image' && file.mime_type.startsWith('image/')) ||
      (filterType === 'video' && file.mime_type.startsWith('video/')) ||
      (filterType === 'apk' && (file.mime_type.includes('android') || file.mime_type.includes('apk')));
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-gray-200">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Dashboard Hero - Recipe 11 Style */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-bold uppercase tracking-widest w-fit">
              <Cloud className="w-3 h-3" />
              Cloud Dashboard
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold text-white leading-[0.9] tracking-tighter">
              Manage your <br />
              <span className="text-blue-500">Assets.</span>
            </h1>
            <p className="text-gray-400 max-w-md leading-relaxed">
              Upload, share, and organize your media with lightning speed. 
              Everything you host is secured and ready for distribution.
            </p>
            
            <div className="flex items-center gap-4 pt-4">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex-1">
                <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold block mb-1">Total Files</span>
                <span className="text-2xl font-bold text-white">{files.length}</span>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex-1">
                <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold block mb-1">Storage Used</span>
                <span className="text-2xl font-bold text-white">{formatSize(files.reduce((acc, f) => acc + f.size, 0))}</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative group"
          >
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="aspect-[16/9] bg-white/5 border-2 border-dashed border-white/10 rounded-[32px] flex flex-col items-center justify-center gap-4 cursor-pointer hover:border-blue-500/50 hover:bg-blue-500/5 transition-all group"
            >
              <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-blue-600/20 group-hover:scale-110 transition-transform">
                {isUploading ? <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <Upload className="w-8 h-8 text-white" />}
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-white">{isUploading ? 'Uploading...' : 'Drop files here'}</p>
                <p className="text-sm text-gray-500">or click to browse from device</p>
              </div>
            </div>
            <input type="file" ref={fileInputRef} onChange={handleUpload} className="hidden" />
            
            {/* Decorative blur */}
            <div className="absolute -z-10 inset-0 opacity-20 blur-[60px] bg-blue-600 rounded-full group-hover:opacity-30 transition-opacity"></div>
          </motion.div>
        </div>

        {/* Search & Filters */}
        <div className="flex flex-col md:flex-row gap-6 mb-12 items-center">
          <div className="flex-1 relative group w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600 group-focus-within:text-blue-500 transition-colors" />
            <input 
              type="text" 
              placeholder="Search assets..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-blue-500/50 transition-all text-sm font-medium"
            />
          </div>
          
          <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto no-scrollbar pb-2 md:pb-0">
            {(['all', 'image', 'video', 'apk'] as const).map((type) => (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={`px-6 py-3 rounded-2xl text-xs font-bold border transition-all whitespace-nowrap ${
                  filterType === type 
                  ? 'bg-blue-600 text-white border-blue-500 shadow-lg shadow-blue-600/20' 
                  : 'bg-white/5 border-white/10 text-gray-500 hover:bg-white/10'
                }`}
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}s
              </button>
            ))}
          </div>
        </div>

        {/* File Grid - Recipe 2 Editorial Style */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredFiles.map((file) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                key={file.id}
                className="group relative bg-white/5 border border-white/10 rounded-[32px] overflow-hidden hover:border-white/20 transition-all flex flex-col"
              >
                <div className="aspect-[4/3] bg-black/40 relative overflow-hidden flex items-center justify-center">
                  {file.mime_type.startsWith('image/') ? (
                    <img 
                      src={file.url} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                      referrerPolicy="no-referrer" 
                    />
                  ) : file.mime_type.startsWith('video/') ? (
                    <div className="relative w-full h-full">
                      <video className="w-full h-full object-cover opacity-50">
                        <source src={file.url} type={file.mime_type} />
                      </video>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Video className="w-12 h-12 text-white/20 group-hover:text-white/40 transition-colors" />
                      </div>
                    </div>
                  ) : (
                    <div className="w-20 h-20 bg-white/5 rounded-3xl flex items-center justify-center border border-white/10">
                      {getFileIcon(file.mime_type)}
                    </div>
                  )}
                  
                  {/* Overlay Actions - Visible on Hover for Desktop, Always for Mobile */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3 backdrop-blur-sm md:flex hidden">
                    <Link 
                      to={`/v/${file.id}`}
                      className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                    >
                      <Eye className="w-5 h-5" />
                    </Link>
                    <button 
                      onClick={() => copyViewLink(file.id)}
                      className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-xl shadow-blue-600/20"
                    >
                      {copiedId === file.id ? <Check className="w-5 h-5" /> : <Share2 className="w-5 h-5" />}
                    </button>
                    <a 
                      href={file.url}
                      download={file.original_name}
                      className="w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-xl shadow-green-600/20"
                    >
                      <Download className="w-5 h-5" />
                    </a>
                    <button 
                      onClick={() => deleteFile(file.id)}
                      className="w-12 h-12 bg-red-500 text-white rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                
                <div className="p-6 flex flex-col gap-4">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="text-white font-bold truncate text-lg" title={file.original_name}>
                        {file.original_name}
                      </h3>
                      <div className="px-2 py-1 rounded-md bg-white/5 border border-white/10 text-[10px] text-gray-500 font-bold uppercase tracking-widest">
                        {file.mime_type.split('/')[1]}
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-xs text-gray-500 font-medium">
                      <span>{formatSize(file.size)}</span>
                      <span>{new Date(file.upload_date).toLocaleDateString()}</span>
                    </div>
                  </div>

                  {/* Mobile Action Bar - Always Visible */}
                  <div className="flex items-center gap-2 md:hidden">
                    <Link 
                      to={`/v/${file.id}`}
                      className="flex-1 bg-white/10 hover:bg-white/20 text-white py-3 rounded-xl flex items-center justify-center gap-2 text-xs font-bold transition-all"
                    >
                      <Eye className="w-4 h-4" />
                      View
                    </Link>
                    <button 
                      onClick={() => copyViewLink(file.id)}
                      className="flex-1 bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 py-3 rounded-xl flex items-center justify-center gap-2 text-xs font-bold transition-all"
                    >
                      {copiedId === file.id ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                      Share
                    </button>
                    <a 
                      href={file.url}
                      download={file.original_name}
                      className="flex-1 bg-green-600/20 hover:bg-green-600/30 text-green-400 py-3 rounded-xl flex items-center justify-center gap-2 text-xs font-bold transition-all"
                    >
                      <Download className="w-4 h-4" />
                      Save
                    </a>
                    <button 
                      onClick={() => deleteFile(file.id)}
                      className="w-12 bg-red-500/10 hover:bg-red-500/20 text-red-500 py-3 rounded-xl flex items-center justify-center transition-all"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          
          {filteredFiles.length === 0 && !isUploading && (
            <div className="col-span-full py-32 text-center bg-white/5 border border-white/10 border-dashed rounded-[40px]">
              <File className="w-16 h-16 text-gray-800 mx-auto mb-6" />
              <h3 className="text-xl font-bold text-white mb-2">No assets found</h3>
              <p className="text-gray-500 max-w-xs mx-auto">
                Your library is empty. Start by uploading your first photo, video, or APK.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

// --- Main App ---

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/v/:id" element={<FileViewPage />} />
      </Routes>
    </Router>
  );
}
