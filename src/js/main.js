document.addEventListener('DOMContentLoaded', function() {
    const editableElements = document.querySelectorAll('.editable');
    editableElements.forEach(element => {
        element.setAttribute('contenteditable', 'true');

        if (!element.getAttribute('data-original')) {
            element.setAttribute('data-original', element.innerHTML);
        }
        
        if (element.innerHTML.trim() === '' && !element.classList.contains('section-label')) {
            element.innerHTML = '<span style="color: #999; font-style: italic;">Click to edit</span>';
        }
        
        element.addEventListener('focus', function() {
            if (this.innerHTML.includes('Click to edit')) {
                this.innerHTML = '';
            }
            this.style.backgroundColor = 'rgba(10, 102, 194, 0.12)';
        });
        
        element.addEventListener('blur', function() {
            this.style.backgroundColor = '';
            if (this.innerHTML.trim() === '' && !this.classList.contains('section-label')) {
                this.innerHTML = '<span style="color: #999; font-style: italic;">Click to edit</span>';
            }
        });
    });

    // Tab switching functionality
    window.switchTab = function(tabName) {
        document.querySelectorAll('.tab-content').forEach(tab => {
            tab.classList.remove('active');
        });
        
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        document.getElementById(tabName + '-tab').classList.add('active');
        
        event.target.classList.add('active');
    }

    // Customization panel functionality
    function setupColorControl(colorId, textId, applyFunction) {
        const colorInput = document.getElementById(colorId);
        const textInput = document.getElementById(textId);
        
        colorInput.addEventListener('input', function() {
            textInput.value = this.value;
            applyFunction(this.value);
        });
        
        textInput.addEventListener('input', function() {
            const hexColor = ensureHexFormat(this.value);
            colorInput.value = hexColor;
            applyFunction(hexColor);
        });
    }

    function setupSizeControl(rangeId, textId, unit, applyFunction) {
        const rangeInput = document.getElementById(rangeId);
        const textInput = document.getElementById(textId);
        
        rangeInput.addEventListener('input', function() {
            textInput.value = this.value + unit;
            applyFunction(this.value);
        });
        
        textInput.addEventListener('input', function() {
            const value = this.value.replace(unit, '');
            rangeInput.value = value;
            applyFunction(value);
        });
    }

    function ensureHexFormat(color) {
        if (color.startsWith('#')) {
            const hex = color.replace(/[^0-9a-f]/gi, '');
            return '#' + hex.substring(0, 6);
        }
        
        if (color.startsWith('rgb')) {
            const rgb = color.match(/\d+/g);
            if (rgb && rgb.length >= 3) {
                return "#" + ((1 << 24) + (parseInt(rgb[0]) << 16) + (parseInt(rgb[1]) << 8) + parseInt(rgb[2])).toString(16).slice(1);
            }
        }
        
        return '#000000';
    }

    function setupColorSync() {
        setupColorControl('sidebarColor', 'sidebarColorText', (color) => {
            document.getElementById('sidebar').style.backgroundColor = color;
        });
        
        setupColorControl('mainColor', 'mainColorText', (color) => {
            document.getElementById('mainContent').style.backgroundColor = color;
        });
        
        setupColorControl('borderColor', 'borderColorText', (color) => {
            document.querySelector('.sidebar').style.borderRightColor = color;
        });
    }

    function setupSidebarTextControls() {
        setupColorControl('sidebarLabelColor', 'sidebarLabelColorText', (color) => {
            document.querySelectorAll('.sidebar .section-label').forEach(el => {
                el.style.color = color;
            });
        });
        
        setupColorControl('sidebarTextColor', 'sidebarTextColorText', (color) => {
            document.querySelectorAll('.sidebar .contact-info, .sidebar .editable:not(.section-label)').forEach(el => {
                el.style.color = color;
            });
        });
        
        setupSizeControl('sidebarLabelSizeRange', 'sidebarLabelSizeText', 'px', (size) => {
            document.querySelectorAll('.sidebar .section-label').forEach(el => {
                el.style.fontSize = size + 'px';
            });
        });
        
        setupSizeControl('sidebarTextSizeRange', 'sidebarTextSizeText', 'px', (size) => {
            document.querySelectorAll('.sidebar .contact-info, .sidebar .editable:not(.section-label)').forEach(el => {
                el.style.fontSize = size + 'px';
            });
        });
        
        document.getElementById('sidebarLabelWeight').addEventListener('change', function() {
            document.querySelectorAll('.sidebar .section-label').forEach(el => {
                el.style.fontWeight = this.value;
            });
        });
        
        document.getElementById('sidebarTextWeight').addEventListener('change', function() {
            document.querySelectorAll('.sidebar .contact-info, .sidebar .editable:not(.section-label)').forEach(el => {
                el.style.fontWeight = this.value;
            });
        });
    }

    function setupMainTextControls() {
        setupColorControl('mainTitleColor', 'mainTitleColorText', (color) => {
            document.querySelectorAll('.main-content .section-title').forEach(el => {
                el.style.color = color;
            });
        });
        
        setupColorControl('mainCompanyColor', 'mainCompanyColorText', (color) => {
            document.querySelectorAll('.main-content .company-title').forEach(el => {
                el.style.color = color;
            });
        });
        
        setupColorControl('mainJobColor', 'mainJobColorText', (color) => {
            document.querySelectorAll('.main-content .job-title').forEach(el => {
                el.style.color = color;
            });
        });
        
        setupColorControl('mainSecondaryColor', 'mainSecondaryColorText', (color) => {
            document.querySelectorAll('.main-content .duration, .main-content .location').forEach(el => {
                el.style.color = color;
            });
        });
        
        setupSizeControl('mainTitleSizeRange', 'mainTitleSizeText', 'px', (size) => {
            document.querySelectorAll('.main-content .section-title').forEach(el => {
                el.style.fontSize = size + 'px';
            });
        });
        
        setupSizeControl('mainCompanySizeRange', 'mainCompanySizeText', 'px', (size) => {
            document.querySelectorAll('.main-content .company-title').forEach(el => {
                el.style.fontSize = size + 'px';
            });
        });
        
        setupSizeControl('mainJobSizeRange', 'mainJobSizeText', 'px', (size) => {
            document.querySelectorAll('.main-content .job-title').forEach(el => {
                el.style.fontSize = size + 'px';
            });
        });
        
        setupSizeControl('mainBodySizeRange', 'mainBodySizeText', 'px', (size) => {
            document.querySelectorAll('.main-content .job-description').forEach(el => {
                el.style.fontSize = size + 'px';
            });
        });
        
        document.getElementById('mainTitleWeight').addEventListener('change', function() {
            document.querySelectorAll('.main-content .section-title').forEach(el => {
                el.style.fontWeight = this.value;
            });
        });
        
        document.getElementById('mainCompanyWeight').addEventListener('change', function() {
            document.querySelectorAll('.main-content .company-title').forEach(el => {
                el.style.fontWeight = this.value;
            });
        });
        
        document.getElementById('mainJobWeight').addEventListener('change', function() {
            document.querySelectorAll('.main-content .job-title').forEach(el => {
                el.style.fontWeight = this.value;
            });
        });
    }

    function setupGlobalFontControls() {
        document.getElementById('mainFont').addEventListener('change', function() {
            document.getElementById('resume-content').style.fontFamily = this.value;
        });
        
        setupSizeControl('nameSizeRange', 'nameSizeText', 'px', (size) => {
            document.querySelector('h1').style.fontSize = size + 'px';
        });
        
        setupSizeControl('titleSizeRange', 'titleSizeText', 'px', (size) => {
            document.querySelector('h2').style.fontSize = size + 'px';
        });
    }

    function setupPhotoControls() {
        const photoUpload = document.getElementById('photoUpload');
        const photoPreview = document.getElementById('photoPreview');
        const photoPlaceholder = document.getElementById('photoPlaceholder');
        const removePhotoBtn = document.getElementById('removePhotoBtn');
        
        photoUpload.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    photoPreview.src = e.target.result;
                    photoPreview.style.display = 'block';
                    photoPlaceholder.style.display = 'none';
                    removePhotoBtn.style.display = 'inline-block';
                };
                reader.readAsDataURL(file);
            }
        });
        
        setupSizeControl('photoSizeRange', 'photoSizeText', 'px', (size) => {
            const container = document.getElementById('photoContainer');
            container.style.width = size + 'px';
            container.style.height = size + 'px';
        });
        
        setupColorControl('photoBorderColor', 'photoBorderColorText', (color) => {
            document.getElementById('photoContainer').style.borderColor = color;
        });
        
        setupSizeControl('photoBorderWidthRange', 'photoBorderWidthText', 'px', (width) => {
            document.getElementById('photoContainer').style.borderWidth = width + 'px';
        });
        
        setupSizeControl('photoBorderRadiusRange', 'photoBorderRadiusText', 'px', (radius) => {
            document.getElementById('photoContainer').style.borderRadius = radius + 'px';
        });
        
        removePhotoBtn.style.display = 'none';
    }

    window.removePhoto = function() {
        const photoPreview = document.getElementById('photoPreview');
        const photoPlaceholder = document.getElementById('photoPlaceholder');
        const removePhotoBtn = document.getElementById('removePhotoBtn');
        const photoUpload = document.getElementById('photoUpload');
        
        photoPreview.src = '';
        photoPreview.style.display = 'none';
        photoPlaceholder.style.display = 'block';
        removePhotoBtn.style.display = 'none';
        photoUpload.value = '';
    }

    window.applyPhotoStyle = function(style) {
        const container = document.getElementById('photoContainer');
        
        switch(style) {
            case 'round':
                container.style.borderRadius = '50%';
                container.style.borderWidth = '4px';
                container.style.borderColor = '#0a66c2';
                break;
            case 'square':
                container.style.borderRadius = '0px';
                container.style.borderWidth = '2px';
                container.style.borderColor = '#333';
                break;
            case 'modern':
                container.style.borderRadius = '12px';
                container.style.borderWidth = '3px';
                container.style.borderColor = '#e1e9ee';
                break;
            case 'classic':
                container.style.borderRadius = '4px';
                container.style.borderWidth = '1px';
                container.style.borderColor = '#8b7355';
                break;
        }
        
        updatePhotoControls();
    }

    function updatePhotoControls() {
        const container = document.getElementById('photoContainer');
        const computedStyle = window.getComputedStyle(container);
        
        const borderColor = computedStyle.borderColor;
        document.getElementById('photoBorderColor').value = rgbToHex(borderColor);
        document.getElementById('photoBorderColorText').value = rgbToHex(borderColor);
        
        const borderWidth = parseInt(computedStyle.borderWidth);
        document.getElementById('photoBorderWidthRange').value = borderWidth;
        document.getElementById('photoBorderWidthText').value = borderWidth + 'px';
        
        const borderRadius = parseInt(computedStyle.borderRadius);
        document.getElementById('photoBorderRadiusRange').value = borderRadius;
        document.getElementById('photoBorderRadiusText').value = borderRadius + 'px';
    }

    function rgbToHex(rgb) {
        const result = rgb.match(/\d+/g);
        if (result) {
            return "#" + ((1 << 24) + (parseInt(result[0]) << 16) + (parseInt(result[1]) << 8) + parseInt(result[2])).toString(16).slice(1);
        }
        return '#000000';
    }

    window.togglePhotoSection = function() {
        const photoSection = document.getElementById('photoSection');
        const toggleBtn = document.getElementById('togglePhotoSectionBtn');
        const statusText = document.getElementById('sectionStatusText');
        
        if (photoSection.classList.contains('hidden')) {
            photoSection.classList.remove('hidden');
            toggleBtn.textContent = 'Hide Photo Section';
            statusText.textContent = 'Photo section is currently visible';
        } else {
            photoSection.classList.add('hidden');
            toggleBtn.textContent = 'Show Photo Section';
            statusText.textContent = 'Photo section is currently hidden';
        }
    }

    // Apply customizations
    window.applyAllCustomizations = function() {
        document.querySelectorAll('input, select').forEach(input => {
            const event = new Event('input', { bubbles: true });
            input.dispatchEvent(event);
        });
        alert('All customizations applied successfully!');
    }

    // Reset customizations
    window.resetAllCustomizations = function() {
        if (confirm('Are you sure you want to reset all customizations to default?')) {
            location.reload();
        }
    }

    // Print function
    window.printResume = function() {
        const printStyle = document.createElement('style');
        const sidebarColor = document.getElementById('sidebar').style.backgroundColor || '#f3f6f8';
        const mainColor = document.getElementById('mainContent').style.backgroundColor || '#ffffff';
        
        printStyle.innerHTML = `
            @media print {
                @page { size: A4 portrait; margin: 0; }
                body { margin: 0 !important; padding: 0 !important; width: 210mm !important; height: 297mm !important; -webkit-print-color-adjust: exact !important; color-adjust: exact !important; }
                body * { visibility: hidden; }
                #resume-content, #resume-content * { visibility: visible; }
                #resume-content { position: absolute !important; left: 0 !important; top: 0 !important; width: 210mm !important; min-height: 297mm !important; margin: 0 !important; padding: 0 !important; box-shadow: none !important; }
                .sidebar { background-color: ${sidebarColor} !important; }
                .main-content { background-color: ${mainColor} !important; }
                .button-container, .customization-tools { display: none !important; }
                .photo-section.hidden { display: none !important; }
            }
        `;
        document.head.appendChild(printStyle);
        window.print();
        setTimeout(() => document.head.removeChild(printStyle), 500);
    }

    // Setup controls
    setupColorSync();
    setupGlobalFontControls();
    setupSidebarTextControls();
    setupMainTextControls();
    setupPhotoControls();
});
