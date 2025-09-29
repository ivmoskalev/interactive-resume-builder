# Quickstart

This quickstart guide describes the manual testing scenarios for the Interactive Resume Builder.

## Acceptance Scenarios

1.  **In-place Editing**
    - **Given** you have opened the `index.html` file in a browser.
    - **When** you click on the name "Alexey Illarionov".
    - **Then** you should be able to type a new name and see it updated on the page.

2.  **Color Customization**
    - **Given** the resume is displayed.
    - **When** you open the "Colors" tab in the customization tools and select a new color for the "Sidebar Background".
    - **Then** the sidebar's background color should change to your selected color instantly.

3.  **Photo Upload and Removal**
    - **Given** the resume is displayed.
    - **When** you go to the "Photo" tab, click "Upload Photo", and select an image file.
    - **Then** the image should appear in the photo section of the resume.
    - **When** you then click "Remove Photo".
    - **Then** the image should be replaced by the original placeholder.

4.  **Printing**
    - **Given** you have customized your resume.
    - **When** you click the "Print Resume" button.
    - **Then** the browser's print dialog should appear, showing a preview of the resume formatted for an A4 page.

5.  **Resetting**
    - **Given** you have made several customizations to the resume.
    - **When** you click the "Reset to Default" button.
    - **Then** the resume should return to its original appearance.
