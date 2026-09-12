// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-top",
    title: "top",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "Visit my GoogleScholar or ResearchGate pages for a complete list of publications",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "Here&#39;s an overview of my ongoing projects. Contact me if you are interested in collaborating!",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "My basic CV is available on this webpage, or you can download the full version via the &#39;PDF&#39; icon.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-collabs",
          title: "collabs",
          description: "Here are a few stellar researchers I am honored to collaborate with closely/often",
          section: "Navigation",
          handler: () => {
            window.location.href = "/collabs/";
          },
        },{id: "post-a-post-with-plotly-js",
        
          title: "a post with plotly.js",
        
        description: "this is what included plotly.js code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/plotly/";
          
        },
      },{id: "post-a-post-with-image-galleries",
        
          title: "a post with image galleries",
        
        description: "this is what included image galleries could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/photo-gallery/";
          
        },
      },{id: "post-a-post-with-tabs",
        
          title: "a post with tabs",
        
        description: "this is what included tabs in a post could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/tabs/";
          
        },
      },{id: "post-a-post-with-typograms",
        
          title: "a post with typograms",
        
        description: "this is what included typograms code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/typograms/";
          
        },
      },{id: "post-a-post-that-can-be-cited",
        
          title: "a post that can be cited",
        
        description: "this is what a post that can be cited looks like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/post-citation/";
          
        },
      },{id: "post-a-post-with-pseudo-code",
        
          title: "a post with pseudo code",
        
        description: "this is what included pseudo code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/pseudocode/";
          
        },
      },{id: "post-a-post-with-code-diff",
        
          title: "a post with code diff",
        
        description: "this is how you can display code diffs",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/code-diff/";
          
        },
      },{id: "post-a-post-with-advanced-image-components",
        
          title: "a post with advanced image components",
        
        description: "this is what advanced image components could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/advanced-images/";
          
        },
      },{id: "post-a-post-with-vega-lite",
        
          title: "a post with vega lite",
        
        description: "this is what included vega lite code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/vega-lite/";
          
        },
      },{id: "post-a-post-with-geojson",
        
          title: "a post with geojson",
        
        description: "this is what included geojson code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/geojson-map/";
          
        },
      },{id: "post-a-post-with-echarts",
        
          title: "a post with echarts",
        
        description: "this is what included echarts code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/echarts/";
          
        },
      },{id: "post-a-post-with-chart-js",
        
          title: "a post with chart.js",
        
        description: "this is what included chart.js code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/chartjs/";
          
        },
      },{id: "post-a-post-with-tikzjax",
        
          title: "a post with TikZJax",
        
        description: "this is what included TikZ code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/tikzjax/";
          
        },
      },{id: "post-a-post-with-bibliography",
        
          title: "a post with bibliography",
        
        description: "an example of a blog post with bibliography",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/post-bibliography/";
          
        },
      },{id: "post-a-post-with-jupyter-notebook",
        
          title: "a post with jupyter notebook",
        
        description: "an example of a blog post with jupyter notebook",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/jupyter-notebook/";
          
        },
      },{id: "post-a-post-with-custom-blockquotes",
        
          title: "a post with custom blockquotes",
        
        description: "an example of a blog post with custom blockquotes",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/custom-blockquotes/";
          
        },
      },{id: "post-a-post-with-table-of-contents-on-a-sidebar",
        
          title: "a post with table of contents on a sidebar",
        
        description: "an example of a blog post with table of contents on a sidebar",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/sidebar-table-of-contents/";
          
        },
      },{id: "post-a-post-with-audios",
        
          title: "a post with audios",
        
        description: "this is what included audios could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/audios/";
          
        },
      },{id: "post-a-post-with-videos",
        
          title: "a post with videos",
        
        description: "this is what included videos could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/videos/";
          
        },
      },{id: "post-displaying-beautiful-tables-with-bootstrap-tables",
        
          title: "displaying beautiful tables with Bootstrap Tables",
        
        description: "an example of how to use Bootstrap Tables",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/tables/";
          
        },
      },{id: "post-a-post-with-table-of-contents",
        
          title: "a post with table of contents",
        
        description: "an example of a blog post with table of contents",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/table-of-contents/";
          
        },
      },{id: "post-a-post-with-giscus-comments",
        
          title: "a post with giscus comments",
        
        description: "an example of a blog post with giscus comments",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2022/giscus-comments/";
          
        },
      },{id: "post-a-post-with-redirect",
        
          title: "a post with redirect",
        
        description: "you can also redirect to assets like pdf",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/assets/pdf/example_pdf.pdf";
          
        },
      },{id: "post-a-post-with-diagrams",
        
          title: "a post with diagrams",
        
        description: "an example of a blog post with diagrams",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/diagrams/";
          
        },
      },{id: "post-a-distill-style-blog-post",
        
          title: "a distill-style blog post",
        
        description: "an example of a distill-style blog post and main elements",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/distill/";
          
        },
      },{id: "post-a-post-with-twitter",
        
          title: "a post with twitter",
        
        description: "an example of a blog post with twitter",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2020/twitter/";
          
        },
      },{id: "post-a-post-with-disqus-comments",
        
          title: "a post with disqus comments",
        
        description: "an example of a blog post with disqus comments",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/disqus-comments/";
          
        },
      },{id: "post-a-post-with-math",
        
          title: "a post with math",
        
        description: "an example of a blog post with some math",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/math/";
          
        },
      },{id: "post-a-post-with-code",
        
          title: "a post with code",
        
        description: "an example of a blog post with some code",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/code/";
          
        },
      },{id: "post-a-post-with-images",
        
          title: "a post with images",
        
        description: "this is what included images could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/images/";
          
        },
      },{id: "post-a-post-with-formatting-and-links",
        
          title: "a post with formatting and links",
        
        description: "march &amp; april, looking forward to summer",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/formatting-and-links/";
          
        },
      },{id: "news-nims-i-was-promoted-to-senior-researcher-at-nims",
          title: '[NIMS] I was promoted to Senior Researcher at NIMS.',
          description: "",
          section: "News",},{id: "news-funding-my-proposal-for-kakenhi-basic-research-c-grant-was-accepted",
          title: '[Funding] My proposal for KAKENHI Basic Research C grant was accepted.',
          description: "",
          section: "News",},{id: "news-paper-our-paper-on-nylon-recycling-was-accepted-in-angewandte-chemie",
          title: '[Paper] Our paper on nylon recycling was accepted in Angewandte Chemie.',
          description: "",
          section: "News",},{id: "news-conference-i-presented-our-work-on-nylon-biomass-composites-at-iccm24-in-baltimore-md",
          title: '[Conference] I presented our work on nylon/biomass composites at ICCM24 in Baltimore, MD....',
          description: "",
          section: "News",},{id: "news-conference-i-presented-our-work-on-thermally-conductive-polymers-at-macrosymp-74-in-osaka-jp",
          title: '[Conference] I presented our work on thermally conductive polymers at MacroSymp-74 in Osaka,...',
          description: "",
          section: "News",},{id: "news-funding-our-proposal-for-the-a-step-stage-i-grant-was-accepted",
          title: '[Funding] Our proposal for the A-STEP (Stage I) grant was accepted.',
          description: "",
          section: "News",},{id: "news-conference-i-presented-our-work-on-aramid-nanofibers-at-the-2025-jems-fall-meeting-in-tokyo-jp",
          title: '[Conference] I presented our work on aramid nanofibers at the 2025 JEMS Fall...',
          description: "",
          section: "News",},{id: "news-conference-i-presented-our-work-on-nylon-recycling-at-polymatforum-34-in-nagoya-jp",
          title: '[Conference] I presented our work on nylon recycling at PolyMatForum-34 in Nagoya, JP....',
          description: "",
          section: "News",},{id: "news-conference-my-presentation-on-nylon-recycling-was-selected-for-a-poster-award-at-pmf-34",
          title: '[Conference] My presentation on nylon recycling was selected for a poster award at...',
          description: "",
          section: "News",},{id: "news-conference-my-presentation-on-disulfide-intercalated-nanosheets-was-selected-for-a-poster-award-at-claysymp-68",
          title: '[Conference] My presentation on disulfide-intercalated nanosheets was selected for a poster award at...',
          description: "",
          section: "News",},{id: "news-funding-my-proposal-for-industry-collaboration-was-accepted",
          title: '[Funding] My proposal for industry collaboration was accepted.',
          description: "",
          section: "News",},{id: "news-conference-i-presented-our-work-on-lignin-nylon-thermal-stability-and-mr-kuwata-waseda-presented-our-work-on-thermally-conductive-composites-at-jccm-17-in-osaka-jp",
          title: '[Conference] I presented our work on lignin/nylon thermal stability, and Mr. Kuwata (Waseda)...',
          description: "",
          section: "News",},{id: "news-nims-i-received-the-nims-president-s-award-for-young-scientists-fy2025",
          title: '[NIMS] I received the NIMS President’s Award for Young Scientists (FY2025).',
          description: "",
          section: "News",},{id: "news-paper-our-paper-on-recycling-of-bio-based-nylons-was-accepted-in-chemsuschem",
          title: '[Paper] Our paper on recycling of bio-based nylons was accepted in ChemSusChem.',
          description: "",
          section: "News",},{id: "news-conference-mr-morita-waseda-presented-our-work-on-thermally-conductive-composites-at-eccm-22-in-oslo-nor",
          title: '[Conference] Mr. Morita (Waseda) presented our work on thermally conductive composites at ECCM-22...',
          description: "",
          section: "News",},{id: "news-conference-i-was-invited-to-give-a-keynote-lecture-on-sustainable-composites-and-ms-itak-waseda-presented-our-work-on-thermally-conductive-composites-at-seajccm-2026-in-tokyo-jp",
          title: '[Conference] I was invited to give a keynote lecture on sustainable composites, and...',
          description: "",
          section: "News",},{id: "news-conference-i-presented-our-work-on-the-rheological-behavior-of-thermally-conductive-polymers-at-macrosymp-75-in-tokyo-jp",
          title: '[Conference] I presented our work on the rheological behavior of thermally conductive polymers...',
          description: "",
          section: "News",},{id: "projects-a-step-stage-i",
          title: 'A-STEP (Stage I)',
          description: "Development of Highly-Functional Polymers and Nanocomposites for Next-Generation Devices and Structures",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-kakenhi-grant-in-aid-for-scientific-research-c",
          title: 'KAKENHI Grant-in-Aid for Scientific Research C',
          description: "Mechanisms of Toughening and Durability Enhancement in Sustainable Nanocomposites",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-kakenhi-grant-in-aid-for-scientific-research-b",
          title: 'KAKENHI Grant-in-Aid for Scientific Research B',
          description: "Unprecedented Strengthening of Fiber-Reinforced Composites Enabled by Complex Nano-layered Interfaces",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-kakenhi-grant-in-aid-for-scientific-research-b",
          title: 'KAKENHI Grant-in-Aid for Scientific Research B',
          description: "Multiscale Analysis of Clay Nanosheet/Polymer Interfacial Interactions and Elucidation of Thermo-oxidative Degradation Mechanisms",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-industry-collaboration",
          title: 'Industry Collaboration',
          description: "Various Companies",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-project-6",
          title: 'project 6',
          description: "a project with no image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{id: "projects-project-7",
          title: 'project 7',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project/";
            },},{id: "projects-project-8",
          title: 'project 8',
          description: "an other project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project/";
            },},{id: "projects-project-9",
          title: 'project 9',
          description: "another project with an image 🎉",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%74%61%6E%6B%73[.]%6A%6F%6E%61%74%68%6F%6E[@]%6E%69%6D%73[.]%67%6F[.]%6A%70", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0000-0002-0232-8240", "_blank");
        },
      },{
        id: 'social-researchgate',
        title: 'ResearchGate',
        section: 'Socials',
        handler: () => {
          window.open("https://www.researchgate.net/profile/Jonathon_Tanks/", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=_m8xHhkAAAAJ&hl=en", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
