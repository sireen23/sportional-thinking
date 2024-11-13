function showContent(contentType) {
    // Fetch the selected language from localStorage (default to English)
    const savedLanguage = localStorage.getItem('language') || 'en';

    // Fetch translations based on the selected language
    fetch(`translations/${savedLanguage}.json`)
        .then(response => response.json())
        .then(translations => {
            // Reset all squares' background color
            document.querySelectorAll('.square').forEach(square => {
                square.classList.remove('selected');
            });

            // Add 'selected' class to clicked square
            event.currentTarget.classList.add('selected');

            // Display the content based on the clicked square
            const contentDisplay = document.getElementById('content-display');
            const contentTitle = document.getElementById('content-title');
            const contentParagraph = document.getElementById('content-paragraph');
            const puzzleContainer = document.getElementById('puzzle-container');
            const imageCarousel = document.getElementById('image-carousel');

            contentDisplay.style.display = 'block';

            // Hide containers by default
            puzzleContainer.style.display = 'none';
            imageCarousel.style.display = 'none';

            // Load translations for content titles and paragraphs from `about` section
            const aboutTranslations = translations.about || {};

            // Handle each content type
            if (contentType === 'purpose') {
                contentTitle.innerText = aboutTranslations.purposeContentTitle || 'Purpose and Background';
                contentParagraph.innerText = aboutTranslations.purposeContentText || "This website addresses a need in physical education for an interactive, practical way to understand body movements and muscle engagement. Traditional fitness apps focus on exercises but often lack a component to educate users on the 'how' and 'why' behind each movement. This platform, therefore, provides a space where students, teachers, and fitness enthusiasts can build their understanding of physical activities through hands-on coding and visual feedback.";

                // Show the image carousel
                imageCarousel.style.display = 'flex';
            } else if (contentType === 'how-it-works') {
                contentTitle.innerText = aboutTranslations.howItWorksContentTitle || 'How It Works';
                contentParagraph.innerText = aboutTranslations.howItWorksContentText || "Our website guides users through building exercises step-by-step using block-based coding, enabling them to customize exercises and learn which body parts and muscles are active in each movement. As users assemble exercises with the coding blocks, they can preview an animation of the exercise, which helps them visualize muscle engagement and body mechanics in real time.";

                puzzleContainer.style.display = 'flex'; // Show puzzle pieces
                const puzzlePieces = document.querySelectorAll('.puzzle-piece');
                puzzlePieces.forEach((piece, index) => {
                    piece.classList.remove('show');
                    setTimeout(() => {
                        piece.classList.add('show');
                    }, index * 300); // Adjust the delay as needed (300ms per piece)
                });
            } else if (contentType === 'research-mentors') {
                contentTitle.innerText = aboutTranslations.researchMentorsContentTitle || 'Research Mentors';

                // Clear previous content
                contentParagraph.innerHTML = ''; // Clear existing content

                // Array of mentor data
                const mentors = [
                    {
                        name: aboutTranslations.mentor1Name || 'Prof. Sharona T. Levi',
                        title: aboutTranslations.mentor1Title || 'Researcher at the Faculty of Education, University of Haifa',
                        focus: aboutTranslations.mentor1Focus || 'Focuses on developing learning of complex systems and deepening scientific understanding through simulations.'
                    },
                    {
                        name: aboutTranslations.mentor2Name || 'Prof. Roni Lidor',
                        title: aboutTranslations.mentor2Title || 'Lecturer and Researcher at the Faculty of Movement and Sports Sciences, Levinsky-Wingate Academic Center',
                        focus: aboutTranslations.mentor2Focus || 'Focuses on the study of motor learning processes, particularly the execution, acquisition, and transfer of closed motor skills with internal rhythm.'
                    }
                ];

                // Create and append mentor content
                mentors.forEach(mentor => {
                    const mentorContainer = document.createElement('div');
                    mentorContainer.style.marginBottom = '20px';
                    mentorContainer.style.padding = '15px';
                    mentorContainer.style.border = '1px solid #ccc';
                    mentorContainer.style.borderRadius = '8px';
                    mentorContainer.style.backgroundColor = '#f9f9f9';
                    mentorContainer.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.2)';

                    const mentorName = document.createElement('h3');
                    mentorName.innerText = mentor.name;
                    mentorName.style.marginBottom = '5px';
                    mentorName.style.color = '#333';
                    mentorContainer.appendChild(mentorName);

                    const mentorTitle = document.createElement('p');
                    mentorTitle.innerText = mentor.title;
                    mentorTitle.style.margin = '5px 0';
                    mentorContainer.appendChild(mentorTitle);

                    const mentorFocus = document.createElement('p');
                    mentorFocus.innerText = mentor.focus;
                    mentorFocus.style.margin = '5px 0';
                    mentorContainer.appendChild(mentorFocus);

                    contentParagraph.appendChild(mentorContainer);
                });

                puzzleContainer.style.display = 'none';
            } else if (contentType === 'self-comparison') {
                contentTitle.innerText = aboutTranslations.selfComparisonContentTitle || 'Self-Comparison Tool';
                contentParagraph.innerText = aboutTranslations.selfComparisonContentText || "Users can film themselves performing exercises and then compare their movements side-by-side with an animated guide. This tool promotes self-correction and gradual improvement in technique, helping users build confidence and improve accuracy.";

                const comparisonImage = document.createElement('img');
                comparisonImage.src = 'images/comparing.png';
                comparisonImage.alt = 'Self Comparison Illustration';
                comparisonImage.style.width = '100%';
                comparisonImage.style.marginTop = '10px';

                contentParagraph.appendChild(comparisonImage);
                puzzleContainer.style.display = 'none';
            } else if (contentType === 'computational-thinking') {
                contentTitle.innerText = aboutTranslations.computationalThinkingContentTitle || 'Benefits of Computational Thinking';
                contentParagraph.innerHTML = aboutTranslations.computationalThinkingContentText || "By integrating computational thinking with physical activity, our platform enables users to approach fitness with a problem-solving mindset. This coding-based approach not only engages users but also fosters:<br><br>";

                const infographicContainer = document.createElement('div');
                infographicContainer.style.position = 'relative';
                infographicContainer.style.width = '100%';
                infographicContainer.style.maxWidth = '900px';
                infographicContainer.style.margin = '20px auto';
                infographicContainer.style.display = 'flex';
                infographicContainer.style.justifyContent = 'center';
                infographicContainer.style.alignItems = 'center';

                const line = document.createElement('div');
                line.style.position = 'absolute';
                line.style.width = '90%';
                line.style.height = '20px';
                line.style.backgroundColor = 'white';
                line.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.2)';
                line.style.zIndex = '1';
                line.style.borderRadius = '10px';
                infographicContainer.appendChild(line);

                const circleData = [
                    { text: aboutTranslations.circle1Text || 'Enhanced Understanding of Movements', borderColor: '#C8C8C8', outerCircleZIndex: '0' },
                    { text: aboutTranslations.circle2Text || 'Increased Retention through Active Learning', borderColor: '#8BC34A', outerCircleZIndex: '2' },
                    { text: aboutTranslations.circle3Text || 'Higher Engagement with Interactive Elements', borderColor: '#03A9F4', outerCircleZIndex: '0' },
                    { text: aboutTranslations.circle4Text || 'Improved Confidence in Physical Education', borderColor: '#FFC107', outerCircleZIndex: '2' }
                ];

                circleData.forEach(data => {
                    const circleContainer = document.createElement('div');
                    circleContainer.className = 'circle-container';
                    circleContainer.style.position = 'relative';
                    circleContainer.style.width = '150px';
                    circleContainer.style.height = '150px';
                    circleContainer.style.borderRadius = '50%';
                    circleContainer.style.backgroundColor = '#F2F2F2';
                    circleContainer.style.border = '6px solid white';
                    circleContainer.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.2)';
                    circleContainer.style.margin = '0 20px';
                    circleContainer.style.display = 'flex';
                    circleContainer.style.justifyContent = 'center';
                    circleContainer.style.alignItems = 'center';
                    circleContainer.style.zIndex = '3';
                    circleContainer.style.transition = 'transform 0.3s ease-in-out';

                    const outerCircle = document.createElement('div');
                    outerCircle.style.position = 'absolute';
                    outerCircle.style.width = '180px';
                    outerCircle.style.height = '180px';
                    outerCircle.style.borderRadius = '50%';
                    outerCircle.style.border = `10px solid ${data.borderColor}`;
                    outerCircle.style.zIndex = data.outerCircleZIndex;

                    const circleText = document.createElement('div');
                    circleText.style.position = 'relative';
                    circleText.style.textAlign = 'center';
                    circleText.style.fontSize = '14px';
                    circleText.style.color = '#333';
                    circleText.style.padding = '10px';
                    circleText.innerText = data.text;

                    circleContainer.appendChild(outerCircle);
                    circleContainer.appendChild(circleText);
                    infographicContainer.appendChild(circleContainer);
                });

                contentParagraph.appendChild(infographicContainer);
                puzzleContainer.style.display = 'none';
            } else if (contentType === 'about') {
                // Check for translation availability
                const translatedTitle = translations?.about?.mainTitle || 'About Me - Shir Perkis Amir - Project Creator and Researcher';
                const translatedParagraph = translations?.about?.mainParagraph || 
                    "As a physical education student, I encountered difficulty in applying and understanding body movements and memorizing the names of the muscles. During my master's degree studies at the University of Haifa, I participated in a computational thinking course, which opened up to me a new world of ways of thinking and technological tools. From this course, the website was born, with the aim of helping people, teachers, and students - to learn and understand the muscles and movements in a more experiential, interesting, and effective way. The site is used by me as part of my thesis, in which I examine whether the use of the site helps users better understand the movements and muscles, and perhaps even improve their performance as a result. My ambition is that the site will develop and become a significant learning tool in the field of physical education, and that it will help people who do not necessarily come from the world of sports to get to know their bodies better and the exercises they perform.";
            
                contentTitle.innerText = translatedTitle;
            
                // Clear previous content
                contentParagraph.innerHTML = '';
            
                // Create a container for the image and background shapes
                const imageContainer = document.createElement('div');
                imageContainer.style.position = 'relative';
                imageContainer.style.width = '150px'; // Adjust dimensions as needed
                imageContainer.style.height = '200px'; // Adjust dimensions as needed
                imageContainer.style.display = 'inline-block';
                imageContainer.style.marginRight = '40px'; // Space to separate from the timeline
                imageContainer.style.marginLeft = '40px'; // Space to separate from the timeline
                imageContainer.style.marginBottom = '40px'; // Space to separate from the timeline
            
                // Create and add background shape image 1
                const shapeImage1 = document.createElement('img');
                shapeImage1.src = 'images/shape1.png'; // Replace with your actual image path
                shapeImage1.alt = 'Background Shape 1';
                shapeImage1.style.position = 'absolute';
                shapeImage1.style.width = '100%'; // Adjust size as needed
                shapeImage1.style.height = 'auto'; // Maintain aspect ratio
                shapeImage1.style.zIndex = '1'; // Ensure it appears above shape 2
                shapeImage1.style.transform = 'rotate(0deg)'; // No rotation for shape 1
            
                // Create and add background shape image 2 (rotated)
                const shapeImage2 = document.createElement('img');
                shapeImage2.src = 'images/shape2.png'; // Replace with your actual image path
                shapeImage2.alt = 'Background Shape 2';
                shapeImage2.style.position = 'absolute';
                shapeImage2.style.width = '100%'; // Slightly larger for layering effect
                shapeImage2.style.height = 'auto'; // Maintain aspect ratio
                shapeImage2.style.zIndex = '0'; // Ensure it appears below shape 1
                shapeImage2.style.left = '-10px'; // Offset positioning for better layering
                shapeImage2.style.top = '10px';
                shapeImage2.style.transform = 'rotate(-15deg)'; // Apply rotation
            
                // Create the main image
                const aboutImage = document.createElement('img');
                aboutImage.src = 'images/shir_profile.png'; // Replace with the actual image path
                aboutImage.alt = 'Website Custom Image';
                aboutImage.style.width = '100%';
                aboutImage.style.height = 'auto';
                aboutImage.style.zIndex = '2'; // Ensure it appears above both shapes
                aboutImage.style.position = 'relative';
                aboutImage.style.marginLeft = '20px'; // Space to separate from the timeline
            
                // Append images to the container
                imageContainer.appendChild(shapeImage2); // Append the rotated shape first (back)
                imageContainer.appendChild(shapeImage1); // Append the unrotated shape second (front)
                imageContainer.appendChild(aboutImage);
            
                // Append the image container to the content display
                contentParagraph.appendChild(imageContainer);
            
                // Create the timeline container next to the image
                const timelineContainer = document.createElement('div');
                timelineContainer.style.display = 'inline-block';
                timelineContainer.style.verticalAlign = 'top';
                timelineContainer.style.marginLeft = '40px'; // Space between image and timeline
            
                // Create each box for the timeline
                const degrees = [
                    { degree: translations?.about?.degree1 || "Bachelor's Degree in Physical Education", logoSrc: 'images/wingate.png' },
                    { degree: translations?.about?.degree2 || "Master's Degree in Business Administration", logoSrc: 'images/ono.png' },
                    { degree: translations?.about?.degree3 || "Master's in Educational Technologies at University of Haifa", logoSrc: 'images/haifa.png' }
                ];
            
                // Timeline boxes styling
                const timelineContent = document.createElement('div');
                timelineContent.style.display = 'flex';
                timelineContent.style.alignItems = 'center'; // Align items center
                timelineContent.style.position = 'relative'; // Set relative position for accurate circle alignment
            
                const boxWidth = 200; // Width of each box
                const boxMarginRight = 70; // Spacing between boxes
            
                degrees.forEach(degreeInfo => {
                    const box = document.createElement('div');
                    box.style.width = `${boxWidth}px`;
                    box.style.height = '150px';
                    box.style.background = '#f0f0f0'; // Light background color for better contrast
                    box.style.boxShadow = 'inset 5px 5px 15px rgba(0, 0, 0, 0.3), inset -5px -5px 15px rgba(255, 255, 255, 0.6)'; // Concave effect
                    box.style.borderRadius = '10px'; // Rounded corners
                    box.style.textAlign = 'center';
                    box.style.padding = '10px';
                    box.style.marginRight = `${boxMarginRight}px`; // Spacing between boxes
                    box.style.display = 'flex';
                    box.style.flexDirection = 'column';
                    box.style.justifyContent = 'center';
                    box.style.alignItems = 'center';
            
                    // Add logo
                    const logo = document.createElement('img');
                    logo.src = degreeInfo.logoSrc; // Replace with actual paths
                    logo.alt = degreeInfo.degree;
                    logo.style.height = '80px';
                    logo.style.marginBottom = '10px';
            
                    // Add degree text
                    const degreeText = document.createElement('p');
                    degreeText.innerText = degreeInfo.degree;
                    degreeText.style.fontSize = '14px';
            
                    box.appendChild(logo);
                    box.appendChild(degreeText);
            
                    timelineContent.appendChild(box);
                });
            
                // Create the line with circles below the boxes
                const line = document.createElement('div');
                line.style.position = 'relative';
                line.style.width = `${degrees.length * boxWidth + (degrees.length - 1) * boxMarginRight}px`; // Match line width with total boxes
                line.style.height = '4px';
                line.style.background = '#DEDEDE';
                line.style.marginTop = '40px';
            
                // Create circles
                degrees.forEach((_, index) => {
                    const circle = document.createElement('div');
                    circle.style.position = 'absolute';
                    circle.style.width = '30px';
                    circle.style.height = '30px';
                    circle.style.background = '#A9B9DF';
                    circle.style.borderRadius = '50%';
                    circle.style.bottom = '-15px';
            
                    // Calculate left position to align with center of each box
                    const leftPosition = index * (boxWidth + boxMarginRight) + boxWidth / 2;
                    circle.style.left = `${leftPosition}px`;
                    circle.style.transform = 'translateX(-50%)';
            
                    line.appendChild(circle);
                });
            
                timelineContainer.appendChild(timelineContent);
                timelineContainer.appendChild(line);
            
                // Append timeline container to content display (assuming contentParagraph is the parent element)
                contentParagraph.appendChild(timelineContainer);
            
                // Create and append the paragraph
                const aboutParagraph = document.createElement('p');
                aboutParagraph.innerText = translatedParagraph;
            
                // Append the paragraph
                contentParagraph.appendChild(document.createElement('br')); // Line break before the paragraph
                contentParagraph.appendChild(aboutParagraph);
            }
            
        })
        .catch(error => console.error('Error loading translations:', error));
}























