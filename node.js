const supabaseClient = supabase.createClient(
    "https://ngeisdfwgjjxfqfudbao.supabase.co",
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5nZWlzZGZ3Z2pqeGZxZnVkYmFvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQwMjUyOTUsImV4cCI6MjA4OTYwMTI5NX0.WFI260jfI--MTTwBcLSbc_wKJmHxyu6Wdq0-cEshTBs"
);

async function loadUser() {
    const { data: { user } } = await supabaseClient.auth.getUser();
    
    if (user) {
        const avatar = user.user_metadata.avatar_url;
        const name = user.user_metadata.full_name;

        if (avatar) {
            document.querySelector(".google_bubble").style.backgroundImage = `url(${avatar})`;
            document.querySelector(".google_bubble").style.backgroundSize = "cover";
            document.querySelector(".google_bubble").style.backgroundPosition = "center";
        }

        document.getElementById("user_name").textContent = name;
        document.querySelector(".google_bubble").title = name;
    }
}

loadUser();