# Branch & Fruits 홈페이지 — Cloudflare Pages 배포

이 폴더는 빌드 과정이 없는 정적 홈페이지입니다. GitHub 저장소에 폴더 안의 파일과 하위 폴더를 저장한 뒤 Cloudflare Pages와 연결하면 됩니다.

## Cloudflare Pages 연결

1. GitHub에 새 저장소를 만들고 이 폴더의 **내용물 전체**를 저장소 최상위(root)에 올립니다. ZIP 파일 자체를 저장소에 올리는 방식이 아닙니다.
2. Cloudflare 대시보드에서 **Workers & Pages → Create application → Pages → Connect to Git**으로 이동해 GitHub 저장소를 연결합니다.
3. 프레임워크는 **None**으로 설정합니다.
4. Build command는 비워 두고, Build output directory는 `.`로 설정합니다. Root directory도 기본값인 `/`를 사용합니다.
5. 배포 후 `*.pages.dev` 주소에서 먼저 확인합니다.

## 개인 도메인 연결

Pages 프로젝트에서 **Custom domains → Set up a custom domain**으로 도메인을 추가합니다.

- `branchandfruits.com` 같은 루트 도메인을 Cloudflare Pages에 직접 연결하려면 Cloudflare가 도메인의 DNS를 관리하도록 네임서버를 Cloudflare로 바꿔야 합니다.
- `www.branchandfruits.com` 같은 하위 도메인만 연결한다면, 현재 DNS 업체에 CNAME을 추가하는 방식으로 네임서버를 그대로 둘 수 있습니다. Pages 대시보드에서 도메인을 먼저 등록한 다음 안내된 CNAME을 설정합니다.

## 네이버웍스 메일 유지 주의

네임서버를 Cloudflare로 바꾸면 기존 DNS 레코드가 자동으로 모두 옮겨지는 것은 아닙니다. 변경 전에 가비아 DNS에 있는 네이버웍스 메일 관련 MX, TXT(SPF 및 도메인 소유 확인), CNAME/DKIM 레코드를 확인해 Cloudflare DNS에 먼저 옮겨야 합니다. 메일 레코드를 빠뜨리면 `hello@branchandfruits.com`의 수신·발신에 문제가 생길 수 있습니다.

도메인 등록 업체는 가비아에 그대로 둘 수 있습니다. 이 패키지에는 계정 비밀번호, FTP 정보, API 토큰이 포함되어 있지 않습니다.