function showContent(contentType) {
    // Reset all squares' background color
    document.querySelectorAll('.square').forEach(square => {
      square.classList.remove('selected');
    });

    // Add 'selected' class to clicked square
    event.currentTarget.classList.add('selected');

    // Display the content based on the clicked square
    const contentDisplay = document.getElementById('content-display');
    const contentTitle = document.getElementById('content-title');
    const contentParagraph = document.getElementById('content-paragraph');
    const puzzleContainer = document.getElementById('puzzle-container');
    const imageCarousel = document.getElementById('image-carousel');

    contentDisplay.style.display = 'block';

    // Hide containers by default
    puzzleContainer.style.display = 'none';
    imageCarousel.style.display = 'none';

    if (contentType === 'purpose') {
      contentTitle.innerText = 'Purpose and Background';
      contentParagraph.innerText = "This website addresses a need in physical education for an interactive, practical way to understand body movements and muscle engagement. Traditional fitness apps focus on exercises but often lack a component to educate users on the 'how' and 'why' behind each movement. This platform, therefore, provides a space where students, teachers, and fitness enthusiasts can build their understanding of physical activities through hands-on coding and visual feedback.";

      // Show the image carousel
      imageCarousel.style.display = 'flex';
    } else if (contentType === 'how-it-works') {
      contentTitle.innerText = 'How It Works';
      contentParagraph.innerText = "Our website guides users through building exercises step-by-step using block-based coding, enabling them to customize exercises and learn which body parts and muscles are active in each movement. As users assemble exercises with the coding blocks, they can preview an animation of the exercise, which helps them visualize muscle engagement and body mechanics in real time.";
      puzzleContainer.style.display = 'flex'; // Show puzzle pieces
      const puzzlePieces = document.querySelectorAll('.puzzle-piece');
      puzzlePieces.forEach((piece, index) => {
        piece.classList.remove('show');
        setTimeout(() => {
          piece.classList.add('show');
        }, index * 300); // Adjust the delay as needed (300ms per piece)
      });
    } else if (contentType === 'research-mentors') {
      contentTitle.innerText = 'Research Mentors';

      // Clear previous content
      contentParagraph.innerHTML = ''; // Clear existing content

      // Array of mentor data
      const mentors = [
        {
          name: 'Prof. Sharona T. Levi',
          title: 'Researcher at the Faculty of Education, University of Haifa',
          focus: 'Focuses on developing learning of complex systems and deepening scientific understanding through simulations.'
        },
        {
          name: 'Prof. Roni Lidor',
          title: 'Lecturer and Researcher at the Faculty of Movement and Sports Sciences, Levinsky-Wingate Academic Center',
          focus: 'Focuses on the study of motor learning processes, particularly the execution, acquisition, and transfer of closed motor skills with internal rhythm.'
        }
      ];

      // Create and append mentor content
      mentors.forEach(mentor => {
        // Create container for each mentor
        const mentorContainer = document.createElement('div');
        mentorContainer.style.marginBottom = '20px';
        mentorContainer.style.padding = '15px';
        mentorContainer.style.border = '1px solid #ccc'; // Optional border for styling
        mentorContainer.style.borderRadius = '8px'; // Rounded corners
        mentorContainer.style.backgroundColor = '#f9f9f9'; // Light background color
        mentorContainer.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.2)';

        // Create and append mentor name
        const mentorName = document.createElement('h3');
        mentorName.innerText = mentor.name;
        mentorName.style.marginBottom = '5px'; // Space below name
        mentorName.style.color = '#333'; // Color for the name
        mentorContainer.appendChild(mentorName);

        // Create and append mentor title
        const mentorTitle = document.createElement('p');
        mentorTitle.innerText = mentor.title;
        mentorTitle.style.margin = '5px 0';
        // mentorTitle.style.fontStyle = 'italic'; // Italicized text for title
        mentorContainer.appendChild(mentorTitle);

        // Create and append mentor focus
        const mentorFocus = document.createElement('p');
        mentorFocus.innerText = mentor.focus;
        mentorFocus.style.margin = '5px 0';
        mentorContainer.appendChild(mentorFocus);

        // Append mentor container to the content paragraph
        contentParagraph.appendChild(mentorContainer);
      });

      // Hide other elements if needed
      puzzleContainer.style.display = 'none';
    }
    else if (contentType === 'self-comparison') {
      contentTitle.innerText = 'Self-Comparison Tool';
      contentParagraph.innerText = "Users can film themselves performing exercises and then compare their movements side-by-side with an animated guide. This tool promotes self-correction and gradual improvement in technique, helping users build confidence and improve accuracy.";

      // Create and add the image
      const comparisonImage = document.createElement('img');
      comparisonImage.src = 'images/comparing.png'; // Replace with your actual image path
      comparisonImage.alt = 'Self Comparison Illustration';
      comparisonImage.style.width = '100%'; // Adjust size as needed (e.g., '300px' or any other value)
      comparisonImage.style.marginTop = '10px'; // Add some spacing

      // Append the image to the content paragraph or container
      contentParagraph.appendChild(comparisonImage);

      puzzleContainer.style.display = 'none';
    }
    else if (contentType === 'computational-thinking') {
      contentTitle.innerText = 'Benefits of Computational Thinking';

      // Clear previous content
      contentParagraph.innerHTML = "By integrating computational thinking with physical activity, our platform enables users to approach fitness with a problem-solving mindset. This coding-based approach not only engages users but also fosters:<br><br>";

      // Create container for the infographic
      const infographicContainer = document.createElement('div');
      infographicContainer.style.position = 'relative';
      infographicContainer.style.width = '100%';
      infographicContainer.style.maxWidth = '900px';
      infographicContainer.style.margin = '20px auto';
      infographicContainer.style.display = 'flex';
      infographicContainer.style.justifyContent = 'center';
      infographicContainer.style.alignItems = 'center';

      // Create the horizontal white line with shadow
      const line = document.createElement('div');
      line.style.position = 'absolute';
      line.style.width = '90%';
      line.style.height = '20px';
      line.style.backgroundColor = 'white';
      line.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.2)';
      line.style.zIndex = '1'; // Base z-index for the line
      line.style.borderRadius = '10px'; // Rounded corners for line
      infographicContainer.appendChild(line);

      // Data for circles with specific overlaying requirements
      const circleData = [
        { text: 'Enhanced Understanding of Movements', borderColor: '#C8C8C8', outerCircleZIndex: '0' }, // Behind the line
        { text: 'Increased Retention through Active Learning', borderColor: '#8BC34A', outerCircleZIndex: '2' }, // Overlaying the line
        { text: 'Higher Engagement with Interactive Elements', borderColor: '#03A9F4', outerCircleZIndex: '0' }, // Behind the line
        { text: 'Improved Confidence in Physical Education', borderColor: '#FFC107', outerCircleZIndex: '2' } // Overlaying the line
      ];

      circleData.forEach((data, index) => {
        // Create container for each circle
        const circleContainer = document.createElement('div');
        circleContainer.className = 'circle-container'; // Add class for hover effect
        circleContainer.style.position = 'relative';
        circleContainer.style.width = '150px';
        circleContainer.style.height = '150px';
        circleContainer.style.borderRadius = '50%';
        circleContainer.style.backgroundColor = '#F2F2F2';
        circleContainer.style.border = '6px solid white'; // White border for the content circle
        circleContainer.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.2)';
        circleContainer.style.margin = '0 20px'; // Spacing between circles
        circleContainer.style.display = 'flex';
        circleContainer.style.justifyContent = 'center';
        circleContainer.style.alignItems = 'center';
        circleContainer.style.zIndex = '3'; // Ensure main circles are above the line
        circleContainer.style.transition = 'transform 0.3s ease-in-out'; // Smooth transition for hover

        // Create outer circle with border only
        const outerCircle = document.createElement('div');
        outerCircle.style.position = 'absolute';
        outerCircle.style.width = '180px'; // Adjust size as needed
        outerCircle.style.height = '180px'; // Adjust size as needed
        outerCircle.style.borderRadius = '50%';
        outerCircle.style.border = `10px solid ${data.borderColor}`; // Thicker border
        outerCircle.style.zIndex = data.outerCircleZIndex; // Set z-index based on the data

        // Create text inside the circle
        const circleText = document.createElement('div');
        circleText.style.position = 'relative';
        circleText.style.textAlign = 'center';
        circleText.style.fontSize = '14px';
        circleText.style.color = '#333';
        circleText.style.padding = '10px';
        circleText.innerText = data.text;

        // Append elements
        circleContainer.appendChild(outerCircle);
        circleContainer.appendChild(circleText);
        infographicContainer.appendChild(circleContainer);
      });

      // Append infographic container to the content paragraph
      contentParagraph.appendChild(infographicContainer);

      puzzleContainer.style.display = 'none';
    }

    else if (contentType === 'about') {
      contentTitle.innerText = 'About Me - Shir Perkis Amir - Project Creator and Researcher'

      // Clear previous content
      contentParagraph.innerHTML = '';

      // Create a container for the image and background shapes
      const imageContainer = document.createElement('div');
      imageContainer.style.position = 'relative';
      imageContainer.style.width = '150px'; // Adjust dimensions as needed
      imageContainer.style.height = '200px'; // Adjust dimensions as needed
      imageContainer.style.display = 'inline-block';
      imageContainer.style.marginRight = '40px'; // Space to separate from the timeline
      imageContainer.style.marginLeft = '40px'; // Space to separate from the timeline
      imageContainer.style.marginBottom = '40px'; // Space to separate from the timeline



      // Create and add background shape image 1
      const shapeImage1 = document.createElement('img');
      shapeImage1.src = 'images/shape1.png'; // Replace with your actual image path
      shapeImage1.alt = 'Background Shape 1';
      shapeImage1.style.position = 'absolute';
      shapeImage1.style.width = '100%'; // Adjust size as needed
      shapeImage1.style.height = 'auto'; // Maintain aspect ratio
      shapeImage1.style.zIndex = '1'; // Ensure it appears above shape 2
      shapeImage1.style.transform = 'rotate(0deg)'; // No rotation for shape 1

      // Create and add background shape image 2 (rotated)
      const shapeImage2 = document.createElement('img');
      shapeImage2.src = 'images/shape2.png'; // Replace with your actual image path
      shapeImage2.alt = 'Background Shape 2';
      shapeImage2.style.position = 'absolute';
      shapeImage2.style.width = '100%'; // Slightly larger for layering effect
      shapeImage2.style.height = 'auto'; // Maintain aspect ratio
      shapeImage2.style.zIndex = '0'; // Ensure it appears below shape 1
      shapeImage2.style.left = '-10px'; // Offset positioning for better layering
      shapeImage2.style.top = '10px';
      shapeImage2.style.transform = 'rotate(-15deg)'; // Apply rotation

      // Create the main image
      const aboutImage = document.createElement('img');
      aboutImage.src = 'images/shir_profile.png'; // Replace with the actual image path
      aboutImage.alt = 'Website Custom Image';
      aboutImage.style.width = '100%';
      aboutImage.style.height = 'auto';
      aboutImage.style.zIndex = '2'; // Ensure it appears above both shapes
      aboutImage.style.position = 'relative';
      aboutImage.style.marginLeft = '20px'; // Space to separate from the timeline


      // Append images to the container
      imageContainer.appendChild(shapeImage2); // Append the rotated shape first (back)
      imageContainer.appendChild(shapeImage1); // Append the unrotated shape second (front)
      imageContainer.appendChild(aboutImage);

      // Append the image container to the content display
      contentParagraph.appendChild(imageContainer);



      // Create the timeline container next to the image
      const timelineContainer = document.createElement('div');
      timelineContainer.style.display = 'inline-block';
      timelineContainer.style.verticalAlign = 'top';
      timelineContainer.style.marginLeft = '40px'; // Space between image and timeline

      // Create each box for the timeline
      const degrees = [
        { degree: "Bachelor's Degree in Physical Education", logoSrc: 'images/wingate.png' },
        { degree: "Master's Degree in Business Administration", logoSrc: 'images/ono.png' },
        { degree: "Master's in Educational Technologies at University of Haifa", logoSrc: 'images/haifa.png' }
      ];

      // Timeline boxes styling
      const timelineContent = document.createElement('div');
      timelineContent.style.display = 'flex';
      timelineContent.style.alignItems = 'center'; // Align items center
      timelineContent.style.position = 'relative'; // Set relative position for accurate circle alignment

      const boxWidth = 200; // Width of each box
      const boxMarginRight = 70; // Spacing between boxes

      degrees.forEach(degreeInfo => {
        const box = document.createElement('div');
        box.style.width = `${boxWidth}px`;
        box.style.height = '150px';
        box.style.background = '#f0f0f0'; // Light background color for better contrast
        box.style.boxShadow = 'inset 5px 5px 15px rgba(0, 0, 0, 0.3), inset -5px -5px 15px rgba(255, 255, 255, 0.6)'; // Concave effect
        box.style.borderRadius = '10px'; // Rounded corners
        box.style.textAlign = 'center';
        box.style.padding = '10px';
        box.style.marginRight = `${boxMarginRight}px`; // Spacing between boxes
        box.style.display = 'flex';
        box.style.flexDirection = 'column';
        box.style.justifyContent = 'center';
        box.style.alignItems = 'center';

        // Add logo
        const logo = document.createElement('img');
        logo.src = degreeInfo.logoSrc; // Replace with actual paths
        logo.alt = degreeInfo.degree;
        logo.style.height = '80px';
        logo.style.marginBottom = '10px';

        // Add degree text
        const degreeText = document.createElement('p');
        degreeText.innerText = degreeInfo.degree;
        degreeText.style.fontSize = '14px';

        box.appendChild(logo);
        box.appendChild(degreeText);

        timelineContent.appendChild(box);
      });


      // Create the line with circles below the boxes
      const line = document.createElement('div');
      line.style.position = 'relative';
      line.style.width = `${degrees.length * boxWidth + (degrees.length - 1) * boxMarginRight}px`; // Match line width with total boxes
      line.style.height = '4px';
      line.style.background = '#DEDEDE';
      line.style.marginTop = '40px';

      // Create circles
      degrees.forEach((_, index) => {
        const circle = document.createElement('div');
        circle.style.position = 'absolute';
        circle.style.width = '30px';
        circle.style.height = '30px';
        circle.style.background = '#A9B9DF';
        circle.style.borderRadius = '50%';
        circle.style.bottom = '-15px';

        // Calculate left position to align with center of each box
        const leftPosition = index * (boxWidth + boxMarginRight) + boxWidth / 2;
        circle.style.left = `${leftPosition}px`;
        circle.style.transform = 'translateX(-50%)';

        line.appendChild(circle);
      });

      timelineContainer.appendChild(timelineContent);
      timelineContainer.appendChild(line);

      // Append timeline container to content display (assuming contentParagraph is the parent element)
      contentParagraph.appendChild(timelineContainer);



      // Create and append the paragraph
      const aboutParagraph = document.createElement('p');
      aboutParagraph.innerText = "As a physical education student, I encountered difficulty in applying and understanding body movements and memorizing the names of the muscles. During my master's degree studies at the University of Haifa, I participated in a computational thinking course, which opened up to me a new world of ways of thinking and technological tools. From this course the website was born, with the aim of helping people, teachers and students - to learn and understand the muscles and movements in a more experiential, interesting and effective way. The site is used by me as part of my thesis, in which I examine whether the use of the site helps users better understand the movements and muscles, and perhaps even improve their performance as a result. My ambition is that the site will develop and become a significant learning tool in the field of physical education, and that it will help people who do not necessarily come from the world of sports to get to know their bodies better and the exercises they perform.";

      // Append the paragraph
      contentParagraph.appendChild(document.createElement('br')); // Line break before the paragraph
      contentParagraph.appendChild(aboutParagraph);
    }

  }