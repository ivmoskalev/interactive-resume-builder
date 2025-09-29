# Data Model

This is a client-side application with no persistent data model. The key entities are conceptual and managed in the DOM and JavaScript memory.

- **Resume**: Represents the entire document, containing all sections and styling information.
- **Section**: A distinct part of the resume (e.g., Experience, Education, Skills).
- **Editable Field**: A specific piece of text content that the user can modify (e.g., Name, Job Title).
- **Customization Setting**: A user-defined style choice (e.g., color, font family, font size).
