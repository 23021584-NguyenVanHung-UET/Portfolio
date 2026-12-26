/* Trang chi tiết DramaTool. Số liệu lấy từ code, git và các tài liệu đo trong repo của dự án. */

type Bar = { label: string; value: string; share: number };

export type CaseStudy = {
  lang: string;
  title: string;
  description: string;
  back: string;
  lead: string;
  facts: { name: string; text: string }[];
  problem: { title: string; text: string[] };
  architecture: {
    title: string;
    text: string;
    clients: { name: string; text: string; link: string }[];
    server: string;
    layers: { name: string; text: string }[];
    stores: { name: string; text: string }[];
  };
  pipeline: { title: string; text: string; steps: { name: string; text: string }[] };
  state: { title: string; text: string[]; flow: { name: string; text: string }[]; stale: { name: string; text: string } };
  prompts: { title: string; text: string[]; bars: { name: string; rows: Bar[] }[] };
  measure: { title: string; text: string[]; rows: Bar[]; runs: { value: string; text: string }[] };
  money: { title: string; text: string[] };
  load: { title: string; text: string[]; bars: { name: string; rows: Bar[] }[] };
  quality: { title: string; text: string; numbers: { value: string; text: string }[] };
  closing: { title: string; text: string; action: string };
};

const vi: CaseStudy = {
  lang: "vi",
  title: "DramaTool Server — Hưng Nguyễn",
  description: "Server MCP đứng sau webapp làm phim ngắn AI nhiều tập: kiến trúc, dây chuyền từng bước, tối ưu prompt, đo và cắt bước thừa.",
  back: "Tất cả dự án",
  lead: "Server MCP đứng sau webapp làm phim ngắn AI nhiều tập. Người dùng làm phim cùng Claude hoặc ChatGPT của họ, còn server giữ dữ liệu, kiểm từng bước và điều phối việc tạo ảnh, video.",
  facts: [
    { name: "Nơi làm", text: "NestScale, thực tập tháng 10 đến tháng 12 năm 2026" },
    { name: "Phần việc", text: "Server, webapp và bộ 12 skill cho AI, qua 178 commit" },
    { name: "Công nghệ", text: "Python 3.12, FastAPI, MCP, PostgreSQL, SQLAlchemy, S3, React, TypeScript, Vite" },
  ],
  problem: {
    title: "Bài toán",
    text: [
      "Một bộ phim ngắn vài chục tập cần nhân vật, bối cảnh và mạch truyện nhất quán từ đầu đến cuối. Nếu chỉ trò chuyện với AI, mỗi lượt viết lại quên một chi tiết, và khi sửa kịch bản thì không ai biết prompt nào phía sau đã lỗi thời.",
      "Mình mô hình hóa cách đội làm phim đang làm thành một dây chuyền có đầu vào, đầu ra rõ ràng. Server không gọi mô hình ngôn ngữ nào. AI của người dùng nhận từng gói việc qua MCP và nộp kết quả lại, server quyết định kết quả đó có đạt hay không.",
    ],
  },
  architecture: {
    title: "Kiến trúc",
    text: "Một khối chia bốn tầng. Tầng core chỉ gồm hàm thuần, không biết database, web hay MCP. Bốn hợp đồng import-linter chặn mọi lời gọi sai tầng.",
    clients: [
      { name: "Claude hoặc ChatGPT", text: "Viết từng bước, chạy trên tài khoản của người dùng", link: "MCP có OAuth" },
      { name: "Webapp React", text: "Người dùng duyệt nội dung, chi phí và bấm tạo ảnh, video", link: "JSON API" },
    ],
    server: "DramaTool Server",
    layers: [
      { name: "adapters", text: "Tool MCP, API cho webapp, phiên đăng nhập" },
      { name: "app", text: "Giao việc, lưu bản nháp, chốt bản, phân quyền" },
      { name: "core", text: "Đồ thị bước, luật checker, cách tính trạng thái" },
      { name: "infra", text: "Database, kho file, nhà cung cấp ảnh và video" },
    ],
    stores: [
      { name: "PostgreSQL", text: "Mọi phiên bản tài liệu và hàng đợi việc" },
      { name: "Worker", text: "Gửi việc tạo video, theo dõi đến khi xong" },
      { name: "S3", text: "Ảnh, giọng và video đã tạo" },
    ],
  },
  pipeline: {
    title: "Từ truyện nguồn đến video",
    text: "Mỗi bước viết bằng AI có một skill hướng dẫn và một tool lưu có schema. Bước sau chỉ mở khi các bước nó cần đã được chốt.",
    steps: [
      { name: "Chia tập", text: "Cắt truyện nguồn thành các tập có mở đầu và điểm dừng." },
      { name: "Nền tảng đạo diễn", text: "Chốt phong cách kể và phong cách hình cho cả phim." },
      { name: "Kiểm kê Cảnh", text: "Ghi nơi chốn, người, đạo cụ và âm thanh của từng Cảnh trong nguồn." },
      { name: "Bảng tài sản", text: "Gom nhân vật, bối cảnh, đạo cụ và các biến thể theo tập." },
      { name: "Kịch bản và kế hoạch Shot", text: "Viết lời thoại, chỉ đạo tập và chia Cảnh thành các Shot." },
      { name: "Gom Short", text: "Ghép các Shot thành đoạn vừa với giới hạn của mô hình video." },
      { name: "Prompt video", text: "Viết prompt cho từng Short, tự chọn ảnh và giọng tham chiếu." },
      { name: "Tạo video", text: "Người có quyền bấm tạo, worker gửi việc và lấy video về." },
      { name: "Duyệt hình", text: "Soát video, sửa chỗ lỗi rồi xuất cả tập." },
    ],
  },
  state: {
    title: "Trạng thái luôn được tính ra, không lưu thành cờ",
    text: [
      "Khoảng 200 mã luật checker soát kết quả ngay khi AI lưu và trả về lỗi cụ thể: sai ở đâu, vì sao, sửa thế nào. AI tự sửa rồi nộp lại, người dùng không phải làm người soát lỗi vặt.",
      "Các phiên bản chỉ được thêm, không bị ghi đè. Mỗi bản chốt ghi lại nó dựa trên những bản nào. Khi kịch bản đổi, server so các bản đó rồi tự báo kế hoạch Shot và prompt phía sau đã lỗi thời, kèm lý do. Nếu phần bị đổi không phải phần tài liệu đó dùng tới thì nó vẫn còn hiệu lực.",
    ],
    flow: [
      { name: "none", text: "chưa có bản nào" },
      { name: "draft", text: "đã lưu, còn lỗi" },
      { name: "passed", text: "đạt checker" },
      { name: "adopted", text: "đã chốt" },
    ],
    stale: { name: "stale", text: "đầu vào đã đổi sau khi chốt" },
  },
  prompts: {
    title: "Viết lại bộ skill theo cách nạp khi cần",
    text: [
      "Bộ prompt cũ nạp tất cả vào đầu mỗi phiên. Mình tách thành 12 skill, mỗi skill chỉ giữ phần luôn cần, còn lại nằm trong tài liệu tham khảo để AI mở khi gặp đúng tình huống.",
      "Định dạng đầu ra chuyển vào schema của tool. Những luật máy kiểm được chuyển sang checker. Thông số kỹ thuật như thời lượng hay số ảnh lấy từ cấu hình của mô hình video, không viết cứng trong prompt.",
    ],
    bars: [
      { name: "Skill đạo diễn, số ký tự luôn nạp", rows: [{ label: "Trước", value: "250.540", share: 100 }, { label: "Sau", value: "11.681", share: 4.7 }] },
      { name: "Skill viết prompt video, số ký tự luôn nạp", rows: [{ label: "Trước", value: "108.466", share: 100 }, { label: "Sau", value: "11.929", share: 11 }] },
    ],
  },
  measure: {
    title: "Đo trước, rồi mới cắt",
    text: [
      "Server ghi thời gian và dung lượng của mọi lời gọi tool, nên mỗi lượt chạy thật là một lần đo. Số liệu cho thấy bước storyboard và bước chọn tài sản theo tập chủ yếu viết lại thứ đã có trong kế hoạch Shot. Bỏ hai bước này, prompt vẫn đạt checker.",
      "Khi sửa, AI chỉ gửi phần thay đổi thay vì viết lại cả Cảnh.",
    ],
    rows: [
      { label: "Trước", value: "28–32 phút", share: 100 },
      { label: "Sau", value: "4–9 phút", share: 27 },
    ],
    runs: [
      { value: "16 phút", text: "AI làm xong phần chung của một phim 30 tập" },
      { value: "13 phút", text: "AI làm việc cho mỗi tập, ở các tập 2 đến 4" },
      { value: "30 phút", text: "từ kịch bản đến đủ video của một tập, khi đã có tạo hình" },
    ],
  },
  money: {
    title: "AI không tự tiêu tiền",
    text: [
      "Không có tool MCP nào tạo video. Việc đó chỉ bắt đầu khi người có quyền chi bấm trên webapp.",
      "Hàng đợi giữ số việc đang chạy dưới hạn mức của nhà cung cấp và ưu tiên team đang chạy ít việc nhất, nên một team tạo hàng loạt không chiếm hết lượt của cả hệ thống.",
      "Nếu máy dừng đúng lúc đang gửi một việc, server báo hỏng thay vì gửi lại, để không trả tiền hai lần cho cùng một video.",
      "Video xong được chép ngay sang S3, vì link của nhà cung cấp có hạn.",
    ],
  },
  load: {
    title: "Nút thắt là webapp, không phải AI",
    text: [
      "Đo tải cho thấy một phiên AI chỉ dùng khoảng 2% sức của một tiến trình. Phần nặng là webapp hỏi lại mỗi 5 giây và tính lại cả dự án dù không có gì đổi.",
      "Mình giữ link ảnh ổn định để trình duyệt không tải lại, dùng ảnh thu nhỏ trong ô, rồi thêm ETag để server trả 304 khi dự án chưa đổi. Ở mức 8 người cùng hỏi, 95% lượt trả lời trong 37 ms.",
    ],
    bars: [
      { name: "Lượt mỗi giây khi dự án không đổi, 8 người cùng hỏi", rows: [{ label: "Trước", value: "19", share: 6 }, { label: "Sau", value: "322", share: 100 }] },
      { name: "Dung lượng ảnh trong ô, trung bình", rows: [{ label: "Trước", value: "2,4 MB", share: 100 }, { label: "Sau", value: "35 KB", share: 1.5 }] },
    ],
  },
  quality: {
    title: "Kiểm thử",
    text: "Test đi từ hàm thuần trong core đến luồng đầu-cuối qua HTTP. Webapp có bộ test riêng bằng Vitest.",
    numbers: [
      { value: "731", text: "hàm test pytest" },
      { value: "32", text: "migration Alembic" },
      { value: "4", text: "hợp đồng kiến trúc import-linter" },
    ],
  },
  closing: {
    title: "Muốn nghe kỹ hơn?",
    text: "Đây là sản phẩm nội bộ của NestScale nên mã nguồn không công khai. Mình sẵn sàng trao đổi về kiến trúc và cách triển khai khi phỏng vấn.",
    action: "Liên hệ mình",
  },
};

