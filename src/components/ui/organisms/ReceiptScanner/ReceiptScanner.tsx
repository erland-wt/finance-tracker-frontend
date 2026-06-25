'use client'

import { useState, useRef } from 'react'
import Tesseract from 'tesseract.js'
import toast from 'react-hot-toast'
import Button from '@/components/ui/atoms/Button'

type ReceiptScannerProps = {
  onScanSuccess: (amount: string, note: string) => void
}

export default function ReceiptScanner({ onScanSuccess }: ReceiptScannerProps) {
    const [isScanning, setIsScanning] = useState(false)
    const [scanError, setScanError] = useState<string | null>(null)
    
    const fileInputRef = useRef<HTMLInputElement>(null)
    const cameraInputRef = useRef<HTMLInputElement>(null)

    // Mengubah gambar menjadi Hitam-Putih Kontras Tinggi
    const preprocessImage = (file: File): Promise<string> => {
        return new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = (event) => {
            const img = new Image()
            img.onload = () => {
            const canvas = document.createElement('canvas')
            const ctx = canvas.getContext('2d')
            if (!ctx) return resolve(event.target?.result as string)

            canvas.width = img.width
            canvas.height = img.height
            ctx.drawImage(img, 0, 0)

            const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
            const data = imageData.data

            // Menerapkan Grayscale dan Binarization (Thresholding)
            for (let i = 0; i < data.length; i += 4) {
                const r = data[i]
                const g = data[i + 1]
                const b = data[i + 2]
                
                const avg = (r * 0.299 + g * 0.587 + b * 0.114)
                const threshold = 130
                const color = avg > threshold ? 255 : 0 
                
                data[i] = color     
                data[i + 1] = color 
                data[i + 2] = color 
            }

            ctx.putImageData(imageData, 0, 0)
            resolve(canvas.toDataURL('image/png'))
            }
            img.onerror = reject
            img.src = event.target?.result as string
        }
        reader.readAsDataURL(file)
        })
    }

    const processImage = async (file: File) => {
        if (!file) return

        setIsScanning(true)
        setScanError(null)
        const toastId = toast.loading('Sedang memindai struk...')

        try {
        // Preprocessing Gambar
        const processedImageUrl = await preprocessImage(file)

        // Proses OCR
        const { data: { text } } = await Tesseract.recognize(processedImageUrl, 'ind+eng')

        const lines = text.split('\n').map(line => line.trim()).filter(line => line.length > 0)

        if (lines.length < 2) {
            throw new Error('Maaf, scan gagal. Pastikan foto memiliki cahaya yang cukup dan lekukan struk sudah diratakan.')
        }

        // Ekstrak Nama Toko (Baris pertama yang bukan angka)
        let extractedStoreName = lines[0]
        if (/^[0-9]+$/.test(extractedStoreName) && lines.length > 1) {
            extractedStoreName = lines[1]
        }

        // Ekstrak Total Harga menggunakan Regex yang lebih canggih untuk struk Indonesia
        let extractedAmount = ''
        const totalRegex = /(?:total|amount|bayar|netto|tagihan|jml|tt|tl)[\s:;=\.\-]*([Rp\s]*[0-9]{1,3}(?:[.,][0-9]{3})*(?:[.,][0-9]{1,2})?)/i
        
        const match = text.match(totalRegex)
        if (match && match[1]) {
            extractedAmount = match[1].replace(/[^0-9]/g, '')
        }

        if (!extractedAmount || extractedAmount.length < 3) {
            throw new Error('Maaf, scan gagal menemukan Total Harga. Coba posisikan kamera lebih tegak dan hindari bayangan pada struk.')
        }

        onScanSuccess(extractedAmount, extractedStoreName)
        toast.success('Berhasil membaca struk!', { id: toastId })

        } catch (error) {
        console.error(error)
        toast.dismiss(toastId)
        setScanError(error instanceof Error ? error.message : 'Terjadi kesalahan sistem saat memindai.')
        } finally {
        setIsScanning(false)
        if (fileInputRef.current) fileInputRef.current.value = ''
        if (cameraInputRef.current) cameraInputRef.current.value = ''
        }
    }

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) processImage(file)
    }

    return (
        <div className="flex flex-col rounded-xl border border-dashed border-[#9AA17A] bg-[#BAC399]/10 p-6">
        <h3 className="mb-4 text-center text-sm font-semibold text-[#51553f] md:text-base">
            Isi Otomatis dengan Scan Struk (OCR)
        </h3>
        
        {/* Card Notification untuk Error */}
        {scanError && (
            <div className="mb-6 flex w-full items-start gap-3 rounded-lg border-l-4 border-red-500 bg-white p-4 shadow-sm">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-red-500 shrink-0">
                <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            <div className="flex-1">
                <h4 className="text-sm font-bold text-gray-800">Pemindaian Gagal</h4>
                <p className="mt-1 text-sm text-gray-600 leading-relaxed">{scanError}</p>
            </div>
            <button 
                onClick={() => setScanError(null)}
                className="text-gray-400 hover:text-gray-600 transition"
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
            </div>
        )}

        <div className="flex w-full flex-col items-center justify-center gap-4 sm:flex-row">
            <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
            />
            <input
                type="file"
                accept="image/*"
                capture="environment"
                ref={cameraInputRef}
                onChange={handleFileChange}
                className="hidden"
            />

            <Button
                type="button"
                variant="secondary"
                onClick={() => fileInputRef.current?.click()}
                disabled={isScanning}
                className="flex items-center justify-center gap-2 rounded bg-[#9AA17A] px-4 py-2 shadow-sm hover:bg-[#8AA17A] border border-[#9AA17A]"
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                {isScanning ? 'Memindai...' : 'Unggah Gambar'}
            </Button>

            <h2 className="text-lg font-semibold text-gray-800 tracking-widest">Atau</h2>

            <Button
                type="button"
                variant="primary"
                onClick={() => cameraInputRef.current?.click()}
                disabled={isScanning}
                className="flex items-center justify-center gap-2 rounded border-5 border-[#9AA17A] px-4 py-2 text-[#9AA17A] shadow-sm hover:border-[#8AA17A] hover:text-[#8AA17A]"
            >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>
            Buka Kamera
            </Button>
        </div>
        </div>
    )
}