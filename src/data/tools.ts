/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PdfTool } from '../types';

export const ALL_PDF_TOOLS: PdfTool[] = [
  // Category A: PDF Converter
  { id: 'pdf-to-word', name: 'PDF to Word', category: 'converter', description: 'Convert PDF documents into editable Microsoft Word (.docx) files.', iconName: 'FileText', popular: true, actionType: 'convert' },
  { id: 'word-to-pdf', name: 'Word to PDF', category: 'converter', description: 'Transform DOCX and DOC documents into secure, professional PDFs.', iconName: 'FileCheck', popular: true, actionType: 'convert' },
  { id: 'pdf-to-excel', name: 'PDF to Excel', category: 'converter', description: 'Extract tables and financial data from PDFs into Excel spreadsheets.', iconName: 'Table', actionType: 'convert' },
  { id: 'excel-to-pdf', name: 'Excel to PDF', category: 'converter', description: 'Convert Excel spreadsheets (.xlsx, .xls) into clean PDF documents.', iconName: 'FileSpreadsheet', actionType: 'convert' },
  { id: 'pdf-to-ppt', name: 'PDF to PowerPoint', category: 'converter', description: 'Turn PDF slides and reports into editable PowerPoint presentations.', iconName: 'Presentation', actionType: 'convert' },
  { id: 'ppt-to-pdf', name: 'PowerPoint to PDF', category: 'converter', description: 'Convert PPTX presentations into high-quality PDF handouts.', iconName: 'FileBadge', actionType: 'convert' },
  { id: 'pdf-to-jpg', name: 'PDF to JPG', category: 'converter', description: 'Extract every PDF page into high-resolution JPG image files.', iconName: 'Image', popular: true, actionType: 'convert' },
  { id: 'pdf-to-png', name: 'PDF to PNG', category: 'converter', description: 'Convert PDF pages into lossless PNG images with transparency support.', iconName: 'FileImage', actionType: 'convert' },
  { id: 'jpg-to-pdf', name: 'JPG to PDF', category: 'converter', description: 'Combine multiple JPG or JPEG photos into a single professional PDF.', iconName: 'Images', popular: true, actionType: 'convert' },
  { id: 'png-to-pdf', name: 'PNG to PDF', category: 'converter', description: 'Convert PNG images into clean, crisp PDF documents.', iconName: 'FilePlus', actionType: 'convert' },
  { id: 'html-to-pdf', name: 'HTML to PDF', category: 'converter', description: 'Convert web pages and HTML content directly into formatted PDFs.', iconName: 'Code', actionType: 'convert' },
  { id: 'text-to-pdf', name: 'Text to PDF', category: 'converter', description: 'Convert plain text files (.txt) into styled PDF documents.', iconName: 'FileCode', actionType: 'convert' },

  // Category B: PDF Editor
  { id: 'edit-pdf', name: 'Edit PDF', category: 'editor', description: 'Add text, shapes, annotations, and highlights directly onto your PDF.', iconName: 'Edit3', popular: true, actionType: 'edit' },
  { id: 'add-watermark', name: 'Add Watermark', category: 'editor', description: 'Stamp confidential or custom text and image watermarks on your PDF.', iconName: 'Stamp', actionType: 'edit' },
  { id: 'add-page-numbers', name: 'Add Page Numbers', category: 'editor', description: 'Insert customizable page numbers in headers or footers.', iconName: 'Hash', actionType: 'edit' },
  { id: 'rotate-pdf', name: 'Rotate PDF', category: 'editor', description: 'Rotate portrait or landscape PDF pages 90, 180, or 270 degrees.', iconName: 'RotateCw', actionType: 'edit' },
  { id: 'crop-pdf', name: 'Crop PDF', category: 'editor', description: 'Trim page margins and remove unwanted whitespace from PDF pages.', iconName: 'Crop', actionType: 'edit' },
  { id: 'add-signature', name: 'Add Signature', category: 'editor', description: 'Sign PDFs digitally or draw your handwritten signature securely.', iconName: 'PenTool', actionType: 'edit' },

  // Category C: PDF Organizer
  { id: 'merge-pdf', name: 'Merge PDF', category: 'organizer', description: 'Combine multiple PDFs and documents into one unified file.', iconName: 'Layers', popular: true, actionType: 'merge' },
  { id: 'split-pdf', name: 'Split PDF', category: 'organizer', description: 'Separate a large PDF into individual pages or custom ranges.', iconName: 'Scissors', popular: true, actionType: 'split' },
  { id: 'extract-pages', name: 'Extract Pages', category: 'organizer', description: 'Extract specific pages or page ranges from your PDF document.', iconName: 'Copy', actionType: 'organizer' as any },
  { id: 'delete-pages', name: 'Delete Pages', category: 'organizer', description: 'Remove unnecessary pages from your PDF instantly.', iconName: 'Trash2', actionType: 'organizer' as any },
  { id: 'rearrange-pages', name: 'Rearrange Pages', category: 'organizer', description: 'Drag and drop PDF pages to reorder them effortlessly.', iconName: 'Move', actionType: 'organizer' as any },

  // Category D: PDF Compressor
  { id: 'compress-pdf', name: 'Compress PDF', category: 'compressor', description: 'Reduce PDF file size significantly while maintaining high visual quality.', iconName: 'Minimize2', popular: true, actionType: 'compress' },
  { id: 'low-compression', name: 'Low Compression', category: 'compressor', description: 'Maximum visual quality with mild file size reduction.', iconName: 'ZoomIn', actionType: 'compress' },
  { id: 'high-compression', name: 'High Compression', category: 'compressor', description: 'Maximum file size reduction for easy emailing and web sharing.', iconName: 'Zap', actionType: 'compress' },

  // Category E: PDF Security
  { id: 'protect-pdf', name: 'Protect PDF', category: 'security', description: 'Encrypt your PDF with a strong password to prevent unauthorized access.', iconName: 'Lock', popular: true, actionType: 'security' },
  { id: 'unlock-pdf', name: 'Unlock PDF', category: 'security', description: 'Remove password security and permissions from authorized PDFs.', iconName: 'Unlock', actionType: 'security' },
  { id: 'redact-pdf', name: 'Redact PDF', category: 'security', description: 'Permanently black out sensitive text, PII, and confidential info.', iconName: 'ShieldAlert', actionType: 'security' },

  // Category F: PDF Utilities
  { id: 'pdf-metadata', name: 'PDF Metadata Viewer', category: 'utilities', description: 'Inspect author, creation date, producer, and document properties.', iconName: 'Info', actionType: 'utility' },
  { id: 'pdf-page-counter', name: 'PDF Page Counter', category: 'utilities', description: 'Quickly count exact pages, words, and character statistics.', iconName: 'Calculator', actionType: 'utility' },
  { id: 'repair-pdf', name: 'Repair PDF', category: 'utilities', description: 'Fix corrupted or damaged PDF files and restore readability.', iconName: 'Wrench', actionType: 'utility' },
  { id: 'flatten-pdf', name: 'Flatten PDF', category: 'utilities', description: 'Flatten interactive form fields and annotations into static content.', iconName: 'Layers', actionType: 'utility' },

  // Category G: OCR Tools
  { id: 'ocr-pdf', name: 'OCR Searchable PDF', category: 'ocr', description: 'Recognize text in scanned documents and make them fully searchable.', iconName: 'ScanText', popular: true, actionType: 'ocr' },
  { id: 'image-to-text', name: 'Image to Text (OCR)', category: 'ocr', description: 'Extract clean, copyable text from PNG, JPG, and scanned images.', iconName: 'FileSearch', actionType: 'ocr' }
];