const en: CaseStudy = {
  lang: "en",
  title: "DramaTool Server — Hưng Nguyễn",
  description: "The MCP server behind a web app for multi-episode AI short films: architecture, step pipeline, prompt optimization, and measuring before cutting.",
  back: "All projects",
  lead: "The MCP server behind a web app for multi-episode AI short films. People make films with their own Claude or ChatGPT while the server owns the data, checks every step and orchestrates image and video generation.",
  facts: [
    { name: "Where", text: "NestScale, internship from October to December 2026" },
    { name: "My part", text: "The server, the web app and 12 AI skills, across 178 commits" },
    { name: "Stack", text: "Python 3.12, FastAPI, MCP, PostgreSQL, SQLAlchemy, S3, React, TypeScript, Vite" },
  ],
  problem: {
    title: "The problem",
    text: [
      "A short film with dozens of episodes needs characters, settings and a storyline that stay consistent from start to finish. In a plain chat with an AI, each rewrite forgets a detail, and when the screenplay changes nobody knows which prompts further down are out of date.",
      "I modelled how the film team already works as a pipeline with explicit inputs and outputs. The server never calls a language model. The user’s AI receives each task over MCP and hands back the result, and the server decides whether it passes.",
    ],
  },
  architecture: {
    title: "Architecture",
    text: "One codebase split into four layers. The core layer is pure functions that know nothing about the database, the web or MCP. Four import-linter contracts block any call across the wrong layer.",
    clients: [
      { name: "Claude or ChatGPT", text: "Writes each step, on the user’s own account", link: "MCP with OAuth" },
      { name: "React web app", text: "People approve content and cost, and start image and video generation", link: "JSON API" },
    ],
    server: "DramaTool Server",
    layers: [
      { name: "adapters", text: "MCP tools, web app API, sign-in sessions" },
      { name: "app", text: "Handing out tasks, saving drafts, adopting, permissions" },
      { name: "core", text: "Step graph, checker rules, state calculation" },
      { name: "infra", text: "Database, file storage, image and video providers" },
    ],
    stores: [
      { name: "PostgreSQL", text: "Every document revision and the job queue" },
      { name: "Worker", text: "Submits video jobs and follows them to the end" },
      { name: "S3", text: "Generated images, voices and videos" },
    ],
  },
  pipeline: {
    title: "From source story to video",
    text: "Each AI-written step has a skill that guides it and a save tool with a schema. A step opens only once the steps it depends on have been adopted.",
    steps: [
      { name: "Episode split", text: "Cut the source story into episodes with an opening and a stopping point." },
      { name: "Series direction", text: "Settle the storytelling and visual style for the whole film." },
      { name: "Scene inventory", text: "Record the place, people, props and sound of every scene in the source." },
      { name: "Asset sheet", text: "Gather characters, settings, props and their variants by episode." },
      { name: "Screenplay and shot plan", text: "Write dialogue, direct the episode and break scenes into shots." },
      { name: "Short grouping", text: "Combine shots into clips that fit the video model’s limits." },
      { name: "Video prompts", text: "Write a prompt per short, choosing reference images and voices." },
      { name: "Video generation", text: "An authorized person starts it; the worker submits jobs and collects videos." },
      { name: "Visual review", text: "Check the videos, fix problems and export the episode." },
    ],
  },
  state: {
    title: "State is always computed, never stored as a flag",
    text: [
      "About 200 checker rule codes validate output the moment the AI saves and return specific errors: where, why and how to fix it. The AI corrects itself and submits again, so people don’t have to hunt for small mistakes.",
      "Revisions are only added, never overwritten. Each adopted revision records which ones it was based on. When a screenplay changes, the server compares them and reports that the shot plan and prompts behind it are stale, with a reason. If the changed part isn’t one a document uses, that document stays valid.",
    ],
    flow: [
      { name: "none", text: "nothing saved yet" },
      { name: "draft", text: "saved, has errors" },
      { name: "passed", text: "passes the checker" },
      { name: "adopted", text: "approved" },
    ],
    stale: { name: "stale", text: "an input changed after approval" },
  },
  prompts: {
    title: "Rewriting the skills to load on demand",
    text: [
      "The old prompts loaded everything at the start of each session. I split them into 12 skills that keep only what is always needed; the rest sits in reference files the AI opens when the situation calls for it.",
      "Output formats moved into tool schemas. Rules a machine can check moved into the checker. Technical limits such as duration or image count come from the video model’s profile instead of being hard-coded in prompts.",
    ],
    bars: [
      { name: "Director skill, characters always loaded", rows: [{ label: "Before", value: "250,540", share: 100 }, { label: "After", value: "11,681", share: 4.7 }] },
      { name: "Video prompt skill, characters always loaded", rows: [{ label: "Before", value: "108,466", share: 100 }, { label: "After", value: "11,929", share: 11 }] },
    ],
  },
  measure: {
    title: "Measure first, then cut",
    text: [
      "The server logs the time and size of every tool call, so each real run is a measurement. The numbers showed that the storyboard and per-episode asset steps mostly rewrote what the shot plan already contained. With both removed, prompts still pass the checker.",
      "When fixing something, the AI sends only what changed instead of rewriting the whole scene.",
    ],
    rows: [
      { label: "Before", value: "28–32 min", share: 100 },
      { label: "After", value: "4–9 min", share: 27 },
    ],
    runs: [
      { value: "16 min", text: "of AI work for the film-wide steps of a 30-episode film" },
      { value: "13 min", text: "of AI work per episode, for episodes 2 to 4" },
      { value: "30 min", text: "from screenplay to all videos of an episode, once visuals were ready" },
    ],
  },
  money: {
    title: "The AI never spends money",
    text: [
      "No MCP tool generates video. It starts only when someone with spending rights presses the button in the web app.",
      "The queue keeps running jobs under the provider’s limit and serves the team with the fewest running jobs first, so one team’s bulk run can’t take every slot.",
      "If the machine stops while a job is being submitted, the server marks it failed instead of resending, so the same video is never paid for twice.",
      "Finished videos are copied straight to S3, because the provider’s links expire.",
    ],
  },
  load: {
    title: "The bottleneck was the web app, not the AI",
    text: [
      "Load tests showed one AI session uses about 2% of a single process. The heavy part was the web app polling every 5 seconds and recomputing the whole project even when nothing had changed.",
      "I kept image links stable so browsers stop re-downloading them, used thumbnails in the grid, then added ETag so the server answers 304 while a project is unchanged. With 8 concurrent clients, 95% of responses take 37 ms or less.",
    ],
    bars: [
      { name: "Requests per second on an unchanged project, 8 concurrent clients", rows: [{ label: "Before", value: "19", share: 6 }, { label: "After", value: "322", share: 100 }] },
      { name: "Average image size in the grid", rows: [{ label: "Before", value: "2.4 MB", share: 100 }, { label: "After", value: "35 KB", share: 1.5 }] },
    ],
  },
  quality: {
    title: "Testing",
    text: "Tests run from pure functions in the core up to end-to-end flows over HTTP. The web app has its own Vitest suite.",
    numbers: [
      { value: "731", text: "pytest test functions" },
      { value: "32", text: "Alembic migrations" },
      { value: "4", text: "import-linter architecture contracts" },
    ],
  },
  closing: {
    title: "Want to hear more?",
    text: "This is an internal NestScale product, so the source code is private. I’m happy to walk through the architecture and implementation in an interview.",
    action: "Contact me",
  },
};

export const dramatool = { vi, en };
