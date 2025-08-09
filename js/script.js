document.addEventListener('DOMContentLoaded', function() {
    // Get form elements
    const form = document.getElementById('coverForm');
    const inputs = form.querySelectorAll('input, select');
    const templateOptions = document.querySelectorAll('.template-option');
    const previewContainer = document.getElementById('coverPagePreview');
    const generatePdfBtn = document.getElementById('generatePdf');
    const generateDocxBtn = document.getElementById('generateDocx');
    const generatePngBtn = document.getElementById('generatePng');
    
    let selectedTemplate = 1;
    
    // Add event listeners to template options
    templateOptions.forEach(option => {
        option.addEventListener('click', function() {
            templateOptions.forEach(opt => opt.classList.remove('selected'));
            this.classList.add('selected');
            selectedTemplate = parseInt(this.dataset.template);
            updatePreview();
        });
    });
    
    // Select first template by default
    templateOptions[0].classList.add('selected');
    
    // Add event listeners to form inputs
    inputs.forEach(input => {
        input.addEventListener('input', updatePreview);
    });
    
    // Initialize preview
    updatePreview();
    
    // Generate PDF
    generatePdfBtn.addEventListener('click', function() {
        const opt = {
            margin: 10,
            filename: 'cover_page.pdf',
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2 },
            jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };
        
        html2pdf().from(previewContainer).set(opt).save();
    });
    
    // Generate PNG
    generatePngBtn.addEventListener('click', function() {
        domtoimage.toBlob(previewContainer)
            .then(function(blob) {
                saveAs(blob, 'cover_page.png');
            });
    });
    
    // Generate DOCX
    generateDocxBtn.addEventListener('click', function() {
        const { docx } = window;
        
        // Create a new document
        const doc = new docx.Document();
        
        // Get HTML content and convert to DOCX
        const htmlContent = previewContainer.innerHTML;
        
        // This is a simplified conversion - for production you might want a more robust solution
        const paragraphs = [
            new docx.Paragraph({
                children: [
                    new docx.TextRun({
                        text: "Southeast University Cover Page",
                        bold: true,
                        size: 28
                    })
                ],
                alignment: docx.AlignmentType.CENTER
            }),
            new docx.Paragraph({
                text: "This is a placeholder. For full DOCX support, consider using a more advanced library.",
                alignment: docx.AlignmentType.CENTER
            })
        ];
        
        doc.addSection({
            children: paragraphs
        });
        
        // Generate the DOCX file
        docx.Packer.toBlob(doc).then(blob => {
            saveAs(blob, "cover_page.docx");
        });
    });
    
    // Update preview function
    function updatePreview() {
        const formData = {
            documentType: document.getElementById('documentType').value || 'Assignment',
            facultyInitial: document.getElementById('facultyInitial').value || 'ABC',
            facultyName: document.getElementById('facultyName').value || 'Professor Name',
            courseCode: document.getElementById('courseCode').value || 'CSE 101',
            courseTitle: document.getElementById('courseTitle').value || 'Introduction to Computer Science',
            program: document.getElementById('program').value || 'BSc in Computer Science',
            semester: document.getElementById('semester').value || 'Spring 2023',
            date: document.getElementById('date').value || new Date().toISOString().split('T')[0],
            studentName: document.getElementById('studentName').value || 'Student Name',
            studentId: document.getElementById('studentId').value || '2023-000-000',
            reportTitle: document.getElementById('reportTitle').value || 'Assignment/Lab Report Title'
        };
        
        // Format date
        const formattedDate = formatDate(formData.date);
        
        // Generate HTML based on selected template
        let html = '';
        
        // Common header with logo position based on template
        let logoPositionClass = '';
        if (selectedTemplate === 1) logoPositionClass = 'logo-left';
        else if (selectedTemplate === 2) logoPositionClass = 'logo-center';
        else if (selectedTemplate === 3) logoPositionClass = 'logo-right';
        
        html += `
            <div class="university-header ${logoPositionClass}">
                <div class="university-logo">SEU</div>
                <div class="university-info">
                    <h1 class="university-name">SOUTHEAST UNIVERSITY</h1>
                    <p class="university-motto">H. MY LORD, INCREASE ME IN KNOWLEDGE</p>
                </div>
            </div>
            <div class="document-title">${formData.documentType}</div>
        `;
        
        // Document information
        html += `
            <div class="document-info">
                <div class="info-row">
                    <div class="info-label">Course Code:</div>
                    <div class="info-value">${formData.courseCode}</div>
                </div>
                <div class="info-row">
                    <div class="info-label">Course Title:</div>
                    <div class="info-value">${formData.courseTitle}</div>
                </div>
                <div class="info-row">
                    <div class="info-label">Program:</div>
                    <div class="info-value">${formData.program}</div>
                </div>
                <div class="info-row">
                    <div class="info-label">Semester:</div>
                    <div class="info-value">${formData.semester}</div>
                </div>
                <div class="info-row">
                    <div class="info-label">Faculty Initial:</div>
                    <div class="info-value">${formData.facultyInitial}</div>
                </div>
                <div class="info-row">
                    <div class="info-label">Faculty Name:</div>
                    <div class="info-value">${formData.facultyName}</div>
                </div>
            </div>
            
            <div class="document-title">${formData.reportTitle}</div>
            
            <div class="student-info">
                <div class="info-row">
                    <div class="info-label">Submitted By:</div>
                    <div class="info-value">${formData.studentName}</div>
                </div>
                <div class="info-row">
                    <div class="info-label">Student ID:</div>
                    <div class="info-value">${formData.studentId}</div>
                </div>
                <div class="info-row">
                    <div class="info-label">Date of Submission:</div>
                    <div class="info-value">${formattedDate}</div>
                </div>
            </div>
            
            <div class="signature-line">
                <div class="signature-box">Student's Signature</div>
                <div class="signature-box">Faculty's Signature</div>
            </div>
        `;
        
        previewContainer.innerHTML = html;
    }
    
    // Helper function to format date
    function formatDate(dateString) {
        if (!dateString) return '';
        
        const date = new Date(dateString);
        if (isNaN(date.getTime())) return dateString;
        
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return date.toLocaleDateString('en-US', options);
    }
});