document.addEventListener('DOMContentLoaded', () => {
    const terminal = document.getElementById('terminal-container');
    const terminalBody = document.getElementById('terminal-body');
    const inputField = document.getElementById('terminal-input');
    const outputArea = document.getElementById('terminal-output');
    const toggleBtn = document.getElementById('terminal-toggle');
    const closeBtn = document.getElementById('terminal-close');

    // Command History
    let history = [];
    let historyIndex = -1;

    // Agent Knowledge Base (Regex Patterns)
    const knowledgeBase = [
        {
            pattern: /(who\s*(are|is)\s*(you|bobo|he))|whoami/i,
            response: "I am Bo Bo Han, a Cloud & System Engineer focused on Linux infrastructure, AWS, containerization, and practical automation."
        },
        {
            pattern: /skill|stick|tech|stack/i,
            response: "CORE: Linux (RedHat/Ubuntu/SUSE), AWS, Docker, Kubernetes<br>IaC & CI/CD: Terraform, Ansible, GitHub Actions, GitLab CI<br>MONITORING: Prometheus, Grafana, CloudWatch, Zabbix<br>SCRIPTING & AI OPS: Python, Bash, MCP, n8n"
        },
        {
            pattern: /contact|email|reach/i,
            response: "Link established: <a href='mailto:bobohan1989@gmail.com'>bobohan1989@gmail.com</a>"
        },
        {
            pattern: /social|linkedin|github/i,
            response: "<a href='https://www.linkedin.com/in/bbhan/' target='_blank'>[LINKEDIN]</a> | <a href='https://github.com/bobohan777' target='_blank'>[GITHUB]</a> | <a href='https://medium.com/@bobohan1989' target='_blank'>[MEDIUM]</a>"
        },
        {
            pattern: /help|menu|commands/i,
            response: "Available directives:<br>- <span class='cmd'>whoami</span>: Identity & focus<br>- <span class='cmd'>skills</span>: Technical capabilities<br>- <span class='cmd'>status</span>: System status<br>- <span class='cmd'>projects</span>: Featured projects"
        },
        {
            pattern: /status|health/i,
            response: "SYSTEM ONLINE. Monitoring active. All core services operational."
        },
        {
            pattern: /project|work/i,
            response: "Featured Projects:<br>1. Autonomous AWS SysAdmin Agent (Experimental)<br>2. High-Availability Web App (AWS ECS)<br>3. AWS Cost Saver Bot (Lambda/Python)<br>4. Production-Grade EKS Cluster"
        }
    ];

    // Simulated Agent Logs
    const agentLogs = [
        "Scanning EC2 instances for idle resources...",
        "Optimizing AWS Lambda cost allocation...",
        "Detected 3 unattached EBS volumes. Initiating cleanup...",
        "Verifying K8s pod health across 3 zones...",
        "Terraform state lock acquired...",
        "Rotating IAM credentials for security compliance...",
        "Backing up RDS snapshots to S3 (Glacier)...",
        "Analysis complete: Infrastructure optimization at 94%."
    ];

    // Toggle Terminal Logic
    function toggleTerminal() {
        terminal.classList.toggle('minimized');
        if (!terminal.classList.contains('minimized')) {
            inputField.focus();
            scrollToBottom();
        }
    }

    // Toggle on header click
    const terminalHeader = document.getElementById('terminal-header');
    if (terminalHeader) {
        terminalHeader.addEventListener('click', toggleTerminal);
    }

    // Toggle button click (prevents double toggle from bubbling)
    if (toggleBtn) {
        toggleBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleTerminal();
        });
    }

    // Close button click (prevents toggle from bubbling)
    if (closeBtn) {
        closeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            terminal.style.display = 'none';
        });
    }

    // Handle Input
    inputField.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const input = inputField.value.trim();
            if (input) {
                history.push(input);
                historyIndex = history.length;
                addToOutput(`<div class="input-line"><span class="prompt">guest@bobohan:~$</span> ${input}</div>`);
                processCommand(input);
            }
            inputField.value = '';
        } else if (e.key === 'ArrowUp') {
            if (historyIndex > 0) {
                historyIndex--;
                inputField.value = history[historyIndex];
            }
            e.preventDefault();
        } else if (e.key === 'ArrowDown') {
            if (historyIndex < history.length - 1) {
                historyIndex++;
                inputField.value = history[historyIndex];
            } else {
                historyIndex = history.length;
                inputField.value = '';
            }
            e.preventDefault();
        }
    });

    function processCommand(input) {
        // 1. Check direct commands first (legacy support)
        const cmd = input.toLowerCase();
        if (cmd === 'clear') {
            outputArea.innerHTML = '';
            return;
        }
        if (cmd === 'date') {
            addToOutput(new Date().toLocaleString());
            return;
        }

        // 2. Regex Knowledge Base Search
        let matchFound = false;
        for (const item of knowledgeBase) {
            if (item.pattern.test(input)) {
                addToOutput(item.response);
                matchFound = true;
                break;
            }
        }

        // 3. Fallback
        if (!matchFound) {
            addToOutput(`Thinking... I'm not sure how to respond to that yet. Try <span class='cmd'>help</span>.`);
        }

        scrollToBottom();
    }

    function addToOutput(html) {
        const div = document.createElement('div');
        div.className = 'output-line';
        div.innerHTML = html;
        outputArea.appendChild(div);
        scrollToBottom();
    }

    function scrollToBottom() {
        terminalBody.scrollTop = terminalBody.scrollHeight;
    }

    // Initial Greeting & Background Agent Logs
    setTimeout(() => {
        addToOutput("[SYSTEM_INIT]... Terminal ready.");
        addToOutput("Welcome. Interactive portfolio terminal for Bo Bo Han.");
        addToOutput("Type <span class='cmd'>help</span> to explore available commands.");
    }, 500);

    // Random Background Logs (Stream) - DISABLED per user feedback
    // setInterval(() => {
    //     // Only show background logs if terminal is NOT minimized
    //     if (!terminal.classList.contains('minimized')) {
    //         // 20% chance to show a log every 3 seconds
    //         if (Math.random() < 0.2) {
    //             const randomLog = agentLogs[Math.floor(Math.random() * agentLogs.length)];
    //             addToOutput(`<span style="color: #6b7280; font-size: 0.8em;">[AGENT_LOG] ${randomLog}</span>`);
    //         }
    //     }
    // }, 3000);
});
