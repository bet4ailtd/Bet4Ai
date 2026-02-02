import { useLanguage, languages } from '@/contexts/LanguageContext';
import { Link } from 'react-router-dom';
import { ArrowLeft, ChevronDown } from 'lucide-react';
import { useState } from 'react';

export default function PrivacyPage() {
  const { language, setLanguage } = useLanguage();
  const [langOpen, setLangOpen] = useState(false);

  const content = {
    en: {
      title: 'Privacy Policy',
      lastUpdated: 'Last Updated: January 2025',
      sections: [
        {
          title: '1. Introduction',
          content: 'BET4AI ("we", "our", or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our website and Telegram bot service.',
        },
        {
          title: '2. Information We Collect',
          content: 'We may collect the following types of information: (a) Usage Data: We automatically collect certain information when you access our Service, including your IP address, browser type, operating system, referring URLs, pages viewed, and dates/times of visits; (b) Telegram Data: When you interact with our Telegram bot, we may receive your Telegram username, user ID, and message content; (c) Analytics Data: We use analytics services to understand how users interact with our Service.',
        },
        {
          title: '3. How We Use Your Information',
          content: 'We use the information we collect to: (a) Provide, operate, and maintain our Service; (b) Improve, personalize, and expand our Service; (c) Understand and analyze how you use our Service; (d) Develop new features and functionality; (e) Communicate with you, including responding to inquiries; (f) Monitor and analyze trends and usage; (g) Detect, prevent, and address technical issues.',
        },
        {
          title: '4. Cookies and Tracking Technologies',
          content: 'We may use cookies, web beacons, and similar tracking technologies to collect and store information about your usage of our Service. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, you may not be able to use some portions of our Service.',
        },
        {
          title: '5. Third-Party Analytics',
          content: 'We may use third-party analytics services (such as Google Analytics) to analyze usage patterns. These services may collect information about your use of the Service and report trends to us. They may use cookies and similar technologies. The information generated may be transmitted to and stored by these services.',
        },
        {
          title: '6. Data Sharing and Disclosure',
          content: 'We do not sell, trade, or rent your personal information to third parties. We may share information in the following circumstances: (a) With service providers who assist in operating our Service; (b) If required by law or legal process; (c) To protect our rights, privacy, safety, or property; (d) In connection with a merger, acquisition, or sale of assets.',
        },
        {
          title: '7. Data Security',
          content: 'We implement appropriate technical and organizational security measures to protect your information. However, no method of transmission over the Internet or electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your information, we cannot guarantee its absolute security.',
        },
        {
          title: '8. Data Retention',
          content: 'We retain your information only for as long as necessary to fulfill the purposes outlined in this Privacy Policy, unless a longer retention period is required by law. When information is no longer needed, we will delete or anonymize it.',
        },
        {
          title: '9. Children\'s Privacy',
          content: 'Our Service is not intended for individuals under 18 years of age. We do not knowingly collect personal information from children under 18. If we learn that we have collected personal information from a child under 18, we will take steps to delete such information.',
        },
        {
          title: '10. Your Rights',
          content: 'Depending on your location, you may have certain rights regarding your personal information, including: (a) The right to access your data; (b) The right to correct inaccurate data; (c) The right to delete your data; (d) The right to restrict processing; (e) The right to data portability. To exercise these rights, please contact us via Telegram.',
        },
        {
          title: '11. International Transfers',
          content: 'Your information may be transferred to and processed in countries other than your own. These countries may have different data protection laws. By using our Service, you consent to such transfers.',
        },
        {
          title: '12. Changes to This Policy',
          content: 'We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date. Your continued use of the Service after changes constitutes acceptance of the updated policy.',
        },
        {
          title: '13. Contact Us',
          content: 'If you have questions about this Privacy Policy or our practices, please contact us via Telegram: @Bet4Ai_Support',
        },
      ],
    },
    vi: {
      title: 'Chính sách Bảo mật',
      lastUpdated: 'Cập nhật lần cuối: Tháng 1 năm 2025',
      sections: [
        {
          title: '1. Giới thiệu',
          content: 'BET4AI ("chúng tôi", "của chúng tôi") cam kết bảo vệ quyền riêng tư của bạn. Chính sách Bảo mật này giải thích cách chúng tôi thu thập, sử dụng, tiết lộ và bảo vệ thông tin của bạn khi bạn sử dụng trang web và dịch vụ bot Telegram của chúng tôi.',
        },
        {
          title: '2. Thông tin Chúng tôi Thu thập',
          content: 'Chúng tôi có thể thu thập các loại thông tin sau: (a) Dữ liệu Sử dụng: Chúng tôi tự động thu thập một số thông tin khi bạn truy cập Dịch vụ, bao gồm địa chỉ IP, loại trình duyệt, hệ điều hành, URL giới thiệu, các trang đã xem và ngày/giờ truy cập; (b) Dữ liệu Telegram: Khi bạn tương tác với bot Telegram, chúng tôi có thể nhận được tên người dùng Telegram, ID người dùng và nội dung tin nhắn; (c) Dữ liệu Phân tích: Chúng tôi sử dụng dịch vụ phân tích để hiểu cách người dùng tương tác với Dịch vụ.',
        },
        {
          title: '3. Cách Chúng tôi Sử dụng Thông tin của Bạn',
          content: 'Chúng tôi sử dụng thông tin thu thập được để: (a) Cung cấp, vận hành và duy trì Dịch vụ; (b) Cải thiện, cá nhân hóa và mở rộng Dịch vụ; (c) Hiểu và phân tích cách bạn sử dụng Dịch vụ; (d) Phát triển các tính năng và chức năng mới; (e) Giao tiếp với bạn, bao gồm trả lời các thắc mắc; (f) Theo dõi và phân tích xu hướng và việc sử dụng.',
        },
        {
          title: '4. Cookie và Công nghệ Theo dõi',
          content: 'Chúng tôi có thể sử dụng cookie, web beacon và các công nghệ theo dõi tương tự để thu thập và lưu trữ thông tin về việc sử dụng Dịch vụ của bạn. Bạn có thể hướng dẫn trình duyệt từ chối tất cả cookie hoặc thông báo khi cookie được gửi. Tuy nhiên, nếu bạn không chấp nhận cookie, bạn có thể không sử dụng được một số phần của Dịch vụ.',
        },
        {
          title: '5. Phân tích của Bên thứ ba',
          content: 'Chúng tôi có thể sử dụng dịch vụ phân tích của bên thứ ba (như Google Analytics) để phân tích các mẫu sử dụng. Các dịch vụ này có thể thu thập thông tin về việc sử dụng Dịch vụ của bạn và báo cáo xu hướng cho chúng tôi.',
        },
        {
          title: '6. Chia sẻ và Tiết lộ Dữ liệu',
          content: 'Chúng tôi không bán, trao đổi hoặc cho thuê thông tin cá nhân của bạn cho bên thứ ba. Chúng tôi có thể chia sẻ thông tin trong các trường hợp sau: (a) Với nhà cung cấp dịch vụ hỗ trợ vận hành Dịch vụ; (b) Nếu luật pháp hoặc quy trình pháp lý yêu cầu; (c) Để bảo vệ quyền, quyền riêng tư, an toàn hoặc tài sản của chúng tôi.',
        },
        {
          title: '7. Bảo mật Dữ liệu',
          content: 'Chúng tôi thực hiện các biện pháp bảo mật kỹ thuật và tổ chức phù hợp để bảo vệ thông tin của bạn. Tuy nhiên, không có phương pháp truyền qua Internet hoặc lưu trữ điện tử nào an toàn 100%.',
        },
        {
          title: '8. Lưu giữ Dữ liệu',
          content: 'Chúng tôi chỉ lưu giữ thông tin của bạn trong thời gian cần thiết để thực hiện các mục đích được nêu trong Chính sách Bảo mật này, trừ khi luật pháp yêu cầu thời gian lưu giữ lâu hơn.',
        },
        {
          title: '9. Quyền riêng tư của Trẻ em',
          content: 'Dịch vụ của chúng tôi không dành cho những người dưới 18 tuổi. Chúng tôi không cố ý thu thập thông tin cá nhân từ trẻ em dưới 18 tuổi.',
        },
        {
          title: '10. Quyền của Bạn',
          content: 'Tùy thuộc vào vị trí của bạn, bạn có thể có một số quyền liên quan đến thông tin cá nhân, bao gồm: (a) Quyền truy cập dữ liệu; (b) Quyền sửa dữ liệu không chính xác; (c) Quyền xóa dữ liệu; (d) Quyền hạn chế xử lý; (e) Quyền di chuyển dữ liệu.',
        },
        {
          title: '11. Chuyển giao Quốc tế',
          content: 'Thông tin của bạn có thể được chuyển đến và xử lý tại các quốc gia khác. Các quốc gia này có thể có luật bảo vệ dữ liệu khác nhau. Bằng việc sử dụng Dịch vụ, bạn đồng ý với việc chuyển giao như vậy.',
        },
        {
          title: '12. Thay đổi Chính sách',
          content: 'Chúng tôi có thể cập nhật Chính sách Bảo mật này theo thời gian. Chúng tôi sẽ thông báo về bất kỳ thay đổi nào bằng cách đăng Chính sách Bảo mật mới trên trang này.',
        },
        {
          title: '13. Liên hệ',
          content: 'Nếu bạn có câu hỏi về Chính sách Bảo mật này, vui lòng liên hệ với chúng tôi qua Telegram: @Bet4Ai_Support',
        },
      ],
    },
    zh: {
      title: '隐私政策',
      lastUpdated: '最后更新：2025年1月',
      sections: [
        {
          title: '1. 简介',
          content: 'BET4AI（"我们"）致力于保护您的隐私。本隐私政策解释了当您使用我们的网站和Telegram机器人服务时，我们如何收集、使用、披露和保护您的信息。',
        },
        {
          title: '2. 我们收集的信息',
          content: '我们可能收集以下类型的信息：(a) 使用数据：当您访问我们的服务时，我们会自动收集某些信息，包括您的IP地址、浏览器类型、操作系统、引用URL、浏览的页面和访问日期/时间；(b) Telegram数据：当您与我们的Telegram机器人互动时，我们可能会收到您的Telegram用户名、用户ID和消息内容；(c) 分析数据：我们使用分析服务来了解用户如何与我们的服务互动。',
        },
        {
          title: '3. 我们如何使用您的信息',
          content: '我们使用收集的信息来：(a) 提供、运营和维护我们的服务；(b) 改进、个性化和扩展我们的服务；(c) 了解和分析您如何使用我们的服务；(d) 开发新功能；(e) 与您沟通，包括回复询问；(f) 监控和分析趋势和使用情况。',
        },
        {
          title: '4. Cookie和跟踪技术',
          content: '我们可能使用cookie、网络信标和类似的跟踪技术来收集和存储有关您使用我们服务的信息。您可以指示浏览器拒绝所有cookie或在发送cookie时发出提示。但是，如果您不接受cookie，您可能无法使用我们服务的某些部分。',
        },
        {
          title: '5. 第三方分析',
          content: '我们可能使用第三方分析服务（如Google Analytics）来分析使用模式。这些服务可能会收集有关您使用服务的信息并向我们报告趋势。',
        },
        {
          title: '6. 数据共享和披露',
          content: '我们不会出售、交易或出租您的个人信息给第三方。我们可能在以下情况下共享信息：(a) 与协助运营我们服务的服务提供商；(b) 如果法律或法律程序要求；(c) 为保护我们的权利、隐私、安全或财产。',
        },
        {
          title: '7. 数据安全',
          content: '我们实施适当的技术和组织安全措施来保护您的信息。但是，没有任何通过互联网传输或电子存储的方法是100%安全的。',
        },
        {
          title: '8. 数据保留',
          content: '我们仅在实现本隐私政策中概述的目的所需的时间内保留您的信息，除非法律要求更长的保留期。',
        },
        {
          title: '9. 儿童隐私',
          content: '我们的服务不面向18岁以下的个人。我们不会故意收集18岁以下儿童的个人信息。',
        },
        {
          title: '10. 您的权利',
          content: '根据您的位置，您可能拥有与您的个人信息相关的某些权利，包括：(a) 访问您的数据的权利；(b) 更正不准确数据的权利；(c) 删除您的数据的权利；(d) 限制处理的权利；(e) 数据可携性的权利。',
        },
        {
          title: '11. 国际传输',
          content: '您的信息可能被传输到您所在国家/地区以外的国家/地区并在那里处理。这些国家/地区可能有不同的数据保护法律。使用我们的服务即表示您同意此类传输。',
        },
        {
          title: '12. 政策变更',
          content: '我们可能会不时更新本隐私政策。我们将通过在此页面上发布新的隐私政策来通知您任何更改。',
        },
        {
          title: '13. 联系我们',
          content: '如果您对本隐私政策有任何疑问，请通过Telegram联系我们：@Bet4Ai_Support',
        },
      ],
    },
    ja: {
      title: 'プライバシーポリシー',
      lastUpdated: '最終更新：2025年1月',
      sections: [
        {
          title: '1. はじめに',
          content: 'BET4AI（「当社」）は、お客様のプライバシーを保護することに尽力しています。このプライバシーポリシーは、お客様が当社のウェブサイトおよびTelegramボットサービスを使用する際に、当社がどのように情報を収集、使用、開示、保護するかを説明します。',
        },
        {
          title: '2. 収集する情報',
          content: '当社は以下の種類の情報を収集する場合があります：(a) 使用データ：お客様が本サービスにアクセスする際、IPアドレス、ブラウザの種類、オペレーティングシステム、参照URL、閲覧したページ、訪問日時などの情報を自動的に収集します。(b) Telegramデータ：Telegramボットとやり取りする際、Telegramユーザー名、ユーザーID、メッセージ内容を受け取る場合があります。(c) 分析データ：ユーザーが本サービスとどのようにやり取りするかを理解するために分析サービスを使用します。',
        },
        {
          title: '3. 情報の使用方法',
          content: '収集した情報は以下の目的で使用します：(a) 本サービスの提供、運営、維持；(b) 本サービスの改善、カスタマイズ、拡張；(c) お客様が本サービスをどのように使用するかの理解と分析；(d) 新機能の開発；(e) お問い合わせへの対応を含むお客様とのコミュニケーション；(f) トレンドと使用状況の監視と分析。',
        },
        {
          title: '4. Cookieとトラッキング技術',
          content: '当社は、Cookie、ウェブビーコン、および同様のトラッキング技術を使用して、お客様の本サービス使用に関する情報を収集・保存する場合があります。ブラウザですべてのCookieを拒否するか、Cookieが送信される際に通知するよう設定できます。ただし、Cookieを受け入れない場合、本サービスの一部を使用できない場合があります。',
        },
        {
          title: '5. サードパーティ分析',
          content: '当社は、使用パターンを分析するためにサードパーティの分析サービス（Google Analyticsなど）を使用する場合があります。これらのサービスは、お客様の本サービス使用に関する情報を収集し、トレンドを報告する場合があります。',
        },
        {
          title: '6. データの共有と開示',
          content: '当社はお客様の個人情報を第三者に販売、取引、または貸与しません。以下の状況で情報を共有する場合があります：(a) 本サービスの運営を支援するサービスプロバイダーと；(b) 法律または法的手続きにより要求された場合；(c) 当社の権利、プライバシー、安全、または財産を保護するため。',
        },
        {
          title: '7. データセキュリティ',
          content: '当社は、お客様の情報を保護するために適切な技術的および組織的なセキュリティ対策を実施しています。ただし、インターネット経由の伝送方法や電子ストレージは100%安全ではありません。',
        },
        {
          title: '8. データ保持',
          content: '当社は、法律でより長い保持期間が必要とされない限り、このプライバシーポリシーに記載された目的を達成するために必要な期間のみ情報を保持します。',
        },
        {
          title: '9. 子供のプライバシー',
          content: '本サービスは18歳未満の個人を対象としていません。当社は18歳未満の子供から故意に個人情報を収集しません。',
        },
        {
          title: '10. お客様の権利',
          content: 'お客様の所在地に応じて、個人情報に関する特定の権利を有する場合があります：(a) データへのアクセス権；(b) 不正確なデータの訂正権；(c) データの削除権；(d) 処理の制限権；(e) データポータビリティ権。',
        },
        {
          title: '11. 国際転送',
          content: 'お客様の情報は、お客様の国以外の国に転送され、処理される場合があります。これらの国では、データ保護法が異なる場合があります。本サービスを使用することにより、そのような転送に同意したものとみなされます。',
        },
        {
          title: '12. ポリシーの変更',
          content: '当社は、このプライバシーポリシーを随時更新する場合があります。変更がある場合は、このページに新しいプライバシーポリシーを掲載することで通知します。',
        },
        {
          title: '13. お問い合わせ',
          content: 'このプライバシーポリシーに関するご質問は、Telegramでお問い合わせください：@Bet4Ai_Support',
        },
      ],
    },
    ko: {
      title: '개인정보 보호정책',
      lastUpdated: '최종 업데이트: 2025년 1월',
      sections: [
        {
          title: '1. 소개',
          content: 'BET4AI("당사")는 귀하의 개인정보를 보호하기 위해 최선을 다하고 있습니다. 이 개인정보 보호정책은 귀하가 당사의 웹사이트 및 Telegram 봇 서비스를 사용할 때 당사가 정보를 수집, 사용, 공개 및 보호하는 방법을 설명합니다.',
        },
        {
          title: '2. 수집하는 정보',
          content: '당사는 다음 유형의 정보를 수집할 수 있습니다: (a) 사용 데이터: 귀하가 서비스에 접근할 때 IP 주소, 브라우저 유형, 운영 체제, 참조 URL, 조회한 페이지, 방문 날짜/시간 등의 정보를 자동으로 수집합니다. (b) Telegram 데이터: Telegram 봇과 상호 작용할 때 귀하의 Telegram 사용자 이름, 사용자 ID, 메시지 내용을 받을 수 있습니다. (c) 분석 데이터: 사용자가 서비스와 상호 작용하는 방식을 이해하기 위해 분석 서비스를 사용합니다.',
        },
        {
          title: '3. 정보 사용 방법',
          content: '수집된 정보는 다음 목적으로 사용됩니다: (a) 서비스 제공, 운영 및 유지; (b) 서비스 개선, 개인화 및 확장; (c) 귀하가 서비스를 사용하는 방식 이해 및 분석; (d) 새로운 기능 개발; (e) 문의 응답을 포함한 귀하와의 커뮤니케이션; (f) 트렌드 및 사용 현황 모니터링 및 분석.',
        },
        {
          title: '4. 쿠키 및 추적 기술',
          content: '당사는 쿠키, 웹 비콘 및 유사한 추적 기술을 사용하여 귀하의 서비스 사용에 관한 정보를 수집하고 저장할 수 있습니다. 브라우저에서 모든 쿠키를 거부하거나 쿠키가 전송될 때 알리도록 설정할 수 있습니다. 그러나 쿠키를 수락하지 않으면 서비스의 일부를 사용하지 못할 수 있습니다.',
        },
        {
          title: '5. 제3자 분석',
          content: '당사는 사용 패턴을 분석하기 위해 제3자 분석 서비스(예: Google Analytics)를 사용할 수 있습니다. 이러한 서비스는 귀하의 서비스 사용에 관한 정보를 수집하고 트렌드를 보고할 수 있습니다.',
        },
        {
          title: '6. 데이터 공유 및 공개',
          content: '당사는 귀하의 개인 정보를 제3자에게 판매, 거래 또는 임대하지 않습니다. 다음 상황에서 정보를 공유할 수 있습니다: (a) 서비스 운영을 지원하는 서비스 제공업체와; (b) 법률 또는 법적 절차에 의해 요구되는 경우; (c) 당사의 권리, 개인정보, 안전 또는 재산을 보호하기 위해.',
        },
        {
          title: '7. 데이터 보안',
          content: '당사는 귀하의 정보를 보호하기 위해 적절한 기술적 및 조직적 보안 조치를 시행합니다. 그러나 인터넷을 통한 전송 방법이나 전자 저장은 100% 안전하지 않습니다.',
        },
        {
          title: '8. 데이터 보관',
          content: '당사는 법률에서 더 긴 보관 기간을 요구하지 않는 한, 이 개인정보 보호정책에 명시된 목적을 달성하는 데 필요한 기간 동안만 정보를 보관합니다.',
        },
        {
          title: '9. 아동 개인정보',
          content: '서비스는 18세 미만의 개인을 대상으로 하지 않습니다. 당사는 18세 미만의 아동으로부터 의도적으로 개인 정보를 수집하지 않습니다.',
        },
        {
          title: '10. 귀하의 권리',
          content: '귀하의 위치에 따라 개인 정보와 관련하여 특정 권리를 가질 수 있습니다: (a) 데이터 접근권; (b) 부정확한 데이터 수정권; (c) 데이터 삭제권; (d) 처리 제한권; (e) 데이터 이동권.',
        },
        {
          title: '11. 국제 전송',
          content: '귀하의 정보는 귀하의 국가가 아닌 다른 국가로 전송되어 처리될 수 있습니다. 이러한 국가는 다른 데이터 보호법을 가질 수 있습니다. 서비스를 사용함으로써 귀하는 그러한 전송에 동의합니다.',
        },
        {
          title: '12. 정책 변경',
          content: '당사는 때때로 이 개인정보 보호정책을 업데이트할 수 있습니다. 변경 사항이 있는 경우 이 페이지에 새로운 개인정보 보호정책을 게시하여 알려드립니다.',
        },
        {
          title: '13. 연락처',
          content: '이 개인정보 보호정책에 관한 질문이 있으시면 Telegram으로 문의하세요: @Bet4Ai_Support',
        },
      ],
    },
  };

  const currentContent = content[language as keyof typeof content] || content.en;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 glass-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Home</span>
            </Link>
            
            {/* Language Switcher */}
            <div className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                {languages.find(l => l.code === language)?.label}
                <ChevronDown className="w-4 h-4" />
              </button>
              {langOpen && (
                <div className="absolute top-full right-0 mt-2 py-2 w-32 glass-card rounded-lg shadow-lg">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code);
                        setLangOpen(false);
                      }}
                      className={`block w-full text-left px-4 py-2 text-sm transition-colors ${
                        language === lang.code
                          ? 'text-primary'
                          : 'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h1 className="text-4xl font-bold font-display mb-4">{currentContent.title}</h1>
            <p className="text-muted-foreground">{currentContent.lastUpdated}</p>
          </div>

          <div className="space-y-8">
            {currentContent.sections.map((section, index) => (
              <div key={index} className="glass-card rounded-xl p-6">
                <h2 className="text-xl font-semibold mb-4">{section.title}</h2>
                <p className="text-muted-foreground leading-relaxed">{section.content}</p>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="max-w-4xl mx-auto px-4 text-center text-sm text-muted-foreground">
          © 2025 BET4AI. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
