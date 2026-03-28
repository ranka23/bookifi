"use client"

import React, { useState } from 'react'
import { 
    useForm,
    ControllerRenderProps,
} from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Upload, Image as ImageIcon, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import LoadingOverlay from './LoadingOverlay'
import { 
    MAX_FILE_SIZE, 
    ACCEPTED_PDF_TYPES, 
    voiceOptions, 
    voiceCategories, 
    DEFAULT_VOICE 
} from '@/lib/constants'

const formSchema = z.object({
    pdfFile: z.instanceof(File, { message: "PDF file is required" })
        .refine((file) => file.size <= MAX_FILE_SIZE, `Max file size is 50MB.`)
        .refine((file) => ACCEPTED_PDF_TYPES.includes(file.type), "Only .pdf format is supported."),
    coverImage: z.instanceof(File).optional()
        .refine((file) => !file || file.size <= 10 * 1024 * 1024, `Max image size is 10MB.`),
    title: z.string().min(1, "Title is required"),
    author: z.string().min(1, "Author name is required"),
    voice: z.string().min(1, "Please select a voice"),
})

const UploadForm = () => {
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [pdfName, setPdfName] = useState<string | null>(null)
    const [coverName, setCoverName] = useState<string | null>(null)

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            title: "",
            author: "",
            voice: DEFAULT_VOICE,
        },
    })

    async function onSubmit(values: z.infer<typeof formSchema>) {
        setIsSubmitting(true)
        console.log(values)
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 3000))
        setIsSubmitting(false)
    }

    const handleFileChange = (
        e: React.ChangeEvent<HTMLInputElement>, 
        field: ControllerRenderProps<z.infer<typeof formSchema>, "pdfFile" | "coverImage">, 
        setName: (name: string | null) => void
    ) => {
        const file = e.target.files?.[0]
        if (file) {
            field.onChange(file)
            setName(file.name)
        }
    }

    const removeFile = (
        field: ControllerRenderProps<z.infer<typeof formSchema>, "pdfFile" | "coverImage">, 
        setName: (name: string | null) => void
    ) => {
        field.onChange(undefined)
        setName(null)
    }

    return (
        <div className="space-y-8">
            {isSubmitting && <LoadingOverlay />}
            
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    {/* PDF File Upload */}
                    <FormField
                        control={form.control}
                        name="pdfFile"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Book PDF File</FormLabel>
                                <FormControl>
                                    <div className="relative">
                                        {!pdfName ? (
                                            <div className="upload-dropzone group">
                                                <input
                                                    type="file"
                                                    accept=".pdf"
                                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                                    onChange={(e) => handleFileChange(e, field, setPdfName)}
                                                />
                                                <Upload className="upload-dropzone-icon" />
                                                <p className="upload-dropzone-text">Click to upload PDF text</p>
                                                <p className="upload-dropzone-hint">PDF file (max 50MB)</p>
                                            </div>
                                        ) : (
                                            <div className="upload-dropzone-uploaded flex items-center justify-between p-4 border rounded-lg bg-white">
                                                <div className="flex items-center space-x-3 overflow-hidden">
                                                    <Upload className="w-5 h-5 text-[#663820] shrink-0" />
                                                    <span className="truncate font-medium">{pdfName}</span>
                                                </div>
                                                <Button
                                                    type="button"
                                                    variant="ghost"
                                                    size="icon-sm"
                                                    className="upload-dropzone-remove text-red-500"
                                                    onClick={() => removeFile(field, setPdfName)}
                                                >
                                                    <X className="w-4 h-4" />
                                                </Button>
                                            </div>
                                        )}
                                    </div>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    {/* Cover Image Upload */}
                    <FormField
                        control={form.control}
                        name="coverImage"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Cover Image (Optional)</FormLabel>
                                <FormControl>
                                    <div className="relative">
                                        {!coverName ? (
                                            <div className="upload-dropzone group">
                                                <input
                                                    type="file"
                                                    accept="image/*"
                                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                                    onChange={(e) => handleFileChange(e, field, setCoverName)}
                                                />
                                                <ImageIcon className="upload-dropzone-icon" />
                                                <p className="upload-dropzone-text">Click to upload cover image</p>
                                                <p className="upload-dropzone-hint">Leave empty to auto-generate from PDF</p>
                                            </div>
                                        ) : (
                                            <div className="upload-dropzone-uploaded flex items-center justify-between p-4 border rounded-lg bg-white">
                                                <div className="flex items-center space-x-3 overflow-hidden">
                                                    <ImageIcon className="w-5 h-5 text-[#663820] shrink-0" />
                                                    <span className="truncate font-medium">{coverName}</span>
                                                </div>
                                                <Button
                                                    type="button"
                                                    variant="ghost"
                                                    size="icon-sm"
                                                    className="upload-dropzone-remove text-red-500"
                                                    onClick={() => removeFile(field, setCoverName)}
                                                >
                                                    <X className="w-4 h-4" />
                                                </Button>
                                            </div>
                                        )}
                                    </div>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    {/* Title Input */}
                    <FormField
                        control={form.control}
                        name="title"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Title</FormLabel>
                                <FormControl>
                                    <Input 
                                        placeholder="Old Man and the Sea" 
                                        className="form-input h-12 bg-white" 
                                        {...field} 
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    {/* Author Input */}
                    <FormField
                        control={form.control}
                        name="author"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Author Name</FormLabel>
                                <FormControl>
                                    <Input 
                                        placeholder="ex: Ernest Hemmingway" 
                                        className="form-input h-12 bg-white" 
                                        {...field} 
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    {/* Voice Selector */}
                    <FormField
                        control={form.control}
                        name="voice"
                        render={({ field }) => (
                            <FormItem className="space-y-4">
                                <FormLabel>Choose Assistant Voice</FormLabel>
                                <FormControl>
                                    <RadioGroup
                                        onValueChange={field.onChange}
                                        defaultValue={field.value}
                                        className="space-y-6"
                                    >
                                        <div className="space-y-3">
                                            <p className="text-sm text-(--text-secondary)">Male Voices</p>
                                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                                {voiceCategories.male.map((key) => {
                                                    const option = voiceOptions[key as keyof typeof voiceOptions]
                                                    const isSelected = field.value === key
                                                    return (
                                                        <FormItem key={key} className="space-y-0">
                                                            <FormControl>
                                                                <RadioGroupItem value={key} className="sr-only" />
                                                            </FormControl>
                                                            <div
                                                                onClick={() => field.onChange(key)}
                                                                className={cn(
                                                                    "voice-selector-option block p-4 rounded-xl border transition-all cursor-pointer",
                                                                    isSelected ? "voice-selector-option-selected border-[#663820] bg-[#fdfaf3]" : "bg-white"
                                                                )}
                                                            >
                                                                <div className="flex items-center space-x-3 mb-1">
                                                                    <div className={cn(
                                                                        "w-4 h-4 rounded-full border flex items-center justify-center",
                                                                        isSelected ? "border-[#663820] bg-[#663820]" : "border-gray-300"
                                                                    )}>
                                                                        {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                                                                    </div>
                                                                    <span className="font-bold">{option.name}</span>
                                                                </div>
                                                                <p className="text-xs text-(--text-secondary) leading-tight">{option.description}</p>
                                                            </div>
                                                        </FormItem>
                                                    )
                                                })}
                                            </div>
                                        </div>

                                        <div className="space-y-3">
                                            <p className="text-sm text-(--text-secondary)">Female Voices</p>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                {voiceCategories.female.map(key => {
                                                    const voice = voiceOptions[key as keyof typeof voiceOptions]
                                                    const isSelected = field.value === key
                                                    return (
                                                        <FormItem key={key} className="space-y-0">
                                                            <FormControl>
                                                                <RadioGroupItem value={key} className="sr-only" />
                                                            </FormControl>
                                                            <div
                                                                onClick={() => field.onChange(key)}
                                                                className={cn(
                                                                    "voice-selector-option block p-4 rounded-xl border transition-all cursor-pointer",
                                                                    isSelected ? "voice-selector-option-selected border-[#663820] bg-[#fdfaf3]" : "bg-white"
                                                                )}
                                                            >
                                                                <div className="flex items-center space-x-3 mb-1">
                                                                    <div className={cn(
                                                                        "w-4 h-4 rounded-full border flex items-center justify-center",
                                                                        isSelected ? "border-[#663820] bg-[#663820]" : "border-gray-300"
                                                                    )}>
                                                                        {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                                                                    </div>
                                                                    <span className="font-bold">{voice.name}</span>
                                                                </div>
                                                                <p className="text-xs text-(--text-secondary) leading-tight">{voice.description}</p>
                                                            </div>
                                                        </FormItem>
                                                    )
                                                })}
                                            </div>
                                        </div>
                                    </RadioGroup>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <Button type="submit" className="form-btn">
                        Begin Synthesis
                    </Button>
                </form>
            </Form>
        </div>
    )
}

export default UploadForm
