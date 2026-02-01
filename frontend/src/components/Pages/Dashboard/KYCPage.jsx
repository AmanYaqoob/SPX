import React, { useState } from 'react';
import { Shield, Upload, CheckCircle2, AlertCircle, FileText, Image as ImageIcon } from 'lucide-react';
import { toast } from 'sonner';

const KYCPage = () => {
  const [kycStatus, setKycStatus] = useState(() => {
    return localStorage.getItem('kycStatus') || 'not_submitted';
  });
  const [formData, setFormData] = useState({
    fullName: '',
    idNumber: '',
    country: '',
    usdtAddress: '',
  });
  const [idDocument, setIdDocument] = useState(null);
  const [paymentProof, setPaymentProof] = useState(null);

  const handleFileChange = (e, type) => {
    const file = e.target.files[0];
    if (file) {
      if (type === 'id') setIdDocument(file);
      else setPaymentProof(file);
      toast.success(`${file.name} uploaded`);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.idNumber || !idDocument || !paymentProof) {
      toast.error('Please fill all required fields and upload documents');
      return;
    }

    setKycStatus('pending');
    localStorage.setItem('kycStatus', 'pending');
    toast.success('KYC submitted successfully! Awaiting admin approval.');
  };

  const statusConfig = {
    not_submitted: {
      icon: AlertCircle,
      color: 'text-yellow-500',
      bg: 'bg-yellow-500/20',
      message: 'KYC verification required to unlock all features'
    },
    pending: {
      icon: AlertCircle,
      color: 'text-yellow-500',
      bg: 'bg-yellow-500/20',
      message: 'Your KYC is under review. This may take 24-48 hours.'
    },
    approved: {
      icon: CheckCircle2,
      color: 'text-success',
      bg: 'bg-success/20',
      message: 'Your KYC is verified! All features unlocked.'
    },
    rejected: {
      icon: AlertCircle,
      color: 'text-error',
      bg: 'bg-error/20',
      message: 'KYC rejected. Please resubmit with correct information.'
    },
  };

  const currentStatus = statusConfig[kycStatus];
  const StatusIcon = currentStatus.icon;

  return (
    <div className="min-h-full bg-background px-6 py-8">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 mb-4 glow-primary">
            <Shield className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-unbounded font-black text-textMain mb-2">KYC Verification</h1>
          <p className="text-textMuted font-outfit">Verify your identity to unlock all features</p>
        </div>

        <div className={`glass-card rounded-2xl p-6 border-l-4 ${currentStatus.bg.replace('/20', '')} border-opacity-100`} data-testid="kyc-status">
          <div className="flex items-start gap-3">
            <StatusIcon className={`w-6 h-6 ${currentStatus.color} flex-shrink-0 mt-1`} />
            <div>
              <h3 className="font-outfit font-semibold text-textMain mb-1">Status: {kycStatus.replace('_', ' ').toUpperCase()}</h3>
              <p className="text-sm text-textMuted font-outfit">{currentStatus.message}</p>
            </div>
          </div>
        </div>

        {(kycStatus === 'not_submitted' || kycStatus === 'rejected') && (
          <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6 space-y-5" data-testid="kyc-form">
            <h2 className="text-xl font-unbounded font-bold text-textMain">Submit KYC</h2>
            
            <div>
              <label className="block text-sm font-medium text-textMuted mb-2 font-outfit">Full Name</label>
              <input
                type="text"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                data-testid="kyc-fullname-input"
                className="w-full bg-surfaceHighlight border border-white/10 rounded-xl px-4 py-3.5 text-textMain placeholder-textMuted focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-outfit"
                placeholder="John Doe"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-textMuted mb-2 font-outfit">ID Number</label>
              <input
                type="text"
                value={formData.idNumber}
                onChange={(e) => setFormData({ ...formData, idNumber: e.target.value })}
                data-testid="kyc-idnumber-input"
                className="w-full bg-surfaceHighlight border border-white/10 rounded-xl px-4 py-3.5 text-textMain placeholder-textMuted focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-outfit"
                placeholder="ID/Passport Number"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-textMuted mb-2 font-outfit">Country</label>
              <input
                type="text"
                value={formData.country}
                onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                data-testid="kyc-country-input"
                className="w-full bg-surfaceHighlight border border-white/10 rounded-xl px-4 py-3.5 text-textMain placeholder-textMuted focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-outfit"
                placeholder="United States"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-textMuted mb-2 font-outfit">USDT Wallet Address</label>
              <input
                type="text"
                value={formData.usdtAddress}
                onChange={(e) => setFormData({ ...formData, usdtAddress: e.target.value })}
                data-testid="kyc-wallet-input"
                className="w-full bg-surfaceHighlight border border-white/10 rounded-xl px-4 py-3.5 text-textMain placeholder-textMuted focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-outfit"
                placeholder="0x..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-textMuted mb-2 font-outfit">ID Document</label>
              <div className="relative">
                <input
                  type="file"
                  accept="image/*,.pdf"
                  onChange={(e) => handleFileChange(e, 'id')}
                  data-testid="kyc-id-upload"
                  className="hidden"
                  id="id-upload"
                />
                <label
                  htmlFor="id-upload"
                  className="flex items-center justify-center gap-3 w-full bg-surfaceHighlight border border-white/10 border-dashed rounded-xl px-4 py-6 text-textMuted hover:border-primary hover:text-primary transition-all cursor-pointer font-outfit"
                >
                  {idDocument ? (
                    <>
                      <FileText className="w-5 h-5" />
                      <span>{idDocument.name}</span>
                    </>
                  ) : (
                    <>
                      <Upload className="w-5 h-5" />
                      <span>Upload ID Document</span>
                    </>
                  )}
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-textMuted mb-2 font-outfit">USDT Payment Proof</label>
              <div className="relative">
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileChange(e, 'payment')}
                  data-testid="kyc-payment-upload"
                  className="hidden"
                  id="payment-upload"
                />
                <label
                  htmlFor="payment-upload"
                  className="flex items-center justify-center gap-3 w-full bg-surfaceHighlight border border-white/10 border-dashed rounded-xl px-4 py-6 text-textMuted hover:border-primary hover:text-primary transition-all cursor-pointer font-outfit"
                >
                  {paymentProof ? (
                    <>
                      <ImageIcon className="w-5 h-5" />
                      <span>{paymentProof.name}</span>
                    </>
                  ) : (
                    <>
                      <Upload className="w-5 h-5" />
                      <span>Upload Payment Screenshot</span>
                    </>
                  )}
                </label>
              </div>
            </div>

            <button
              type="submit"
              data-testid="kyc-submit-button"
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold py-4 rounded-xl transition-all active:scale-95 glow-primary font-outfit"
            >
              Submit KYC
            </button>
          </form>
        )}

        <div className="glass-card rounded-2xl p-6">
          <h3 className="font-outfit font-semibold text-textMain mb-4">Requirements</h3>
          <ul className="space-y-2 text-sm text-textMuted font-outfit">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
              <span>Government-issued ID (Passport, Driver's License, or National ID)</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
              <span>Clear photo showing your face and ID details</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
              <span>USDT payment proof (screenshot of transaction)</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
              <span>Valid USDT wallet address</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default KYCPage;