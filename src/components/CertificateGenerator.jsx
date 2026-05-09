import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { X, Download, Printer, CheckCircle, Award } from 'lucide-react';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';

const CertificateGenerator = ({ cgpa, onClose }) => {
  const [formData, setFormData] = useState({
    studentName: '',
    collegeName: '',
    degree: '',
    department: '',
    enrollmentNo: '',
    academicYear: '2023-2024',
    semester: 'Sixth',
    date: new Date().toISOString().split('T')[0]
  });
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const certificateRef = useRef(null);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleGenerate = (e) => {
    e.preventDefault();
    setShowPreview(true);
  };

  const downloadPDF = async () => {
    if (!certificateRef.current) return;
    setIsGenerating(true);
    try {
      const canvas = await html2canvas(certificateRef.current, {
        scale: 2,
        useCORS: true,
        logging: false,
        scrollY: -window.scrollY
      });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('landscape', 'mm', 'a4');
      
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
      
      // Calculate ratio to fit both width and height exactly on the A4 page
      const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
      
      const targetWidth = imgWidth * ratio;
      const targetHeight = imgHeight * ratio;
      
      // Center the image on the PDF
      const imgX = (pdfWidth - targetWidth) / 2;
      const imgY = (pdfHeight - targetHeight) / 2;
      
      pdf.addImage(imgData, 'PNG', imgX, imgY, targetWidth, targetHeight);
      pdf.save(`${formData.studentName || 'Student'}_Certificate.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please check the console for details.');
    }
    setIsGenerating(false);
  };

  const printCertificate = () => {
    window.print();
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto"
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="relative w-full max-w-4xl bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl overflow-hidden my-8"
      >
        <motion.button 
          onClick={() => { onClose(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-4 left-4 px-5 py-2.5 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 text-white rounded-full transition-all z-10 flex items-center gap-2 text-sm font-bold shadow-[0_0_20px_rgba(217,70,239,0.5)] hover:shadow-[0_0_35px_rgba(6,182,212,0.8)] group hover:scale-105 border-2 border-white/20"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:-translate-y-0.5 transition-transform">
            <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
            <polyline points="9 22 9 12 15 12 15 22"/>
          </svg>
          <span className="hidden sm:inline uppercase tracking-widest text-xs">Home</span>
        </motion.button>

        <div className="p-8 md:p-10">
          {!showPreview ? (
            <div>
              <h2 className="text-3xl font-bold mb-2 neon-text">Generate Academic Certificate</h2>
              <p className="text-slate-400 mb-8">Fill in the details below to generate your official performance certificate.</p>
              
              <form onSubmit={handleGenerate} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Student Full Name</label>
                  <input required name="studentName" value={formData.studentName} onChange={handleInputChange} className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-none transition-all" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">College/University Name</label>
                  <input required name="collegeName" value={formData.collegeName} onChange={handleInputChange} className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-none transition-all" placeholder="University of Technology" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Degree</label>
                  <input required name="degree" value={formData.degree} onChange={handleInputChange} className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-none transition-all" placeholder="Bachelor of Science" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Department</label>
                  <input required name="department" value={formData.department} onChange={handleInputChange} className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-none transition-all" placeholder="Computer Science" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Enrollment / Register Number</label>
                  <input required name="enrollmentNo" value={formData.enrollmentNo} onChange={handleInputChange} className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-none transition-all" placeholder="REG2023001" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Academic Year</label>
                  <input required name="academicYear" value={formData.academicYear} onChange={handleInputChange} className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-none transition-all" placeholder="2023-2024" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Semester</label>
                  <input required name="semester" value={formData.semester} onChange={handleInputChange} className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-none transition-all" placeholder="Sixth" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Date of Issue</label>
                  <input required type="date" name="date" value={formData.date} onChange={handleInputChange} className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-none transition-all" />
                </div>

                <div className="md:col-span-2 flex justify-end mt-4">
                  <button type="submit" className="px-8 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl transition-colors shadow-[0_0_20px_rgba(6,182,212,0.4)]">
                    Preview Certificate
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <div className="flex flex-col items-center">
              <div className="w-full flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-white">Certificate Preview</h2>
                <div className="flex gap-3">
                  <button onClick={() => setShowPreview(false)} className="px-4 py-2 border border-slate-600 rounded-lg text-sm hover:bg-slate-800 transition-colors">Edit Details</button>
                  <button onClick={downloadPDF} disabled={isGenerating} className="px-4 py-2 bg-purple-600 hover:bg-purple-500 rounded-lg text-sm font-bold transition-colors flex items-center gap-2 disabled:opacity-50">
                    {isGenerating ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div> : <Download size={16} />}
                    {isGenerating ? 'Generating...' : 'Download PDF'}
                  </button>
                </div>
              </div>

              {/* Certificate Design */}
              <div className="w-full overflow-x-auto pb-4 custom-scrollbar flex justify-center">
                <div 
                  ref={certificateRef}
                  className="w-[800px] bg-[#ffffff] text-[#0f172a] relative p-12 shrink-0 shadow-2xl mx-auto overflow-hidden min-h-[600px] flex flex-col"
                  style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'100\' height=\'100\' viewBox=\'0 0 100 100\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z\' fill=\'%23f1f5f9\' fill-opacity=\'0.8\' fill-rule=\'evenodd\'/%3E%3C/svg%3E")' }}
                >
                  {/* Outer Gold Border */}
                  <div className="absolute inset-4 border-2 border-[#d4af37] pointer-events-none rounded-lg flex flex-col items-center p-2 z-10">
                    {/* Inner Border */}
                    <div className="w-full h-full border border-[#d4af37] rounded flex flex-col pt-10 pb-8 px-12 relative bg-[rgba(255,255,255,0.95)]">
                      
                      {/* Takshashila Watermark Background */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-15 pointer-events-none z-0">
                        <img src="/college_bg.png" alt="University Logo Background" className="w-[450px] h-auto object-contain" />
                      </div>
                      
                      {/* Logo / Header */}
                      <div className="flex justify-between items-start mb-6 relative z-10">
                        <div className="w-20 h-20 rounded-full border border-[#e2e8f0] p-1 flex items-center justify-center bg-[#ffffff] shadow-sm overflow-hidden">
                          <img 
                            src="/logo.png" 
                            alt="Logo" 
                            className="w-full h-full object-cover" 
                            onError={(e) => { 
                              e.target.onerror = null; 
                              e.target.src = 'https://ui-avatars.com/api/?name=NOVYRAX&background=ffffff&color=020617&size=512&bold=true'; 
                            }} 
                          />
                          <div className="hidden text-[10px] font-bold text-[#94a3b8]">LOGO</div>
                        </div>
                        <div className="text-right">
                          <p className="text-xs font-bold text-[#64748b] uppercase tracking-widest mb-1">Official Document</p>
                          <p className="text-xs text-[#94a3b8]">Date: {formData.date}</p>
                          <p className="text-xs text-[#94a3b8]">No: {formData.enrollmentNo}</p>
                        </div>
                      </div>

                      {/* Title */}
                      <div className="text-center mb-6 relative z-10">
                        <h1 className="text-3xl font-serif font-bold text-[#0f172a] tracking-wider mb-2" style={{ fontFamily: 'Georgia, serif' }}>
                          ACADEMIC PERFORMANCE CERTIFICATE
                        </h1>
                        <div className="w-32 h-1 bg-[#d4af37] mx-auto rounded-full"></div>
                      </div>

                      {/* Body */}
                      <div className="text-center flex-1 flex flex-col justify-center relative z-10">
                        <p className="text-lg text-[#475569] mb-4 italic" style={{ fontFamily: 'Georgia, serif' }}>This is to certify that</p>
                        <h2 className="text-4xl font-bold text-[#0f172a] mb-6 border-b border-[#e2e8f0] inline-block pb-2 px-8" style={{ fontFamily: 'Georgia, serif' }}>
                          {formData.studentName || 'Student Name'}
                        </h2>
                        <p className="text-base text-[#334155] leading-relaxed max-w-2xl mx-auto" style={{ fontFamily: 'Georgia, serif' }}>
                          from <span className="font-bold">{formData.collegeName || '[College Name]'}</span> has successfully completed academic evaluation in the <span className="font-bold">{formData.department || '[Department]'}</span> department, <span className="font-bold">{formData.degree || '[Degree]'}</span> program for the academic year <span className="font-bold">{formData.academicYear || '[Year]'}</span> (Semester <span className="font-bold">{formData.semester || '[Semester]'}</span>).
                        </p>
                        
                        <div className="mt-8 flex justify-center items-center gap-6">
                          <div className="px-6 py-3 bg-[#f8fafc] rounded-lg border border-[#e2e8f0] z-10 shadow-sm">
                            <p className="text-xs text-[#64748b] uppercase tracking-widest mb-1">Secured CGPA</p>
                            <p className="text-3xl font-black text-[#0f172a]">{cgpa ? cgpa.toFixed(2) : '0.00'}</p>
                          </div>
                          
                          {/* Conditional PASS/FAIL Seal */}
                          <div className="relative w-28 h-28 flex items-center justify-center z-10">
                            {cgpa >= 5.0 ? (
                              <>
                                <svg className="absolute w-full h-full text-[#22c55e]" viewBox="0 0 100 100">
                                  <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 2" />
                                  <circle cx="50" cy="50" r="38" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1" />
                                </svg>
                                <div className="text-center z-10 text-[#16a34a] rotate-[-15deg]">
                                  <CheckCircle size={32} className="mx-auto mb-1" />
                                  <p className="font-black text-sm tracking-widest">PASS</p>
                                </div>
                              </>
                            ) : (
                              <>
                                <svg className="absolute w-full h-full text-[#ef4444]" viewBox="0 0 100 100">
                                  <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 2" />
                                  <circle cx="50" cy="50" r="38" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1" />
                                </svg>
                                <div className="text-center z-10 text-[#dc2626] rotate-[-15deg]">
                                  <X size={32} className="mx-auto mb-1" />
                                  <p className="font-black text-sm tracking-widest">FAIL</p>
                                </div>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default CertificateGenerator;