export const BLOG_POSTS = [
  {
    id: 'how-to-convert-pdf-to-word-online-for-free-in-2027',
    title: 'How to Convert PDF to Word Online for Free in 2027',
    seoTitle: 'How to Convert PDF to Word Online for Free in 2027 | PDF Bloom',
    metaDescription: 'Learn how to convert PDF to Word online for free in 2027. Fast, secure, and accurate document conversion with layout preservation.',
    excerpt: 'Discover the ultimate guide on how to convert PDF to Word online for free in 2027 with layout preservation, fast speeds, and secure file handling.',
    category: 'Conversion Guides',
    readTime: '5 min read',
    date: 'November 28, 2026',
    author: 'PDF Bloom Editorial Team',
    content: 
      '# How to Convert PDF to Word Online for Free in 2027\n\n' +
      'Portable Document Format (PDF) files are the golden standard for sharing finalized documents because they lock down formatting across different devices and operating systems. However, when you need to edit text, update paragraphs, or extract data tables, working directly inside a PDF can feel restrictive.\n\n' +
      'If you are looking for how to **convert PDF to Word online for free** in 2027, you are in the right place. In this comprehensive guide, we will walk you through the step-by-step process of transforming rigid PDF documents into fully editable Microsoft Word (.docx) files without installing bulky desktop software.\n\n' +
      '---\n\n' +
      '## Why Convert PDF to Word?\n\n' +
      'Before jumping into the tutorial, let\'s explore why millions of students, office professionals, and researchers need a reliable **PDF to Word converter**:\n' +
      '- **Effortless Editing**: Rewrite paragraphs, correct typos, and format headings instantly in Microsoft Word or Google Docs.\n' +
      '- **Table & Data Extraction**: Pull complex tables and financial spreadsheets out of locked reports into editable text blocks.\n' +
      '- **Time Saving**: Avoid retyping entire documents from scratch by automating the transcription process.\n\n' +
      '---\n\n' +
      '## Step-by-Step Guide: How to Convert PDF to Word Online\n\n' +
      'Using **PDF Bloom**, converting your documents takes less than 10 seconds. Follow these simple steps:\n\n' +
      '### Step 1: Open the PDF to Word Tool\n' +
      'Navigate to the PDF Bloom PDF to Word Tool from your browser. No registration or software installation is required.\n\n' +
      '### Step 2: Upload Your PDF Document\n' +
      'Drag and drop your PDF file into the secure upload zone, or click **Browse Files** to select documents from your computer or mobile phone. Our drag-and-drop uploader supports instant previewing.\n\n' +
      '### Step 3: Run the Conversion\n' +
      'Click the **Convert / Process Now** button. Our secure engine parses the document typography, structure, and text layout.\n\n' +
      '### Step 4: Download Your Editable Word File\n' +
      'Once processing is complete, click **Download Processed File** to save your new .docx document to your device.\n\n' +
      '---\n\n' +
      '## Key Benefits of Using PDF Bloom\n\n' +
      'When choosing an online document platform, security and fidelity matter. Here is why PDF Bloom is rated 4.9/5 by professionals:\n' +
      '1. **Zero-Retention Privacy**: All uploaded files are processed in isolated containers and automatically purged within 24 hours.\n' +
      '2. **High Layout Fidelity**: Preserves fonts, paragraphs, lists, and spacing as closely as possible to the original document.\n' +
      '3. **Multi-Device Compatibility**: Works seamlessly on Windows, macOS, Android, and iOS devices directly through your web browser.'
  },
  {
    id: 'how-to-compress-pdf-without-losing-quality',
    title: 'How to Compress PDF Without Losing Quality',
    seoTitle: 'How to Compress PDF Without Losing Quality | PDF Bloom',
    metaDescription: 'Discover expert methods to compress PDF files online without losing visual clarity. Reduce file sizes for email and fast web sharing.',
    excerpt: 'Learn how to reduce PDF file sizes significantly while maintaining crisp typography and high-resolution images.',
    category: 'Optimization',
    readTime: '4 min read',
    date: 'November 28, 2026',
    author: 'PDF Bloom Editorial Team',
    content:
      '# How to Compress PDF Without Losing Quality\n\n' +
      'Large PDF files can be frustrating when trying to send email attachments or upload documents to web portals with strict file size limits. Fortunately, you can easily compress PDF files online without sacrificing readability.\n\n' +
      '## Why PDFs Become So Large\n' +
      'PDF documents often grow large due to uncompressed high-resolution raster images, embedded font sets, and redundant object streams.\n\n' +
      '## Step-by-Step Compression Guide\n' +
      '1. Open the PDF Bloom Compress PDF tool.\n' +
      '2. Drag and drop your oversized PDF file.\n' +
      '3. Select your desired compression level (Medium or High).\n' +
      '4. Click Process and download your optimized, smaller PDF instantly.'
  },
  {
    id: 'how-to-merge-multiple-pdf-files-online',
    title: 'How to Merge Multiple PDF Files Online',
    seoTitle: 'How to Merge Multiple PDF Files Online for Free | PDF Bloom',
    metaDescription: 'Combine multiple PDF documents into a single unified file in seconds with PDF Bloom online merge tool.',
    excerpt: 'Learn how to combine separate reports, invoices, and study notes into one organized PDF file.',
    category: 'Organization',
    readTime: '4 min read',
    date: 'November 28, 2026',
    author: 'PDF Bloom Editorial Team',
    content:
      '# How to Merge Multiple PDF Files Online\n\n' +
      'Managing dozens of separate PDF documents is tedious. Merging them into a single coherent file makes archiving and sharing effortless.\n\n' +
      '## Steps to Merge PDFs\n' +
      '1. Navigate to the Merge PDF workspace.\n' +
      '2. Upload your first and second PDF documents.\n' +
      '3. Click Merge and download your unified document.'
  },
  {
    id: 'how-to-split-pdf-pages-online',
    title: 'How to Split PDF Pages Online',
    seoTitle: 'How to Split PDF Pages Online | PDF Bloom',
    metaDescription: 'Extract specific pages or separate large PDF documents into individual files quickly and securely.',
    excerpt: 'Discover how to extract chapters, single pages, or custom page ranges from any PDF document.',
    category: 'Organization',
    readTime: '4 min read',
    date: 'November 28, 2026',
    author: 'PDF Bloom Editorial Team',
    content:
      '# How to Split PDF Pages Online\n\n' +
      'Need to extract just one chapter from a 300-page textbook? Our Split PDF tool lets you separate and download individual pages instantly.'
  },
  {
    id: 'how-to-convert-jpg-images-to-pdf',
    title: 'How to Convert JPG Images to PDF',
    seoTitle: 'How to Convert JPG Images to PDF Online | PDF Bloom',
    metaDescription: 'Combine multiple JPG and PNG photos into a single professional PDF document in seconds.',
    excerpt: 'Turn scanned receipts, photos, and graphic designs into clean, shareable PDF documents.',
    category: 'Conversion Guides',
    readTime: '3 min read',
    date: 'November 28, 2026',
    author: 'PDF Bloom Editorial Team',
    content:
      '# How to Convert JPG Images to PDF\n\n' +
      'Transform photo collections and scanned image receipts into professional multi-page PDF documents effortlessly.'
  },
  {
    id: 'how-to-edit-pdf-files-online-for-free',
    title: 'How to Edit PDF Files Online for Free',
    seoTitle: 'How to Edit PDF Files Online for Free | PDF Bloom',
    metaDescription: 'Add text, annotations, highlights, and electronic signatures directly onto your PDF documents.',
    excerpt: 'Learn how to annotate, fill forms, and sign PDFs directly in your web browser.',
    category: 'Editing',
    readTime: '4 min read',
    date: 'November 28, 2026',
    author: 'PDF Bloom Editorial Team',
    content:
      '# How to Edit PDF Files Online for Free\n\n' +
      'Editing PDF documents no longer requires expensive desktop software. Add annotations, sign forms, and highlight text securely online.'
  },
  {
    id: 'best-free-pdf-tools-for-students-in-2027',
    title: 'Best Free PDF Tools for Students in 2027',
    seoTitle: 'Best Free PDF Tools for Students in 2027 | PDF Bloom',
    metaDescription: 'Essential online PDF tools for students to summarize research papers, convert notes, and manage assignments.',
    excerpt: 'Explore the top productivity tools every student needs to ace their research papers and coursework.',
    category: 'Productivity',
    readTime: '5 min read',
    date: 'November 28, 2026',
    author: 'PDF Bloom Editorial Team',
    content:
      '# Best Free PDF Tools for Students in 2027\n\n' +
      'Students handle hundreds of academic papers, syllabi, and textbooks. Discover how AI document summaries and fast converters make studying smarter.'
  },
  {
    id: 'how-to-protect-pdf-files-with-a-password',
    title: 'How to Protect PDF Files with a Password',
    seoTitle: 'How to Protect PDF Files with a Password | PDF Bloom',
    metaDescription: 'Encrypt sensitive PDF documents with robust passwords to prevent unauthorized access and viewing.',
    excerpt: 'Secure your confidential financial records, resumes, and contracts with military-grade encryption.',
    category: 'Security',
    readTime: '4 min read',
    date: 'November 28, 2026',
    author: 'PDF Bloom Editorial Team',
    content:
      '# How to Protect PDF Files with a Password\n\n' +
      'Security is paramount when sharing sensitive documents. Learn how to encrypt your PDF files with password protection in seconds.'
  },
  {
    id: 'how-to-extract-images-from-pdf-files',
    title: 'How to Extract Images from PDF Files',
    seoTitle: 'How to Extract Images from PDF Files Online | PDF Bloom',
    metaDescription: 'Extract high-resolution embedded photos, charts, and diagrams from any PDF document.',
    excerpt: 'Pull out graphics and illustrations embedded within PDF reports easily.',
    category: 'Utilities',
    readTime: '3 min read',
    date: 'November 28, 2026',
    author: 'PDF Bloom Editorial Team',
    content:
      '# How to Extract Images from PDF Files\n\n' +
      'Need to pull a graphic or photo out of a PDF report? Use our PDF to JPG converter to extract every page into high-res images.'
  },
  {
    id: 'how-to-reduce-pdf-file-size-for-email',
    title: 'How to Reduce PDF File Size for Email',
    seoTitle: 'How to Reduce PDF File Size for Email Attachments | PDF Bloom',
    metaDescription: 'Quickly shrink large PDF documents so they easily meet email attachment size limits.',
    excerpt: 'Never get email bounce backs due to oversized file attachments again.',
    category: 'Optimization',
    readTime: '3 min read',
    date: 'November 28, 2026',
    author: 'PDF Bloom Editorial Team',
    content:
      '# How to Reduce PDF File Size for Email\n\n' +
      'Learn how to optimize PDF files to fit within Gmail, Outlook, and Yahoo mail attachment quotas.'
  },
  {
    id: 'pdf-converter-online-complete-beginners-guide',
    title: 'PDF Converter Online: Complete Beginner\'s Guide',
    seoTitle: 'PDF Converter Online: Complete Beginner\'s Guide | PDF Bloom',
    metaDescription: 'Everything you need to know about converting documents between PDF, Word, Excel, PowerPoint, and Image formats.',
    excerpt: 'A comprehensive beginner guide to understanding document formats and online conversion workflows.',
    category: 'Conversion Guides',
    readTime: '6 min read',
    date: 'November 28, 2026',
    author: 'PDF Bloom Editorial Team',
    content:
      '# PDF Converter Online: Complete Beginner\'s Guide\n\n' +
      'Master the fundamentals of file formats and online converters for office productivity.'
  },
  {
    id: 'best-ways-to-organize-pdf-documents',
    title: 'Best Ways to Organize PDF Documents',
    seoTitle: 'Best Ways to Organize PDF Documents | PDF Bloom',
    metaDescription: 'Tips and strategies to rearrange pages, delete unwanted sheets, and structure your digital files.',
    excerpt: 'Keep your digital library clean and structured with professional PDF organization tools.',
    category: 'Organization',
    readTime: '4 min read',
    date: 'November 28, 2026',
    author: 'PDF Bloom Editorial Team',
    content:
      '# Best Ways to Organize PDF Documents\n\n' +
      'Discover how to reorder, rotate, and prune unnecessary pages to keep your documents polished.'
  },
  {
    id: 'how-to-convert-documents-into-pdf',
    title: 'How to Convert Documents into PDF',
    seoTitle: 'How to Convert Word, Excel & Images into PDF | PDF Bloom',
    metaDescription: 'Transform Word docs, spreadsheets, presentations, and photos into universal PDF files.',
    excerpt: 'Learn how to convert any office file format into a secure, universal PDF.',
    category: 'Conversion Guides',
    readTime: '4 min read',
    date: 'November 28, 2026',
    author: 'PDF Bloom Editorial Team',
    content:
      '# How to Convert Documents into PDF\n\n' +
      'Turn your DOCX, XLSX, PPTX, and JPG files into professional, unalterable PDFs.'
  },
  {
    id: 'how-to-manage-pdf-files-for-office-work',
    title: 'How to Manage PDF Files for Office Work',
    seoTitle: 'How to Manage PDF Files for Office Work | PDF Bloom',
    metaDescription: 'Streamline business workflows, invoicing, and contract signing with all-in-one PDF toolkits.',
    excerpt: 'Boost workplace productivity with standardized PDF management practices.',
    category: 'Productivity',
    readTime: '5 min read',
    date: 'November 28, 2026',
    author: 'PDF Bloom Editorial Team',
    content:
      '# How to Manage PDF Files for Office Work\n\n' +
      'Optimize your corporate document pipelines with secure, fast online PDF tools.'
  },
  {
    id: 'how-to-use-online-pdf-tools-safely',
    title: 'How to Use Online PDF Tools Safely',
    seoTitle: 'How to Use Online PDF Tools Safely & Securely | PDF Bloom',
    metaDescription: 'Understand data privacy, HTTPS encryption, and automatic file deletion when using web-based PDF utilities.',
    excerpt: 'A guide to evaluating web security and document privacy when converting files online.',
    category: 'Security',
    readTime: '4 min read',
    date: 'November 28, 2026',
    author: 'PDF Bloom Editorial Team',
    content:
      '# How to Use Online PDF Tools Safely\n\n' +
      'Learn what to look for in cloud document platforms to ensure your private data remains protected.'
  }
];
