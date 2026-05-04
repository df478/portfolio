const techStyles = {
  Python: { short: "Py", icon: "https://cdn.simpleicons.org/python" },
  JavaScript: { short: "JS", icon: "https://cdn.simpleicons.org/javascript" },
  TypeScript: { short: "TS", icon: "https://cdn.simpleicons.org/typescript" },
  Java: { short: "Ja", icon: "https://cdn.simpleicons.org/coffeescript" },
  "C#": { short: "C#", icon: "https://cdn.simpleicons.org/c" },
  React: { short: "Re", icon: "https://cdn.simpleicons.org/react" },
  "Next.js": { short: "Nx", icon: "https://cdn.simpleicons.org/nextdotjs/FFFFFF" },
  NestJS: { short: "Ne", icon: "https://cdn.simpleicons.org/nestjs" },
  "Express.js": { short: "Ex", icon: "https://cdn.simpleicons.org/express/FFFFFF" },
  FastAPI: { short: "Fa", icon: "https://cdn.simpleicons.org/fastapi" },
  Docker: { short: "Do", icon: "https://cdn.simpleicons.org/docker" },
  PostgreSQL: { short: "Pg", icon: "https://cdn.simpleicons.org/postgresql" },
  MongoDB: { short: "Mo", icon: "https://cdn.simpleicons.org/mongodb" },
  Azure: { short: "Az", icon: "https://cdn.simpleicons.org/akiflow" },
  Git: { short: "Gi", icon: "https://cdn.simpleicons.org/git" },
  GitHub: { short: "Gh", icon: "https://cdn.simpleicons.org/github/FFFFFF" },
  GitLab: { short: "Gl", icon: "https://cdn.simpleicons.org/gitlab" },
  Vite: { short: "Vi", icon: "https://cdn.simpleicons.org/vite" },
  Tailwind: { short: "Tw", icon: "https://cdn.simpleicons.org/tailwindcss" },
  "Tailwind CSS": { short: "Tw", icon: "https://cdn.simpleicons.org/tailwindcss" },
  "Node.js": { short: "Nd", icon: "https://cdn.simpleicons.org/nodedotjs" },
  "Node.js / Express": { short: "Nd", icon: "https://cdn.simpleicons.org/nodedotjs" },
  "Spring Boot": { short: "Sp", icon: "https://cdn.simpleicons.org/springboot" },
  Flask: { short: "Fl", icon: "https://cdn.simpleicons.org/flask/FFFFFF" },
  Bootstrap: { short: "Bs", icon: "https://cdn.simpleicons.org/bootstrap" },
  MySQL: { short: "My", icon: "https://cdn.simpleicons.org/mysql" },
  Railway: { short: "Rw", icon: "https://cdn.simpleicons.org/railway/FFFFFF" },
  Vercel: { short: "Ve", icon: "https://cdn.simpleicons.org/vercel/FFFFFF" },
  Netlify: { short: "Ne", icon: "https://cdn.simpleicons.org/netlify" },
  OpenCV: { short: "Cv", icon: "https://cdn.simpleicons.org/opencv" },
  Pandas: { short: "Pd", icon: "https://cdn.simpleicons.org/pandas" },
  "Scikit-learn": { short: "Sk", icon: "https://cdn.simpleicons.org/scikitlearn" },
  HTML5: { short: "H5", icon: "https://cdn.simpleicons.org/html5" },
  CSS3: { short: "C3", icon: "https://cdn.simpleicons.org/css/1572B6" },
  NATS: { short: "Na", icon: "https://cdn.simpleicons.org/natsdotio" },
  "Socket.io": { short: "So", icon: "https://cdn.simpleicons.org/socketdotio/FFFFFF" },
  k6: { short: "k6", icon: "https://cdn.simpleicons.org/k6" },
  Postman: { short: "Pm", icon: "https://cdn.simpleicons.org/postman" },
 "Azure OpenAI": { short: "AO", icon: "https://az-icons.com/export/icons/ab7d4a660b7712dc407b9eef4c69f2ef.svg" },
  "AI Search": { short: "AS", icon: "https://az-icons.com/export/icons/d8c7619f8d86bcbcc29387b8d2a0f56e.svg" },
  "Service Bus": { short: "SB", icon: "https://az-icons.com/export/icons/c7f4a8a38e967df7e3f86730d0230732.svg" },
  "Key Vault": { short: "KV", icon: "https://az-icons.com/export/icons/951234a0ba8dbe62234b12afb5c7a488.svg" },
  "Blob Storage": { short: "BS", icon: "https://az-icons.com/export/icons/21c4aeb3ed1fb561d4b81513abde28a5.svg" },
};

const TechBadge = ({ name, compact = false }) => {
  const tech = techStyles[name] || {
    short: name.slice(0, 2),
    color: "from-slate-300 to-slate-600",
  };

  return (
    <div
      className={`inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 ${
        compact ? "px-3 py-2" : "px-4 py-3"
      }`}
    >
      {tech.icon ? (
        <span
          className={`flex items-center justify-center rounded-xl bg-gradient-to-br ${tech.color} ${
            compact ? "h-8 w-8 p-1.5" : "h-10 w-10 p-2"
          }`}
        >
          <img
            src={tech.icon}
            alt={`${name} logo`}
            loading='lazy'
            decoding='async'
            className='h-full w-full object-contain'
          />
        </span>
      ) : (
        <span
          className={`flex items-center justify-center rounded-xl bg-gradient-to-br ${tech.color} ${
            compact ? "h-8 w-8 text-[11px]" : "h-10 w-10 text-xs"
          } font-bold text-primary`}
        >
          {tech.short}
        </span>
      )}
      <span className={`${compact ? "text-sm" : "text-base"} font-medium text-white`}>
        {name}
      </span>
    </div>
  );
};

export default TechBadge;
