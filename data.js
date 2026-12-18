/* Original study notes based on the supplied OS 1 handout. No laboratory instructions. */
'use strict';
const TOPICS = [
 {id:1,title:'Introduction to Operating Systems',short:'OS foundations',chapter:'Ch. 1 · §§1.1, 1.4, 1.5',pages:'4–7',ar:'مقدمة إلى أنظمة التشغيل',group:'Foundations',desc:'User vs. system view, interrupts, protection and resource management.'},
 {id:2,title:'Operating-System Structure',short:'OS structure',chapter:'Ch. 2 · §§2.7–2.8',pages:'8–10',ar:'بنية نظام التشغيل',group:'Foundations',desc:'Design goals, mechanisms, policies and kernel architectures.'},
 {id:3,title:'Operating-System Services',short:'OS services',chapter:'Ch. 2 · §§2.1–2.2',pages:'11–13',ar:'خدمات نظام التشغيل',group:'Foundations',desc:'User and system services, interfaces, protection and security.'},
 {id:4,title:'System Calls, Services & Linking',short:'System calls',chapter:'Ch. 2 · §§2.3–2.5',pages:'14–16',ar:'نداءات النظام والخدمات والربط',group:'Foundations',desc:'API-to-kernel flow, call categories, linker and loader.'},
 {id:5,title:'CPU Scheduling',short:'CPU scheduling',chapter:'Ch. 5 · §5.1, §5.3 overview',pages:'17–19',ar:'جدولة المعالج',group:'Scheduling',desc:'CPU–I/O bursts, scheduler and decisions about preemption.'},
 {id:6,title:'Dispatcher & Scheduling Criteria',short:'Scheduling criteria',chapter:'Ch. 5 · §§5.1.4, 5.2',pages:'19–21',ar:'الموزع ومعايير الجدولة',group:'Scheduling',desc:'CPU utilization, throughput, turnaround, waiting and response time.'},
 {id:7,title:'First-Come, First-Served (FCFS)',short:'FCFS',chapter:'Ch. 5 · §5.3.1',pages:'22–23',ar:'الأسبق وصولاً يُخدم أولاً',group:'Scheduling',desc:'FIFO execution, nonpreemptive scheduling and convoy effect.'},
 {id:8,title:'Shortest-Job-First (SJF / SRTF)',short:'SJF / SRTF',chapter:'Ch. 5 · §5.3.2',pages:'24–25',ar:'أقصر مهمة أولاً',group:'Scheduling',desc:'Shortest next burst, remaining time, prediction and starvation.'},
 {id:9,title:'Round-Robin Scheduling',short:'Round Robin',chapter:'Ch. 5 · §5.3.3',pages:'26–27',ar:'الجدولة الدورية',group:'Scheduling',desc:'Time quantum, circular queue and context-switch trade-offs.'},
 {id:11,title:'Priority Scheduling',short:'Priority',chapter:'Ch. 5 · §5.3.4',pages:'29–30',ar:'الجدولة حسب الأولوية',group:'Scheduling',desc:'Priority conventions, preemption, starvation and aging.'},
 {id:12,title:'Main Memory',short:'Main memory',chapter:'Ch. 9 · §§9.1–9.5',pages:'31–35',ar:'الذاكرة الرئيسية',group:'Memory',desc:'Allocation, fragmentation, paging, TLB, page tables and swapping.'},
 {id:13,title:'Address Binding & Segmentation',short:'Binding & segmentation',chapter:'Ch. 9 · §§9.1.2, 9.2, 9.6.1.1',pages:'36–38',ar:'ربط العناوين والتقسيم',group:'Memory',desc:'Binding stages, fragmentation and IA-32 descriptor translation.'},
 {id:14,title:'Process Synchronization',short:'Synchronization',chapter:'Ch. 6 · §§6.1–6.6',pages:'39–42',ar:'مزامنة العمليات',group:'Synchronization',desc:'Race conditions, critical sections, Peterson, hardware, mutexes and semaphores.'}
];
const CONCEPTS = [];
function c(w,p,term,en,ar,ex,trap='') { CONCEPTS.push({id:`w${w}-${CONCEPTS.filter(x=>x.w===w).length+1}`,w,p,term,en,ar,ex,trap}); }
// Week 1 — OS foundations
c(1,4,'Operating system','A software layer that manages hardware resources and gives applications an execution environment.','طبقة برمجية تدير موارد العتاد وتوفر بيئة لتنفيذ التطبيقات.','The OS sits between programs and hardware; it coordinates access rather than forcing every application to control hardware directly.');
c(1,4,'Computer-system components','Hardware, operating system, application programs and users form the four major components of a computer system.','يتكون النظام الحاسوبي من أربعة أجزاء رئيسية: العتاد، نظام التشغيل، البرامج التطبيقية، والمستخدمون.','Hardware supplies resources; the OS controls them; applications use them; users request work.','Do not confuse the four components with the kernel alone.');
c(1,4,'Resource allocator','The role that distributes processor time, memory, storage and I/O devices among competing requests.','دور نظام التشغيل في توزيع وقت المعالج والذاكرة والتخزين وأجهزة الإدخال والإخراج بين الطلبات المتنافسة.','The system must decide who receives limited resources, balancing efficiency and fairness.');
c(1,5,'Control program','The role that supervises execution and I/O operations, responds to errors and helps prevent improper use.','دور الإشراف على تنفيذ البرامج وعمليات الإدخال والإخراج والاستجابة للأخطاء ومنع سوء الاستخدام.','Allocation answers who gets a resource; control answers how execution is supervised safely.');
c(1,5,'User view','The perspective that emphasizes convenience and responsiveness on personal systems, energy and touch on mobile devices, and limited interaction on embedded systems.','منظور المستخدم يركز على السهولة والاستجابة في الحاسوب الشخصي، والطاقة واللمس في الهاتف، والتفاعل المحدود في الأنظمة المضمنة.','Different environments need different priorities. Shared servers also emphasize efficient and fair resource use.');
c(1,5,'Kernel','The core operating-system program that remains active while the computer operates.','الجزء الأساسي من نظام التشغيل الذي يبقى فعالاً طوال عمل الحاسوب.','The kernel implements privileged management; a shell, GUI or utility is not necessarily part of it.');
c(1,4,'Hardware interrupt','A hardware-generated event that transfers control to operating-system handling code.','حدث يولده العتاد وينقل التحكم إلى شيفرة معالجة نظام التشغيل.','For example, an I/O device can notify the system when an operation completes.');
c(1,4,'Trap or exception','A software-generated event that transfers control to the operating system for a request or exceptional condition.','حدث يولده البرنامج وينقل التحكم إلى النظام نتيجة طلب خدمة أو حالة استثنائية.','The OS handles events such as protected service requests or errors; distinguish these from hardware interrupts.');
c(1,5,'Multiprogramming','Keeping several jobs available in memory so another can use the CPU when the current job waits.','إبقاء عدة مهام في الذاكرة حتى يستعمل المعالج مهمة أخرى عندما تنتظر المهمة الحالية.','When a job blocks for I/O, a ready job can run, reducing CPU idle time.','Main goal: CPU utilization.');
c(1,5,'Multitasking (time sharing)','Rapidly switching CPU execution among processes to support interactive responsiveness.','التبديل السريع لتنفيذ العمليات على المعالج لتوفير استجابة تفاعلية.','Time sharing extends multiprogramming through frequent scheduling and protection.','Time sharing emphasizes responsiveness, not only keeping CPU busy.');
c(1,5,'Mode bit','A hardware indicator that distinguishes ordinary application execution from privileged OS execution.','مؤشر عتادي يميز تنفيذ التطبيقات العادية عن تنفيذ شيفرة نظام التشغيل ذات الامتيازات.','Dual-mode operation separates user mode and kernel mode so the CPU can enforce privilege rules.');
c(1,6,'Privileged instruction','An instruction that affects protected resources or system-wide state and can execute only in kernel mode.','تعليمة تؤثر في الموارد المحمية أو حالة النظام العامة ولا تنفذ إلا في وضع النواة.','A user application requests such work via a controlled OS interface rather than issuing the privileged instruction itself.');
c(1,6,'Timer','A hardware mechanism that interrupts the CPU after an interval so the operating system can regain control.','آلية عتادية تقاطع المعالج بعد مدة محددة ليتمكن نظام التشغيل من استعادة التحكم.','It prevents a user program from holding the processor indefinitely and makes preemptive scheduling possible.');
c(1,6,'Process management','Creating and deleting processes, scheduling CPU execution, and supporting synchronization and communication.','إنشاء العمليات وحذفها وجدولتها على المعالج وتوفير آليات المزامنة والاتصال.','The OS coordinates cooperating or competing processes throughout their lifetimes.');
c(1,6,'Memory management','Tracking memory use, deciding what stays in memory, and allocating or releasing memory space.','تتبع استخدام الذاكرة وتحديد ما يبقى فيها وتخصيص المساحة أو تحريرها.','This service manages active instructions and data, distinct from persistent file organization.');
c(1,6,'File-system management','Organizing persistent information into files and directories and controlling file operations and protection.','تنظيم المعلومات الدائمة في ملفات ومجلدات والتحكم في عمليات الملفات وحمايتها.','It provides a logical abstraction for stored data instead of exposing raw device blocks.');
c(1,6,'Mass-storage management','Managing free storage space, storage allocation and device scheduling for persistent data.','إدارة مساحة التخزين الحرة وتخصيص التخزين وجدولة أجهزة تخزين البيانات الدائمة.','It concerns secondary storage rather than the logical file namespace or RAM allocation.');
c(1,6,'Cache management','Keeping copies of information in faster storage and maintaining consistency among copies.','الاحتفاظ بنسخ من المعلومات في تخزين أسرع والمحافظة على اتساق النسخ.','Caching speeds repeated access; consistency matters when the same data exists at several levels.');
c(1,6,'I/O subsystem','A layer that abstracts device-specific behavior through buffering, caching, spooling, a general driver interface and device drivers.','طبقة تخفي تفاصيل الأجهزة عبر التخزين المؤقت والتخزين المخبئي والصفوف الوسيطة وواجهة التعريفات العامة وتعريفات الأجهزة.','Applications can access varied devices through common services. The specific driver knows the peculiarities of its own device.');
c(1,6,'Device driver','Device-specific software that understands the details of the hardware to which it is assigned.','برنامج خاص بالجهاز يعرف تفاصيل العتاد المسؤول عنه.','The driver translates general I/O requests into operations suitable for its particular device.');
// Week 2 — structure
c(2,8,'User design goals','Convenience, reliability, safety, responsiveness and speed from the user perspective.','سهولة الاستخدام والموثوقية والسلامة وسرعة الاستجابة من منظور المستخدم.','These goals describe the experience users want, not the internal maintainability of OS implementation.');
c(2,9,'System design goals','Maintainability, flexibility, correctness, efficiency and ease of implementation from the designer perspective.','قابلية الصيانة والمرونة والصحة والكفاءة وسهولة التنفيذ من منظور المصمم.','A designer balances these internal engineering goals with the needs of users.');
c(2,9,'Mechanism','The implementation that determines how an operation is performed.','الآلية التي تحدد كيفية تنفيذ عملية ما.','A context-switch procedure or timer interrupt implementation is a mechanism.','HOW, not WHAT.');
c(2,9,'Policy','The rule that determines which decision should be made or what should be done.','القاعدة التي تحدد القرار الواجب اتخاذه أو ما الذي ينبغي فعله.','Choosing the next process is a policy. Separating it from context-switch mechanisms lets the choice change without rewriting the transfer.','WHAT, not HOW.');
c(2,9,'Implementation language','Most OS code uses higher-level languages such as C or C++, with small hardware-specific portions possibly in assembly.','تكتب معظم شيفرة النظام بلغات مثل C وC++، وقد تستخدم التجميع للأجزاء المرتبطة مباشرة بالعتاد.','Higher-level code improves portability and maintenance; low-level code is useful for direct hardware control.');
c(2,9,'Monolithic kernel','Most OS services run together in one privileged kernel address space.','تعمل معظم خدمات النظام معاً في فضاء عناوين واحد داخل النواة ذات الامتيازات.','Direct procedure calls can be efficient, but poor isolation means a component fault may affect much of the kernel.');
c(2,9,'Layered approach','Operating-system components are ordered in layers that use services from below and provide services upward.','ترتب مكونات نظام التشغيل في طبقات تستعمل خدمات الطبقات الأدنى وتوفر خدمات للأعلى.','Clear interfaces aid debugging, but strict layering can limit design flexibility or performance.');
c(2,9,'Microkernel','Only essential mechanisms remain in kernel space, while other services may operate in user space.','تبقى الآليات الأساسية فقط في فضاء النواة، بينما تعمل خدمات أخرى في فضاء المستخدم.','Moving services out of the kernel improves isolation and extensibility, but extra communication and switching can cost performance.');
c(2,9,'Loadable kernel module','A component that can be dynamically inserted into or removed from the kernel.','مكون يمكن تحميله إلى النواة أو إزالته منها بصورة ديناميكية.','Modules combine flexibility with kernel-level execution efficiency; they are not automatically user-space services.');
c(2,9,'Hybrid system','A design combining structural ideas from monolithic, modular, layered or microkernel systems.','تصميم يجمع أفكاراً من البنى الأحادية والوحداتية والطبقية والنواة المصغرة.','Practical operating systems combine designs to balance compatibility, performance, security and maintenance.');
// Week 3 — services
c(3,11,'User-oriented services','Services for convenient execution: user interfaces, program execution, I/O, file manipulation, communication and error detection.','خدمات لتسهيل التنفيذ: واجهة المستخدم، تشغيل البرامج، الإدخال والإخراج، معالجة الملفات، الاتصال واكتشاف الأخطاء.','These are categorized separately from allocation, accounting, protection and security in the handout.');
c(3,11,'System-oriented services','Resource allocation, accounting, protection and security services that support efficient and controlled system operation.','تخصيص الموارد والمحاسبة والحماية والأمن لدعم تشغيل النظام بكفاءة وتحكم.','They manage the system as a whole while user-oriented services make work convenient.');
c(3,11,'User interface','A way for a user to request work from the system, such as command-line, graphical or touch interaction.','وسيلة تسمح للمستخدم بطلب العمل من النظام، مثل سطر الأوامر والواجهة الرسومية أو اللمس.','The interface relies on OS services and system calls but is not the privileged kernel itself.');
c(3,11,'Program execution','Loading a program into memory, starting it, handling normal or abnormal termination and returning status.','تحميل البرنامج إلى الذاكرة وبدء تنفيذه ومعالجة انتهائه الطبيعي أو غير الطبيعي وإرجاع الحالة.','Execution service covers the program lifecycle from loading to finishing.');
c(3,11,'I/O operations','Providing standardized, controlled access to files and devices while hiding hardware-specific details.','توفير وصول موحد ومتحكم به إلى الملفات والأجهزة مع إخفاء تفاصيل العتاد.','Applications request reading, writing or other I/O without needing device-specific instructions.');
c(3,11,'File-system manipulation','Creating, deleting, opening, closing, reading, writing and searching files or directories, including access control.','إنشاء الملفات والمجلدات وحذفها وفتحها وإغلاقها وقراءتها وكتابتها والبحث فيها وضبط الوصول.','The OS manages structured stored information and related permissions.');
c(3,11,'Communications','Exchanging information between processes on one computer or across a network using shared memory or message passing.','تبادل المعلومات بين العمليات على حاسوب واحد أو عبر شبكة باستعمال الذاكرة المشتركة أو تمرير الرسائل.','Shared memory gives processes a common region; message passing exchanges messages through communication mechanisms.');
c(3,11,'Error detection','Monitoring CPU, memory, storage, devices and user programs for failures and responding appropriately.','مراقبة المعالج والذاكرة والتخزين والأجهزة وبرامج المستخدم بحثاً عن الأخطاء والاستجابة لها.','Detecting errors helps preserve correct operation when something goes wrong.');
c(3,11,'Resource allocation','Assigning CPU cycles, memory, files or I/O devices among concurrent processes or users.','توزيع دورات المعالج والذاكرة والملفات وأجهزة الإدخال والإخراج بين العمليات أو المستخدمين المتزامنين.','It decides resource assignment; accounting instead records usage.');
c(3,12,'Accounting','Recording resource consumption to support statistics, billing, quotas and performance analysis.','تسجيل استهلاك الموارد لدعم الإحصاءات والفوترة والحصص وتحليل الأداء.','It tracks usage rather than choosing which process receives a resource.');
c(3,12,'Protection','Controlling what resources and operations a process or user is allowed to access.','التحكم بالموارد والعمليات التي يسمح للعملية أو المستخدم بالوصول إليها.','Protection regulates authorized access between users and processes.');
c(3,12,'Security','Authenticating users and defending system resources against unauthorized access.','التحقق من هوية المستخدمين والدفاع عن موارد النظام ضد الوصول غير المصرح به.','Security and protection are related, but security encompasses defending the system and identity verification.');
c(3,12,'Command interpreter (shell)','An interface that accepts textual commands and executes built-ins or finds and runs separate programs.','واجهة تستقبل الأوامر النصية وتنفذ الأوامر المضمنة أو تعثر على برامج منفصلة وتشغلها.','A shell is an interaction layer; some commands are internal while others invoke executables.');
c(3,12,'GUI','An interface using windows, icons, menus and pointing-based interaction.','واجهة تستعمل النوافذ والأيقونات والقوائم والتفاعل بالمؤشر.','A GUI uses operating-system services but should not be mistaken for the kernel.');
c(3,12,'Touch-screen interface','An interaction style using gestures and on-screen input, common on mobile systems.','أسلوب تفاعل يستعمل الإيماءات والإدخال عبر الشاشة، شائع في الأنظمة المحمولة.','Several interface styles can coexist; command lines are especially useful for scripting and repetitive administration.');
// Week 4 — calls and linking
c(4,14,'System call','A controlled programming interface by which a program requests a kernel service.','واجهة برمجية متحكم بها يطلب البرنامج من خلالها خدمة من النواة.','A system call transfers a request into privileged OS handling. An OS service is the function provided, not the request interface.');
c(4,15,'API','A set of functions applications call that hides many system-call details and can improve portability.','مجموعة دوال تستدعيها التطبيقات وتخفي تفاصيل نداءات النظام ويمكن أن تحسن قابلية النقل.','Windows API, POSIX and Java APIs are examples. An API function may be mapped to a system call by a library.');
c(4,15,'System-call interface','Run-time support that maps requests to kernel calls, arranges parameters, transfers control and returns results or errors.','دعم وقت التشغيل الذي يربط الطلبات بنداءات النواة ويهيئ المعاملات وينقل التحكم ويعيد النتائج أو الأخطاء.','Application → API/library → system-call interface → kernel service → return status.');
c(4,15,'Parameter passing','System-call arguments may be placed in registers, a memory block with its address provided, or the stack.','يمكن وضع معاملات نداءات النظام في السجلات أو كتلة ذاكرة يمرر عنوانها أو المكدس.','All three techniques are possible; a memory block can carry many parameters through one address.');
c(4,15,'System-call sequence','A high-level operation can require multiple calls, for example opening, reading, writing and closing files during a copy.','قد تتطلب عملية عالية المستوى عدة نداءات، مثل فتح الملفات وقراءتها وكتابتها وإغلاقها عند النسخ.','The convenience of an API hides the multiple controlled operations required to complete a task.');
c(4,15,'Process-control calls','Creating or terminating processes, loading and running programs, waiting and getting or setting process attributes.','إنشاء العمليات أو إنهاؤها وتحميل البرامج وتشغيلها والانتظار وقراءة خصائص العمليات أو تعديلها.','This category concerns processes and execution state.');
c(4,15,'File-management calls','Creating, deleting, opening, closing, reading, writing and repositioning files or examining their attributes.','إنشاء الملفات وحذفها وفتحها وإغلاقها وقراءتها وكتابتها وإعادة تحديد موقع القراءة أو خصائصها.','These calls manipulate file objects, not the lifecycle of processes.');
c(4,15,'Device-management calls','Requesting or releasing devices, reading or writing them and changing or querying device attributes.','طلب الأجهزة أو تحريرها والقراءة منها أو الكتابة إليها والاستعلام عن خصائصها أو تغييرها.','Device calls concern controlled access to I/O hardware.');
c(4,15,'Information-maintenance calls','Getting or setting system time, date, process information and other system data or attributes.','الحصول على وقت النظام وتاريخه ومعلومات العمليات وبيانات النظام أو خصائصه وتعديلها.','These calls are used when a program needs system information or to maintain attributes.');
c(4,15,'Communication calls','Establishing connections or shared-memory regions and exchanging messages or shared data.','إنشاء الاتصالات أو مناطق الذاكرة المشتركة وتبادل الرسائل أو البيانات المشتركة.','These support interprocess communication, locally or across systems.');
c(4,15,'Protection calls','Controlling permissions and determining which users or processes can access resources.','التحكم بالأذونات وتحديد المستخدمين أو العمليات القادرة على الوصول للموارد.','These calls enforce access rights.');
c(4,15,'System services (system programs)','Utilities that support program development and execution, such as file tools, status, editors, language support, loading, communication and background services.','أدوات تدعم تطوير البرامج وتنفيذها، مثل أدوات الملفات والحالة والمحررات ودعم اللغات والتحميل والاتصال والخدمات الخلفية.','Users often experience the OS through system programs, which rely on underlying system calls.');
c(4,14,'Compiler','A tool that converts source code into relocatable object code.','أداة تحول الشيفرة المصدرية إلى شيفرة كائنية قابلة لإعادة تحديد الموقع.','Compilation produces object modules before the usual linking and loading stages.');
c(4,16,'Linker','Combines relocatable object modules and needed libraries, resolves references and forms an executable image.','يجمع الوحدات الكائنية القابلة لإعادة تحديد الموقع والمكتبات المطلوبة ويحل المراجع لتكوين صورة تنفيذية.','Linking builds the executable; the loader later places it in memory.');
c(4,16,'Loader','Places an executable in memory, performs required preparation or relocation, and transfers control to begin execution.','يضع الملف التنفيذي في الذاكرة ويجري التحضير أو إعادة تحديد الموقع المطلوبة ثم ينقل التحكم لبدء التنفيذ.','Loading is distinct from combining object modules and resolving external references.');
c(4,16,'Dynamic linking','Deferring some library reference resolution until load time or run time.','تأجيل حل بعض مراجع المكتبات إلى وقت التحميل أو التنفيذ.','Shared libraries reduce duplicated code across executables and can be shared by multiple processes.');
// Week 5 — CPU scheduling
c(5,17,'CPU–I/O burst cycle','Process execution alternates between intervals of CPU execution and waiting for input/output.','يتناوب تنفيذ العملية بين فترات عمل المعالج وفترات انتظار الإدخال والإخراج.','A process may run instructions, request I/O, wait for it, then become ready again.');
c(5,17,'CPU-bound process','A process whose execution tends to contain longer CPU bursts.','عملية تميل إلى فترات تنفيذ طويلة على المعالج.','CPU-intensive work typically spends relatively more time computing.');
c(5,17,'I/O-bound process','A process that tends to have many short CPU bursts separated by I/O activity.','عملية تميل إلى فترات تنفيذ قصيرة ومتعددة يفصل بينها نشاط الإدخال والإخراج.','It often blocks for devices rather than holding the CPU for a long time.');
c(5,18,'CPU scheduler','The short-term component that selects a process from the ready queue when a scheduling decision is needed.','المكون قصير الأمد الذي يختار عملية من طابور الجاهزين عند الحاجة إلى قرار الجدولة.','The ready queue structure depends on the scheduling algorithm; it need not be FIFO.');
c(5,18,'Scheduling decision points','Decisions may occur when a process runs then waits, runs then becomes ready, waits then becomes ready, or terminates.','قد تتخذ قرارات الجدولة عند الانتقال من التنفيذ إلى الانتظار أو الجاهزية، ومن الانتظار إلى الجاهزية، أو عند إنهاء العملية.','Running-to-waiting and termination release the CPU. Running-to-ready and waiting-to-ready can lead to preemption.');
c(5,18,'Nonpreemptive scheduling','A process normally retains the CPU until it blocks or terminates.','تحتفظ العملية بالمعالج عادة حتى تنتقل إلى الانتظار أو تنتهي.','The scheduler cannot simply take the CPU away from a still-running process.');
c(5,18,'Preemptive scheduling','The operating system may interrupt a running process and return it to the ready state.','يستطيع نظام التشغيل مقاطعة عملية منفذة وإعادتها إلى حالة الجاهزية.','Preemption improves responsiveness but creates synchronization concerns when shared state is partially updated.');
c(5,17,'Gantt chart','A timeline showing which process owns the CPU during each interval.','مخطط زمني يبين العملية التي تستعمل المعالج في كل فترة.','Use a common workload and chart to compare the algorithms fairly.');
// Week 6 — criteria
c(6,19,'Dispatcher','Transfers CPU control to the process selected by the scheduler, changes context and mode, and resumes at the correct instruction.','ينقل التحكم بالمعالج إلى العملية التي اختارها المجدول، ويبدل السياق والوضع ويستأنف من التعليمة الصحيحة.','The scheduler chooses; the dispatcher implements the actual transfer of CPU control.');
c(6,20,'Context switch','Saving the running process state and restoring the saved state of another process.','حفظ حالة العملية الحالية واستعادة الحالة المحفوظة لعملية أخرى.','Registers, execution state and other necessary context let a process resume correctly later.');
c(6,20,'Dispatch latency','The overhead time required to stop one process and start another.','زمن الكلفة الإضافية المطلوب لإيقاف عملية وبدء عملية أخرى.','Long latency consumes useful CPU time and harms responsiveness, especially for interactive systems.');
c(6,20,'CPU utilization','The percentage of elapsed time during which the CPU is busy performing useful work.','النسبة المئوية للوقت الذي يكون فيه المعالج مشغولاً بعمل مفيد.','In a simple schedule, busy time divided by elapsed time times 100 gives utilization; higher is usually preferred.');
c(6,20,'Throughput','The number of processes completed per unit of time.','عدد العمليات المكتملة لكل وحدة زمنية.','It measures completion rate, not the elapsed time of one particular process.');
c(6,20,'Turnaround time','Total elapsed time from process submission or arrival until completion.','الوقت الكلي المنقضي من تقديم العملية أو وصولها حتى اكتمالها.','Turnaround = completion − arrival. It includes execution and waiting. Smaller is normally preferred.');
c(6,20,'Waiting time','Total time a process spends waiting in the ready queue, excluding CPU execution and I/O waiting.','الوقت الكلي الذي تقضيه العملية منتظرة في طابور الجاهزين، دون زمن التنفيذ أو انتظار الإدخال والإخراج.','For a single CPU burst with no I/O wait: waiting = turnaround − burst.');
c(6,20,'Response time','Elapsed time from request or submission until the first response begins.','الوقت من تقديم الطلب أو العملية حتى بداية الاستجابة الأولى.','For standard CPU scheduling exercises, response = first CPU start − arrival. It is not time until completion.');
c(6,19,'Scheduling trade-off','Scheduling goals can conflict, so the preferred algorithm depends on workload and system goals.','قد تتعارض أهداف الجدولة؛ لذلك تعتمد الخوارزمية المناسبة على حمل العمل وأهداف النظام.','Batch workloads often emphasize throughput and turnaround; interactive workloads particularly value first response time.');
// Week 7 — FCFS
c(7,22,'FCFS scheduling','The process that requests the CPU first is served first; basic scheduling is nonpreemptive.','العملية التي تطلب المعالج أولاً تخدم أولاً، والجدولة الأساسية غير استباقية.','A simple FIFO queue makes selection easy and low overhead, but arrival order strongly affects waiting time.');
c(7,22,'FIFO ready queue','Newly ready processes join the tail, and selection takes the process at the head.','تنضم العمليات الجاهزة حديثاً إلى ذيل الطابور وتختار العملية الموجودة في الرأس.','First in, first out represents arrival order rather than burst length or priority.');
c(7,22,'Convoy effect','A long CPU-bound process makes many short or I/O-bound processes wait, reducing effective CPU/I/O overlap.','تجبر عملية طويلة مرتبطة بالمعالج عمليات قصيرة أو مرتبطة بالإدخال والإخراج على الانتظار، مما يقلل الاستفادة من التداخل بينهما.','After the long job releases the CPU, short jobs may quickly block for I/O and leave the CPU underused.');
c(7,22,'Arrival-order sensitivity','The same burst lengths can produce very different average waiting times when their order changes.','يمكن للفترات التنفيذية نفسها أن تنتج متوسطات انتظار مختلفة جداً عند تغيير ترتيب وصولها.','For simultaneous arrivals with FCFS bursts 24, 3, 3, waits are 0, 24, 27: average 17. Putting the short jobs first reduces the average.');
// Week 8 — SJF
c(8,24,'SJF scheduling','Chooses the ready process with the shortest predicted next CPU burst; its basic form is nonpreemptive.','تختار العملية الجاهزة ذات أقصر فترة تنفيذ متوقعة تالية على المعالج؛ وصيغتها الأساسية غير استباقية.','For a fixed set of simultaneously available jobs with known bursts, shortest-first minimizes average waiting time.','Compare next CPU burst, not total program length.');
c(8,24,'SRTF scheduling','The preemptive shortest-job variant that selects the smallest remaining CPU-burst time.','الصيغة الاستباقية للأقصر أولاً والتي تختار أقل زمن متبق من فترة التنفيذ على المعالج.','A newly ready process can preempt the running process if its required burst is less than the current remaining time.');
c(8,24,'CPU-burst prediction','Estimating an unknown future CPU burst from previous execution behavior.','تقدير فترة تنفيذ مستقبلية غير معروفة اعتماداً على سلوك التنفيذ السابق.','Exponential averaging is one technique for weighting recent and historical burst lengths.');
c(8,24,'SJF starvation','Long jobs may be delayed repeatedly if short jobs keep arriving.','قد تتأخر المهام الطويلة مراراً إذا استمرت المهام القصيرة بالوصول.','A low average waiting time does not guarantee fair waiting for every individual job.');
// Week 9 — RR
c(9,26,'Round Robin','A time-sharing algorithm that cycles through a FIFO ready queue and gives each process up to one quantum per turn.','خوارزمية مشاركة زمنية تدور خلال طابور جاهزين FIFO وتعطي كل عملية مدة لا تتجاوز شريحة زمنية واحدة في دورها.','If the job finishes or blocks before the slice expires, the next process is selected immediately.');
c(9,26,'Time quantum (time slice)','The maximum CPU interval a process normally receives in one Round Robin turn.','أقصى فترة زمنية تحصل فيها العملية على المعالج خلال دورها في الجدولة الدورية.','An unfinished process is preempted on quantum expiry and moved to the tail of the ready queue.');
c(9,26,'Circular ready queue','Ready processes receive CPU turns cyclically, with unfinished preempted processes rejoining the tail.','تحصل العمليات الجاهزة على أدوار تنفيذ دورية، وتعود العمليات غير المكتملة المستبقة إلى ذيل الطابور.','With n ready processes and quantum q, each normally gets recurring CPU opportunities.');
c(9,26,'Quantum trade-off','Extremely large quanta make Round Robin approach FCFS; very small quanta cause excessive context switching.','الشريحة الزمنية الكبيرة جداً تجعل الجدولة الدورية تقترب من FCFS، والصغيرة جداً تسبب تبديل سياق مفرطاً.','A practical quantum must be much larger than context-switch time while still supporting acceptable response.');
// Week 11 — priority scheduling
c(11,29,'Priority scheduling','Selects the ready process with the highest priority under the system’s stated convention.','تختار العملية الجاهزة ذات الأولوية الأعلى وفق الاتفاق العددي المحدد للنظام.','A lower number may mean higher priority or the opposite; every numerical problem should state its convention.');
c(11,29,'Preemptive priority scheduling','A newly ready higher-priority process can interrupt the currently running process.','تستطيع عملية جاهزة ذات أولوية أعلى مقاطعة العملية التي تنفذ حالياً.','The algorithm reconsiders the selection on a higher-priority arrival.');
c(11,29,'Nonpreemptive priority scheduling','A higher-priority arrival must wait until the current process releases the CPU.','تنتظر العملية الواصلة ذات الأولوية الأعلى حتى تحرر العملية الحالية المعالج.','Priority determines selection only once the CPU becomes available.');
c(11,29,'Starvation (indefinite blocking)','A low-priority process may wait without bound while higher-priority work keeps arriving.','قد تنتظر عملية ذات أولوية منخفضة إلى أجل غير محدد إذا استمر وصول العمل ذي الأولوية الأعلى.','This is a fairness problem, not necessarily a deadlock.');
c(11,29,'Aging','Gradually increasing the effective priority of a process that has waited for a long time.','رفع الأولوية الفعلية تدريجياً للعملية التي انتظرت زمناً طويلاً.','Aging reduces starvation by eventually making long-waiting processes competitive.');
c(11,29,'Equal-priority scheduling','Processes having the same priority can be scheduled using an additional rule such as Round Robin.','يمكن جدولة العمليات ذات الأولوية المتساوية باستعمال قاعدة إضافية مثل Round Robin.','Priority determines the class; the secondary rule determines which equal-priority job runs next.');
// Week 12 — memory
c(12,32,'Main memory','Directly addressable storage holding active instructions and data needed by the CPU.','تخزين يمكن عنونته مباشرة ويحوي التعليمات والبيانات الفعالة التي يحتاجها المعالج.','Registers and caches are faster; secondary storage is usually larger but slower. Programs need accessible memory to execute.');
c(12,32,'Base and limit registers','Hardware values that specify the start and permitted extent of a process memory region.','قيم عتادية تحدد بداية منطقة ذاكرة العملية ومداها المسموح.','A logical address is checked against the permitted range, then relocated to the assigned physical region.');
c(12,32,'Address binding','Associating program addresses with physical memory at compile time, load time or execution time.','ربط عناوين البرنامج بالذاكرة الفيزيائية في وقت الترجمة أو التحميل أو التنفيذ.','The appropriate stage depends on when the final program location becomes known and whether it can move while running.');
c(12,32,'Logical address','An address generated by the CPU and used by a running program.','عنوان يولده المعالج ويستخدمه البرنامج الجاري تنفيذه.','Also called virtual address in this context; the MMU can translate it to the actual memory location.');
c(12,32,'Physical address','The actual address presented to main memory after any required translation.','العنوان الفعلي الذي يقدم إلى الذاكرة الرئيسية بعد أي ترجمة مطلوبة.','It identifies hardware memory, rather than merely the address visible to the program.');
c(12,32,'Memory-management unit (MMU)','Hardware that translates logical addresses into physical addresses at run time.','عتاد يترجم العناوين المنطقية إلى عناوين فيزيائية وقت التنفيذ.','The translation can involve relocation, paging and permission checks.');
c(12,32,'Dynamic loading','Loading a routine into memory only when it is first called.','تحميل الدالة أو الروتين إلى الذاكرة فقط عند استدعائه أول مرة.','Rarely used routines need not occupy RAM until they are actually needed.','Loading a routine is not resolving library links.');
c(12,32,'Dynamic linking','Postponing library linkage until loading or execution and allowing common code to be shared.','تأجيل ربط المكتبة حتى التحميل أو التنفيذ والسماح بمشاركة الشيفرة المشتركة.','It can reduce duplicate library code and ease compatible library updates.');
c(12,32,'Relocation and limit protection','Checking a generated logical address against its allowed range and mapping it into the assigned physical region.','التحقق من أن العنوان المنطقي يقع ضمن المجال المسموح ثم نقله إلى المنطقة الفيزيائية المخصصة.','This prevents accidental or unauthorized memory references to the OS or other processes.');
c(12,31,'Contiguous allocation','Each process occupies one continuous region of physical memory.','تشغل كل عملية منطقة واحدة متصلة من الذاكرة الفيزيائية.','Variable-size partitions leave free holes as processes arrive and depart.');
c(12,32,'Hole','A continuous free region of memory, which may be split when a smaller request is allocated.','منطقة متصلة حرة من الذاكرة قد تقسم عند تخصيص طلب أصغر منها.','Variable-size partition allocation searches available holes for enough free space.');
c(12,33,'First fit','Chooses the first free hole whose size is sufficient for the allocation request.','يختار أول فجوة حرة حجمها كاف لطلب التخصيص.','Search stops at the first adequate hole, even if another one would fit more tightly.');
c(12,33,'Best fit','Chooses the smallest free hole that is large enough for the request.','يختار أصغر فجوة حرة لا تزال كافية لتلبية الطلب.','It generally requires examining more candidates and can leave small unused holes.');
c(12,33,'Worst fit','Chooses the largest free hole for the allocation request.','يختار أكبر فجوة حرة لطلب التخصيص.','The idea is to leave a relatively large remaining hole. It does not mean selecting a hole that is too small.');
c(12,33,'External fragmentation','Sufficient total free memory may exist, but scattered noncontiguous holes cannot satisfy a large contiguous request.','قد توجد ذاكرة حرة كلية كافية لكنها موزعة في فجوات غير متصلة لا تلبي طلباً متصلاً كبيراً.','For example, two separate holes of 10 units cannot fit one contiguous 15-unit request.');
c(12,33,'Internal fragmentation','Unused space inside an allocated memory unit.','مساحة غير مستعملة داخل وحدة ذاكرة مخصصة.','If a 4 KB allocation contains only 3 KB of useful data, the remaining 1 KB is inside the occupied unit.');
c(12,33,'Compaction','Moving allocated regions to consolidate scattered free holes into a larger contiguous block.','نقل المناطق المخصصة لتجميع الفجوات الحرة المتناثرة في كتلة متصلة أكبر.','It reduces external fragmentation but needs relocation support and introduces overhead.');
c(12,31,'Paging','A memory scheme that divides logical memory into fixed-size pages and physical memory into equal-size frames, allowing noncontiguous allocation.','مخطط يقسم الذاكرة المنطقية إلى صفحات ثابتة الحجم والذاكرة الفيزيائية إلى إطارات مساوية، ويسمح بالتخصيص غير المتصل.','Any free frame can hold a page: external fragmentation is eliminated, but the final page can waste space internally.');
c(12,33,'Page','A fixed-size block of logical memory.','كتلة ثابتة الحجم من الذاكرة المنطقية.','The logical address can be divided into a page number and an offset.');
c(12,33,'Frame','A fixed-size block of physical memory equal in size to a logical page.','كتلة ثابتة الحجم من الذاكرة الفيزيائية مساوية لحجم الصفحة المنطقية.','A page can reside in any available frame.');
c(12,33,'Page table','A per-process mapping from logical page numbers to the corresponding physical frame numbers.','جدول خاص بالعملية يربط أرقام الصفحات المنطقية بأرقام الإطارات الفيزيائية المقابلة.','Page number indexes the mapping; the offset stays unchanged during translation.');
c(12,33,'Page-table base register','A hardware register storing the starting memory address of the current page table.','سجل عتادي يخزن عنوان بداية جدول الصفحات الحالي.','The MMU uses it to locate page-table entries.');
c(12,33,'Translation lookaside buffer (TLB)','A small, fast associative cache of recent page-to-frame address translations.','ذاكرة مخبئية ترابطية صغيرة وسريعة تحتفظ بترجمات الصفحات إلى الإطارات الحديثة.','A hit avoids a normal page-table lookup; a miss requires consulting the page table. A TLB miss is not automatically a page fault.');
c(12,33,'Page protection','Page-table entry attributes restrict operations such as read, write and execute and indicate mapping validity.','خصائص مدخل جدول الصفحات تقيد عمليات القراءة والكتابة والتنفيذ وتوضح صلاحية التعيين.','Protection bits are checked to enforce legal accesses.');
c(12,33,'Shared pages','Read-only or carefully managed pages can be mapped into more than one process address space.','يمكن ربط الصفحات القابلة للقراءة فقط أو المدارة بعناية بفضاء عناوين أكثر من عملية.','Sharing common code or selected data avoids duplicate physical memory use.');
c(12,33,'Hierarchical paging','Divides large page tables into several levels so tables are needed only for used address-space portions.','يقسم جداول الصفحات الكبيرة إلى مستويات بحيث تخصص الجداول فقط لأجزاء فضاء العناوين المستعملة.','It helps avoid allocating a huge flat table for large sparse address spaces.');
c(12,34,'Hashed page table','Uses a hash of the virtual page number to find candidate mappings.','يستعمل هاش رقم الصفحة الافتراضية للعثور على التعيينات المحتملة.','Hashing is useful for very large address spaces.');
c(12,34,'Inverted page table','Uses one table entry per physical frame, identifying the process and virtual page that occupy it.','يستعمل مدخلاً واحداً لكل إطار فيزيائي ويحدد العملية والصفحة الافتراضية التي تشغله.','It can reduce table storage compared with one entry per virtual page per process, but lookup is more complex.');
c(12,34,'Standard swapping','Moving an entire process between RAM and backing storage to free memory and restore it later.','نقل عملية كاملة بين الذاكرة الرئيسية والتخزين الداعم لتحرير الذاكرة واستعادتها لاحقاً.','Backing storage is slower than RAM, so excessive transfers are expensive.');
c(12,34,'Swapping with paging','Moving selected pages instead of moving an entire process between RAM and backing storage.','نقل صفحات مختارة بدلاً من نقل عملية كاملة بين الذاكرة الرئيسية والتخزين الداعم.','It typically reduces transferred data compared with traditional whole-process swapping.');
c(12,34,'Mobile swapping constraint','Mobile systems may limit or avoid traditional swapping because of flash-storage performance and endurance.','قد تحد الأنظمة المحمولة من التبديل التقليدي أو تتجنبه بسبب أداء ذاكرة الفلاش وعمرها التحميلي.','Flash has different characteristics from traditional backing storage; swap policy depends on the platform.');
// Week 13 — binding and segmentation
c(13,37,'Compile-time binding','Uses absolute addresses when the final starting memory location is known during compilation.','يستعمل عناوين مطلقة حين يكون موقع بداية الذاكرة النهائي معروفاً أثناء الترجمة.','If the required location changes, the absolute code must be recompiled.');
c(13,37,'Load-time binding','Generates relocatable code when the final address is unknown until loading.','يولد شيفرة قابلة لإعادة تحديد الموقع حين لا يعرف العنوان النهائي إلا عند التحميل.','Final addresses are selected when the program is placed in memory.');
c(13,37,'Execution-time binding','Defers address mapping to run time so a process can move while it executes.','يؤجل تعيين العناوين إلى وقت التنفيذ حتى تتمكن العملية من الانتقال أثناء عملها.','Dynamic translation needs hardware support such as an MMU.');
c(13,37,'Logical address space','The complete set of logical addresses generated by a program.','مجموعة العناوين المنطقية التي يولدها البرنامج.','It describes the program-visible space, which may differ from physical locations.');
c(13,37,'Physical address space','The set of actual main-memory addresses corresponding to translated program addresses.','مجموعة عناوين الذاكرة الرئيسية الفعلية المقابلة لعناوين البرنامج بعد الترجمة.','Execution-time binding translates logical addresses dynamically.');
c(13,37,'External fragmentation','Free space separated into holes that cannot satisfy a large contiguous request.','مساحة حرة مقسمة إلى فجوات لا تلبي طلباً كبيراً متصلاً.','Compaction gathers separated free space by relocating allocated regions.');
c(13,37,'Internal fragmentation','Unused memory within an allocated block caused by fixed-size or rounded allocations.','ذاكرة غير مستخدمة داخل كتلة مخصصة بسبب التخصيص الثابت أو التقريب في الحجم.','The unused portion belongs to the allocated unit; it is not a hole between allocations.');
c(13,37,'IA-32 segmentation','A logical address consists of a selector plus offset; a descriptor supplies a base, limit and attributes.','يتكون العنوان المنطقي من محدد وإزاحة؛ ويوفر واصف المقطع عنوان الأساس والحد والخصائص.','A valid offset is added to the base to produce a linear address; IA-32 paging may then translate it to physical memory.');
c(13,37,'Segment selector','Identifies the descriptor entry for the chosen segment.','يحدد مدخل الواصف للمقطع المختار.','It chooses the descriptor, not a fixed-size page or a final physical address.');
c(13,37,'Segment descriptor','Stores segment information, including base address, limit and protection attributes.','يخزن معلومات المقطع التي تشمل عنوان الأساس والحد وخصائص الحماية.','The base locates the segment; the limit defines permitted offsets.');
c(13,37,'Segment offset','Specifies a position within a selected segment and must satisfy its bounds.','يحدد موقعاً داخل المقطع المختار ويجب أن يحقق حدود المقطع.','Out-of-range offsets cause a protection/bounds error rather than being added unconditionally.');
c(13,37,'Linear address','The result of adding a valid segment offset to the segment base.','ناتج جمع إزاحة المقطع الصالحة إلى عنوان أساس المقطع.','Linear is not necessarily physical in IA-32: paging can perform the next translation.');
// Week 14 — synchronization
c(14,39,'Race condition','A situation where the outcome of concurrent shared-data accesses depends on execution interleaving.','حالة تعتمد فيها نتيجة الوصول المتزامن للبيانات المشتركة على ترتيب تداخل التنفيذ.','Two unsynchronized read-modify-write updates can lose an update because their operations overlap.');
c(14,39,'Synchronization','Coordinating concurrent access to shared state so data remains consistent.','تنسيق الوصول المتزامن إلى الحالة المشتركة للمحافظة على اتساق البيانات.','Synchronization tools constrain execution order or exclusive access where necessary.');
c(14,40,'Critical section','The part of code that accesses or modifies shared data requiring controlled entry.','جزء الشيفرة الذي يصل إلى البيانات المشتركة أو يعدلها ويتطلب دخولاً متحكماً به.','Correct solutions coordinate entry to this section rather than preventing all concurrent execution.');
c(14,40,'Entry section','Code that requests permission to enter a critical section.','شيفرة تطلب الإذن لدخول القسم الحرج.','For example, acquiring a lock occurs before the protected code.');
c(14,40,'Exit section','Code that releases permission or ownership after the critical section.','شيفرة تحرر الإذن أو الملكية بعد الخروج من القسم الحرج.','For example, a lock release allows another thread to compete for entry.');
c(14,40,'Remainder section','All code outside the entry, critical and exit sections.','جميع الشيفرة خارج أقسام الدخول والحرج والخروج.','It does not itself require the same protected access as that critical section.');
c(14,40,'Mutual exclusion','At most one participating process or thread may execute the protected critical section at a time.','لا يسمح بأكثر من عملية أو خيط واحد بتنفيذ القسم الحرج المحمي في الوقت نفسه.','It prevents simultaneous exclusive access. It is one of three correctness requirements.');
c(14,40,'Progress','If the critical section is empty and some processes wish to enter, selection of the next entrant cannot be postponed indefinitely by nonparticipants.','إذا كان القسم الحرج فارغاً وتوجد عمليات ترغب بالدخول، فلا يجوز تأجيل اختيار الداخل التالي إلى أجل غير مسمى بسبب غير المشاركين.','The decision must be made among eligible competing processes.');
c(14,40,'Bounded waiting','After a process requests entry, there is a bound on the number of times others may enter before it is granted entry.','بعد أن تطلب عملية الدخول، يوجد حد لعدد مرات دخول العمليات الأخرى قبل السماح لها بالدخول.','This bounds postponement and helps prevent starvation.');
c(14,40,"Peterson's solution",'A classic software solution for two processes using shared interest flags and a shared turn variable.','حل برمجي كلاسيكي لعمليتين يستخدم أعلام رغبة مشتركة ومتغير دور مشتركاً.','Under its assumptions it illustrates mutual exclusion, progress, and bounded waiting. Modern CPU/compiler reordering complicates direct use.');
c(14,40,'Memory barrier','A mechanism that constrains the ordering or visibility of memory operations.','آلية تقيد ترتيب عمليات الذاكرة أو كيفية ظهورها للآخرين.','It helps synchronization code handle processor and compiler reordering assumptions.');
c(14,41,'Atomic hardware instruction','An indivisible read-modify-write operation, such as test-and-set or compare-and-swap.','عملية قراءة وتعديل وكتابة غير قابلة للتجزئة، مثل test-and-set أو compare-and-swap.','Atomic operations prevent other updates from interleaving inside that operation, enabling safe lock construction.');
c(14,41,'Atomic variable','A variable updated through indivisible operations, allowing simple shared-state changes without interfering concurrent updates.','متغير يحدث بعمليات غير قابلة للتجزئة مما يتيح تغييرات بسيطة للحالة المشتركة دون تداخل التحديثات المتزامنة.','Atomicity of a single operation does not automatically make an arbitrary sequence of operations atomic.');
c(14,41,'Mutex lock','An ownership-based lock acquired before a protected region and released afterward by its holder.','قفل قائم على الملكية يُكتسب قبل المنطقة المحمية ويحرر بعدها بواسطة مالكه.','Only one execution path can hold the lock at once; acquire and release protect the critical section.');
c(14,41,'Busy waiting (spinlock)','Repeatedly checking a condition while waiting instead of sleeping.','فحص الحالة بصورة متكررة أثناء الانتظار بدلاً من النوم.','It wastes CPU time on long waits, but can suit very short waits on multiprocessors.');
c(14,41,'Semaphore','An integer synchronization object manipulated through atomic wait and signal operations.','كائن مزامنة صحيح العدد يعالج بعمليتي wait وsignal الذريتين.','Semaphores can coordinate ordering or enforce exclusion; incorrect use can lead to deadlock or other synchronization errors.');
c(14,41,'Binary semaphore','A semaphore whose effective states correspond to zero and one.','سمافور تقابل حالاته الفعلية الصفر والواحد.','It can be used for mutual exclusion, similarly to a lock, though its semantics need not imply ownership.');
c(14,41,'Counting semaphore','A semaphore count that can represent several available instances of the same resource.','سمافور يمثل عدده عدة نسخ متاحة من مورد واحد.','Each successful wait consumes availability; signal returns availability or wakes a waiter.');
c(14,41,'Blocking semaphore','A semaphore implementation that puts a process unable to proceed into a waiting queue and later wakes it through signal.','تنفيذ سمافور يضع العملية غير القادرة على المتابعة في طابور الانتظار ثم يوقظها بواسطة signal.','Blocking avoids long periods of CPU-wasting spinning. Atomicity is essential when updating the semaphore and queue.');

const WEEKS=[...TOPICS,{id:10,title:"Midterm review",short:"Midterm review"},{id:15,title:"Final review",short:"Final review"}].sort((a,b)=>a.id-b.id);
const QUESTIONS=[
 {
  "id": "t1-1",
  "w": 1,
  "n": 1,
  "p": 3,
  "key": "B",
  "stem": "Which term best matches this description: Keeping several processes available so the CPU can run another when one waits for I/O?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ إبقاء عدة عمليات متاحة لتعمل إحداها عند انتظار الأخرى للإدخال والإخراج",
  "ex": "multiprogramming — Keeping several processes available so the CPU can run another when one waits for I/O",
  "exar": "إبقاء عدة عمليات متاحة لتعمل إحداها عند انتظار الأخرى للإدخال والإخراج",
  "type": "Term",
  "options": [
   {
    "text": "privileged instruction",
    "correct": false
   },
   {
    "text": "multiprogramming",
    "correct": true
   },
   {
    "text": "I/O-system management",
    "correct": false
   },
   {
    "text": "protected control transfer",
    "correct": false
   }
  ]
 },
 {
  "id": "t1-2",
  "w": 1,
  "n": 2,
  "p": 3,
  "key": "C",
  "stem": "Which statement best describes privileged instruction?",
  "ar": "أي عبارة تصف مصطلح ⁦privileged instruction⁩ بصورة أدق؟",
  "ex": "privileged instruction — An instruction restricted to kernel mode for system protection",
  "exar": "تعليمة لا تنفّذ إلا في وضع النواة لحماية النظام",
  "type": "Description",
  "options": [
   {
    "text": "OS operation in which interrupts and traps or exceptions transfer control to the operating system",
    "correct": false
   },
   {
    "text": "OS abstraction that hides device-specific complexity behind common operations",
    "correct": false
   },
   {
    "text": "An instruction restricted to kernel mode for system protection",
    "correct": true
   },
   {
    "text": "A privileged execution mode in which the OS can execute protected instructions",
    "correct": false
   }
  ]
 },
 {
  "id": "t1-3",
  "w": 1,
  "n": 3,
  "p": 3,
  "key": "A",
  "stem": "Which term best matches this description: An OS role that decides how CPU time, memory, storage, and I/O resources are assigned?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ توزيع وقت المعالج والذاكرة والتخزين والأجهزة بين البرامج",
  "ex": "resource allocator — An OS role that decides how CPU time, memory, storage, and I/O resources are assigned",
  "exar": "توزيع وقت المعالج والذاكرة والتخزين والأجهزة بين البرامج",
  "type": "Term",
  "options": [
   {
    "text": "resource allocator",
    "correct": true
   },
   {
    "text": "interrupt",
    "correct": false
   },
   {
    "text": "operating system",
    "correct": false
   },
   {
    "text": "mass-storage management",
    "correct": false
   }
  ]
 },
 {
  "id": "t1-4",
  "w": 1,
  "n": 4,
  "p": 3,
  "key": "C",
  "stem": "Which statement best describes multitasking?",
  "ar": "أي عبارة تصف مصطلح ⁦multitasking⁩ بصورة أدق؟",
  "ex": "multitasking — Frequent CPU switching among processes to provide interactive response",
  "exar": "التبديل المتكرر بين العمليات لتحقيق استجابة تفاعلية",
  "type": "Description",
  "options": [
   {
    "text": "Hardware used to ensure that the operating system can regain control of the CPU",
    "correct": false
   },
   {
    "text": "OS abstraction that hides device-specific complexity behind common operations",
    "correct": false
   },
   {
    "text": "Frequent CPU switching among processes to provide interactive response",
    "correct": true
   },
   {
    "text": "mechanism that allows processes to exchange information",
    "correct": false
   }
  ]
 },
 {
  "id": "t1-5",
  "w": 1,
  "n": 5,
  "p": 4,
  "key": "A",
  "stem": "Which term best matches this description: Managing persistent secondary-storage resources?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ إدارة موارد التخزين الثانوي الدائم",
  "ex": "mass-storage management — Managing persistent secondary-storage resources",
  "exar": "إدارة موارد التخزين الثانوي الدائم",
  "type": "Term",
  "options": [
   {
    "text": "mass-storage management",
    "correct": true
   },
   {
    "text": "operating system",
    "correct": false
   },
   {
    "text": "multiprogramming",
    "correct": false
   },
   {
    "text": "interrupt",
    "correct": false
   }
  ]
 },
 {
  "id": "t1-6",
  "w": 1,
  "n": 6,
  "p": 4,
  "key": "D",
  "stem": "Which statement best describes interrupt?",
  "ar": "أي عبارة تصف مصطلح ⁦interrupt⁩ بصورة أدق؟",
  "ex": "interrupt — A hardware-generated event that transfers control to the operating system",
  "exar": "حدث عتادي ينقل التحكم إلى نظام التشغيل",
  "type": "Description",
  "options": [
   {
    "text": "transfer of control to the OS through interrupts, traps, or exceptions",
    "correct": false
   },
   {
    "text": "Organizing and controlling persistent files and directories",
    "correct": false
   },
   {
    "text": "A restricted execution mode in which privileged instructions are not allowed",
    "correct": false
   },
   {
    "text": "A hardware-generated event that transfers control to the operating system",
    "correct": true
   }
  ]
 },
 {
  "id": "t1-7",
  "w": 1,
  "n": 7,
  "p": 4,
  "key": "D",
  "stem": "Which term best matches this description: A software-generated or processor-detected event that transfers control to the operating system?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ حدث برمجي أو استثناء يكتشفه المعالج وينقل التحكم للنظام",
  "ex": "trap/exception — A software-generated or processor-detected event that transfers control to the operating system",
  "exar": "حدث برمجي أو استثناء يكتشفه المعالج وينقل التحكم للنظام",
  "type": "Term",
  "options": [
   {
    "text": "multiprogramming",
    "correct": false
   },
   {
    "text": "kernel",
    "correct": false
   },
   {
    "text": "operating system",
    "correct": false
   },
   {
    "text": "trap/exception",
    "correct": true
   }
  ]
 },
 {
  "id": "t1-8",
  "w": 1,
  "n": 8,
  "p": 4,
  "key": "B",
  "stem": "Which statement best describes memory management?",
  "ar": "أي عبارة تصف مصطلح ⁦memory management⁩ بصورة أدق؟",
  "ex": "memory management — Tracking, allocating, and deallocating main memory and deciding what resides in it",
  "exar": "تتبّع الذاكرة وتخصيصها وتحريرها",
  "type": "Description",
  "options": [
   {
    "text": "Frequent CPU switching among processes to provide interactive response",
    "correct": false
   },
   {
    "text": "Tracking, allocating, and deallocating main memory and deciding what resides in it",
    "correct": true
   },
   {
    "text": "Organizing and controlling persistent files and directories",
    "correct": false
   },
   {
    "text": "hardware-supported separation between user mode and kernel mode",
    "correct": false
   }
  ]
 },
 {
  "id": "t1-9",
  "w": 1,
  "n": 9,
  "p": 4,
  "key": "D",
  "stem": "Which term best matches this description: Organizing and controlling persistent files and directories?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ تنظيم الملفات والمجلدات الدائمة والتحكم بها",
  "ex": "file-system management — Organizing and controlling persistent files and directories",
  "exar": "تنظيم الملفات والمجلدات الدائمة والتحكم بها",
  "type": "Term",
  "options": [
   {
    "text": "protected control transfer",
    "correct": false
   },
   {
    "text": "timer",
    "correct": false
   },
   {
    "text": "application program",
    "correct": false
   },
   {
    "text": "file-system management",
    "correct": true
   }
  ]
 },
 {
  "id": "t1-10",
  "w": 1,
  "n": 10,
  "p": 5,
  "key": "C",
  "stem": "Which statement best describes user mode?",
  "ar": "أي عبارة تصف مصطلح ⁦user mode⁩ بصورة أدق؟",
  "ex": "user mode — A restricted execution mode in which privileged instructions are not allowed",
  "exar": "وضع مقيّد يمنع تنفيذ التعليمات ذات الامتياز",
  "type": "Description",
  "options": [
   {
    "text": "The combination of hardware, operating system, application programs, and users",
    "correct": false
   },
   {
    "text": "transfer of control to the OS through interrupts, traps, or exceptions",
    "correct": false
   },
   {
    "text": "A restricted execution mode in which privileged instructions are not allowed",
    "correct": true
   },
   {
    "text": "Hardware used to ensure that the operating system can regain control of the CPU",
    "correct": false
   }
  ]
 },
 {
  "id": "t1-11",
  "w": 1,
  "n": 11,
  "p": 5,
  "key": "B",
  "stem": "Which term best matches this description: Software that manages computer hardware and provides an environment for application programs?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ برنامج يدير العتاد ويوفر بيئة للتطبيقات",
  "ex": "operating system — Software that manages computer hardware and provides an environment for application programs",
  "exar": "برنامج يدير العتاد ويوفر بيئة للتطبيقات",
  "type": "Term",
  "options": [
   {
    "text": "I/O-system management",
    "correct": false
   },
   {
    "text": "operating system",
    "correct": true
   },
   {
    "text": "system viewpoint",
    "correct": false
   },
   {
    "text": "process synchronization",
    "correct": false
   }
  ]
 },
 {
  "id": "t1-12",
  "w": 1,
  "n": 12,
  "p": 5,
  "key": "A",
  "stem": "Which statement best describes I/O-system management?",
  "ar": "أي عبارة تصف مصطلح ⁦I/O-system management⁩ بصورة أدق؟",
  "ex": "I/O-system management — Providing controlled, common access to device-specific input/output operations",
  "exar": "إخفاء تفاصيل الأجهزة خلف عمليات موحدة",
  "type": "Description",
  "options": [
   {
    "text": "Providing controlled, common access to device-specific input/output operations",
    "correct": true
   },
   {
    "text": "OS activities for creating, deleting, scheduling, synchronizing, and communicating among processes",
    "correct": false
   },
   {
    "text": "Frequent CPU switching among processes to provide interactive response",
    "correct": false
   },
   {
    "text": "perspective in which OS priorities vary with the computing environment",
    "correct": false
   }
  ]
 },
 {
  "id": "t1-13",
  "w": 1,
  "n": 13,
  "p": 5,
  "key": "B",
  "stem": "Which term best matches this description: The combination of hardware, operating system, application programs, and users?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ منظومة تضم العتاد والنظام والتطبيقات والمستخدمين",
  "ex": "computer system — The combination of hardware, operating system, application programs, and users",
  "exar": "منظومة تضم العتاد والنظام والتطبيقات والمستخدمين",
  "type": "Term",
  "options": [
   {
    "text": "trap/exception",
    "correct": false
   },
   {
    "text": "computer system",
    "correct": true
   },
   {
    "text": "timer",
    "correct": false
   },
   {
    "text": "common I/O interface",
    "correct": false
   }
  ]
 },
 {
  "id": "t1-14",
  "w": 1,
  "n": 14,
  "p": 6,
  "key": "A",
  "stem": "Which statement best describes hardware?",
  "ar": "أي عبارة تصف مصطلح ⁦hardware⁩ بصورة أدق؟",
  "ex": "hardware — The CPU, memory, storage, and I/O devices that provide basic computing resources",
  "exar": "المكونات المادية للحاسوب",
  "type": "Description",
  "options": [
   {
    "text": "The CPU, memory, storage, and I/O devices that provide basic computing resources",
    "correct": true
   },
   {
    "text": "Software that uses computer resources to solve user problems",
    "correct": false
   },
   {
    "text": "Providing controlled, common access to device-specific input/output operations",
    "correct": false
   },
   {
    "text": "Keeping several processes available so the CPU can run another when one waits for I/O",
    "correct": false
   }
  ]
 },
 {
  "id": "t1-15",
  "w": 1,
  "n": 15,
  "p": 6,
  "key": "D",
  "stem": "Which term best matches this description: OS activities for creating, deleting, scheduling, synchronizing, and communicating among processes?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ إنشاء العمليات وجدولتها وحذفها وتنسيقها",
  "ex": "process management — OS activities for creating, deleting, scheduling, synchronizing, and communicating among processes",
  "exar": "إنشاء العمليات وجدولتها وحذفها وتنسيقها",
  "type": "Term",
  "options": [
   {
    "text": "memory management",
    "correct": false
   },
   {
    "text": "application program",
    "correct": false
   },
   {
    "text": "file-system management",
    "correct": false
   },
   {
    "text": "process management",
    "correct": true
   }
  ]
 },
 {
  "id": "t1-16",
  "w": 1,
  "n": 16,
  "p": 6,
  "key": "C",
  "stem": "Which statement best describes control program?",
  "ar": "أي عبارة تصف مصطلح ⁦control program⁩ بصورة أدق؟",
  "ex": "control program — An OS role that supervises program execution and prevents errors or improper resource use",
  "exar": "الإشراف على التنفيذ ومنع الأخطاء وسوء الاستعمال",
  "type": "Description",
  "options": [
   {
    "text": "OS activities for creating, deleting, scheduling, synchronizing, and communicating among processes",
    "correct": false
   },
   {
    "text": "Tracking, allocating, and deallocating main memory and deciding what resides in it",
    "correct": false
   },
   {
    "text": "An OS role that supervises program execution and prevents errors or improper resource use",
    "correct": true
   },
   {
    "text": "An instruction restricted to kernel mode for system protection",
    "correct": false
   }
  ]
 },
 {
  "id": "t1-17",
  "w": 1,
  "n": 17,
  "p": 6,
  "key": "C",
  "stem": "Which term best matches this description: A privileged execution mode in which the OS can execute protected instructions?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ وضع يسمح للنظام بتنفيذ التعليمات المحمية",
  "ex": "kernel mode — A privileged execution mode in which the OS can execute protected instructions",
  "exar": "وضع يسمح للنظام بتنفيذ التعليمات المحمية",
  "type": "Term",
  "options": [
   {
    "text": "dual-mode operation",
    "correct": false
   },
   {
    "text": "timer-based protection",
    "correct": false
   },
   {
    "text": "kernel mode",
    "correct": true
   },
   {
    "text": "process communication",
    "correct": false
   }
  ]
 },
 {
  "id": "t1-18",
  "w": 1,
  "n": 18,
  "p": 7,
  "key": "B",
  "stem": "Which statement best describes application program?",
  "ar": "أي عبارة تصف مصطلح ⁦application program⁩ بصورة أدق؟",
  "ex": "application program — Software that uses computer resources to solve user problems",
  "exar": "برنامج يستخدم موارد الحاسوب لحل مشكلات المستخدم",
  "type": "Description",
  "options": [
   {
    "text": "Hardware used to ensure that the operating system can regain control of the CPU",
    "correct": false
   },
   {
    "text": "Software that uses computer resources to solve user problems",
    "correct": true
   },
   {
    "text": "mechanism that allows processes to exchange information",
    "correct": false
   },
   {
    "text": "Software that manages computer hardware and provides an environment for application programs",
    "correct": false
   }
  ]
 },
 {
  "id": "t1-19",
  "w": 1,
  "n": 19,
  "p": 7,
  "key": "D",
  "stem": "Which term best matches this description: The core part of the operating system that remains running and executes privileged operations?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ الجزء الأساسي الذي يبقى عاملاً طوال تشغيل الحاسوب",
  "ex": "kernel — The core part of the operating system that remains running and executes privileged operations",
  "exar": "الجزء الأساسي الذي يبقى عاملاً طوال تشغيل الحاسوب",
  "type": "Term",
  "options": [
   {
    "text": "trap/exception",
    "correct": false
   },
   {
    "text": "file-system management",
    "correct": false
   },
   {
    "text": "multitasking",
    "correct": false
   },
   {
    "text": "kernel",
    "correct": true
   }
  ]
 },
 {
  "id": "t1-20",
  "w": 1,
  "n": 20,
  "p": 7,
  "key": "A",
  "stem": "Which statement best describes timer?",
  "ar": "أي عبارة تصف مصطلح ⁦timer⁩ بصورة أدق؟",
  "ex": "timer — Hardware used to ensure that the operating system can regain control of the CPU",
  "exar": "عتاد يعيد التحكم للنظام بعد فترة",
  "type": "Description",
  "options": [
   {
    "text": "Hardware used to ensure that the operating system can regain control of the CPU",
    "correct": true
   },
   {
    "text": "Software that manages computer hardware and provides an environment for application programs",
    "correct": false
   },
   {
    "text": "perspective in which OS priorities vary with the computing environment",
    "correct": false
   },
   {
    "text": "OS operation in which interrupts and traps or exceptions transfer control to the operating system",
    "correct": false
   }
  ]
 },
 {
  "id": "t1-21",
  "w": 1,
  "n": 21,
  "p": 7,
  "key": "D",
  "stem": "Which term best matches this description: view of the OS as both a resource allocator and a control program?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ النظر إلى النظام كموزع موارد وبرنامج تحكم",
  "ex": "system viewpoint — view of the OS as both a resource allocator and a control program",
  "exar": "النظر إلى النظام كموزع موارد وبرنامج تحكم",
  "type": "Term",
  "options": [
   {
    "text": "kernel mode",
    "correct": false
   },
   {
    "text": "kernel",
    "correct": false
   },
   {
    "text": "mass-storage management",
    "correct": false
   },
   {
    "text": "system viewpoint",
    "correct": true
   }
  ]
 },
 {
  "id": "t1-22",
  "w": 1,
  "n": 22,
  "p": 7,
  "key": "A",
  "stem": "Which statement best describes user viewpoint?",
  "ar": "أي عبارة تصف مصطلح ⁦user viewpoint⁩ بصورة أدق؟",
  "ex": "user viewpoint — perspective in which OS priorities vary with the computing environment",
  "exar": "النظر للنظام وفق حاجات المستخدم وبيئته",
  "type": "Description",
  "options": [
   {
    "text": "perspective in which OS priorities vary with the computing environment",
    "correct": true
   },
   {
    "text": "A hardware-generated event that transfers control to the operating system",
    "correct": false
   },
   {
    "text": "Software that uses computer resources to solve user problems",
    "correct": false
   },
   {
    "text": "use of a hardware timer to ensure the OS can regain CPU control",
    "correct": false
   }
  ]
 },
 {
  "id": "t1-23",
  "w": 1,
  "n": 23,
  "p": 8,
  "key": "B",
  "stem": "Which term best matches this description: hardware-supported separation between user mode and kernel mode?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ الفصل بين وضع المستخدم ووضع النواة",
  "ex": "dual-mode operation — hardware-supported separation between user mode and kernel mode",
  "exar": "الفصل بين وضع المستخدم ووضع النواة",
  "type": "Term",
  "options": [
   {
    "text": "kernel mode",
    "correct": false
   },
   {
    "text": "dual-mode operation",
    "correct": true
   },
   {
    "text": "application program",
    "correct": false
   },
   {
    "text": "multiprogramming",
    "correct": false
   }
  ]
 },
 {
  "id": "t1-24",
  "w": 1,
  "n": 24,
  "p": 8,
  "key": "C",
  "stem": "Which statement best describes protected control transfer?",
  "ar": "أي عبارة تصف مصطلح ⁦protected control transfer⁩ بصورة أدق؟",
  "ex": "protected control transfer — transfer of control to the OS through interrupts, traps, or exceptions",
  "exar": "انتقال مضبوط للتحكم إلى النظام عبر مقاطعة أو استثناء",
  "type": "Description",
  "options": [
   {
    "text": "Organizing and controlling persistent files and directories",
    "correct": false
   },
   {
    "text": "OS activities for creating, deleting, scheduling, synchronizing, and communicating among processes",
    "correct": false
   },
   {
    "text": "transfer of control to the OS through interrupts, traps, or exceptions",
    "correct": true
   },
   {
    "text": "Keeping several processes available so the CPU can run another when one waits for I/O",
    "correct": false
   }
  ]
 },
 {
  "id": "t1-25",
  "w": 1,
  "n": 25,
  "p": 8,
  "key": "B",
  "stem": "Which term best matches this description: OS operation in which interrupts and traps or exceptions transfer control to the operating system?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ تشغيل يعتمد على المقاطعات والاستثناءات لاستدعاء النظام",
  "ex": "interrupt-driven operation — OS operation in which interrupts and traps or exceptions transfer control to the operating system",
  "exar": "تشغيل يعتمد على المقاطعات والاستثناءات لاستدعاء النظام",
  "type": "Term",
  "options": [
   {
    "text": "timer-based protection",
    "correct": false
   },
   {
    "text": "interrupt-driven operation",
    "correct": true
   },
   {
    "text": "multitasking",
    "correct": false
   },
   {
    "text": "operating system",
    "correct": false
   }
  ]
 },
 {
  "id": "t1-26",
  "w": 1,
  "n": 26,
  "p": 8,
  "key": "A",
  "stem": "Which statement best describes timer-based protection?",
  "ar": "أي عبارة تصف مصطلح ⁦timer-based protection⁩ بصورة أدق؟",
  "ex": "timer-based protection — use of a hardware timer to ensure the OS can regain CPU control",
  "exar": "استعمال المؤقت لضمان استعادة المعالج",
  "type": "Description",
  "options": [
   {
    "text": "use of a hardware timer to ensure the OS can regain CPU control",
    "correct": true
   },
   {
    "text": "An OS role that supervises program execution and prevents errors or improper resource use",
    "correct": false
   },
   {
    "text": "view of the OS as both a resource allocator and a control program",
    "correct": false
   },
   {
    "text": "An OS role that decides how CPU time, memory, storage, and I/O resources are assigned",
    "correct": false
   }
  ]
 },
 {
  "id": "t1-27",
  "w": 1,
  "n": 27,
  "p": 9,
  "key": "B",
  "stem": "Which term best matches this description: process-management functions for starting and removing processes?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ بدء العمليات وإزالتها",
  "ex": "process creation and deletion — process-management functions for starting and removing processes",
  "exar": "بدء العمليات وإزالتها",
  "type": "Term",
  "options": [
   {
    "text": "system viewpoint",
    "correct": false
   },
   {
    "text": "process creation and deletion",
    "correct": true
   },
   {
    "text": "mass-storage management",
    "correct": false
   },
   {
    "text": "process communication",
    "correct": false
   }
  ]
 },
 {
  "id": "t1-28",
  "w": 1,
  "n": 28,
  "p": 9,
  "key": "A",
  "stem": "Which statement best describes process synchronization?",
  "ar": "أي عبارة تصف مصطلح ⁦process synchronization⁩ بصورة أدق؟",
  "ex": "process synchronization — coordination mechanism provided by process management for cooperating activities",
  "exar": "تنسيق وصول العمليات إلى البيانات المشتركة",
  "type": "Description",
  "options": [
   {
    "text": "coordination mechanism provided by process management for cooperating activities",
    "correct": true
   },
   {
    "text": "An OS role that supervises program execution and prevents errors or improper resource use",
    "correct": false
   },
   {
    "text": "Software that uses computer resources to solve user problems",
    "correct": false
   },
   {
    "text": "perspective in which OS priorities vary with the computing environment",
    "correct": false
   }
  ]
 },
 {
  "id": "t1-29",
  "w": 1,
  "n": 29,
  "p": 9,
  "key": "C",
  "stem": "Which term best matches this description: mechanism that allows processes to exchange information?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ تمكين العمليات من تبادل المعلومات",
  "ex": "process communication — mechanism that allows processes to exchange information",
  "exar": "تمكين العمليات من تبادل المعلومات",
  "type": "Term",
  "options": [
   {
    "text": "computer system",
    "correct": false
   },
   {
    "text": "timer",
    "correct": false
   },
   {
    "text": "process communication",
    "correct": true
   },
   {
    "text": "process management",
    "correct": false
   }
  ]
 },
 {
  "id": "t1-30",
  "w": 1,
  "n": 30,
  "p": 9,
  "key": "D",
  "stem": "Which statement best describes common I/O interface?",
  "ar": "أي عبارة تصف مصطلح ⁦common I/O interface⁩ بصورة أدق؟",
  "ex": "common I/O interface — OS abstraction that hides device-specific complexity behind common operations",
  "exar": "عمليات موحّدة للوصول إلى أجهزة مختلفة",
  "type": "Description",
  "options": [
   {
    "text": "Tracking, allocating, and deallocating main memory and deciding what resides in it",
    "correct": false
   },
   {
    "text": "The core part of the operating system that remains running and executes privileged operations",
    "correct": false
   },
   {
    "text": "The CPU, memory, storage, and I/O devices that provide basic computing resources",
    "correct": false
   },
   {
    "text": "OS abstraction that hides device-specific complexity behind common operations",
    "correct": true
   }
  ]
 },
 {
  "id": "t2-1",
  "w": 2,
  "n": 1,
  "p": 19,
  "key": "C",
  "stem": "Which term best matches this description: The means that determines how a function or operation is performed?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ تحديد كيفية تنفيذ العملية",
  "ex": "mechanism — The means that determines how a function or operation is performed",
  "exar": "تحديد كيفية تنفيذ العملية",
  "type": "Term",
  "options": [
   {
    "text": "monolithic structure",
    "correct": false
   },
   {
    "text": "performance trade-off",
    "correct": false
   },
   {
    "text": "mechanism",
    "correct": true
   },
   {
    "text": "fault isolation",
    "correct": false
   }
  ]
 },
 {
  "id": "t2-2",
  "w": 2,
  "n": 2,
  "p": 19,
  "key": "D",
  "stem": "Which statement best describes user space?",
  "ar": "أي عبارة تصف مصطلح ⁦user space⁩ بصورة أدق؟",
  "ex": "user space — Nonprivileged address space in which applications and many services execute",
  "exar": "منطقة تشغيل التطبيقات محدودة الامتيازات",
  "type": "Description",
  "options": [
   {
    "text": "Extra cost incurred when separated components exchange messages or data",
    "correct": false
   },
   {
    "text": "A design compromise in which improving one property may reduce another",
    "correct": false
   },
   {
    "text": "OS organization in which functionality is arranged in levels with defined interfaces",
    "correct": false
   },
   {
    "text": "Nonprivileged address space in which applications and many services execute",
    "correct": true
   }
  ]
 },
 {
  "id": "t2-3",
  "w": 2,
  "n": 3,
  "p": 19,
  "key": "C",
  "stem": "Which term best matches this description: OS organization placing much kernel functionality in one privileged address space?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ جمع معظم الخدمات داخل فضاء نواة واحد",
  "ex": "monolithic structure — OS organization placing much kernel functionality in one privileged address space",
  "exar": "جمع معظم الخدمات داخل فضاء نواة واحد",
  "type": "Term",
  "options": [
   {
    "text": "layered approach",
    "correct": false
   },
   {
    "text": "loadable kernel module",
    "correct": false
   },
   {
    "text": "monolithic structure",
    "correct": true
   },
   {
    "text": "mechanism",
    "correct": false
   }
  ]
 },
 {
  "id": "t2-4",
  "w": 2,
  "n": 4,
  "p": 19,
  "key": "D",
  "stem": "Which statement best describes performance trade-off?",
  "ar": "أي عبارة تصف مصطلح ⁦performance trade-off⁩ بصورة أدق؟",
  "ex": "performance trade-off — A design compromise in which improving one property may reduce another",
  "exar": "الموازنة بين السرعة ومزايا التصميم الأخرى",
  "type": "Description",
  "options": [
   {
    "text": "Division of a complex system into components with clear responsibilities",
    "correct": false
   },
   {
    "text": "Design objectives such as convenience, reliability, safety, and speed",
    "correct": false
   },
   {
    "text": "Kernel component that can be dynamically added or removed",
    "correct": false
   },
   {
    "text": "A design compromise in which improving one property may reduce another",
    "correct": true
   }
  ]
 },
 {
  "id": "t2-5",
  "w": 2,
  "n": 5,
  "p": 20,
  "key": "A",
  "stem": "Which term best matches this description: Translation of OS design into working software using suitable languages and techniques?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ تحويل التصميم إلى شيفرة عاملة",
  "ex": "implementation — Translation of OS design into working software using suitable languages and techniques",
  "exar": "تحويل التصميم إلى شيفرة عاملة",
  "type": "Term",
  "options": [
   {
    "text": "implementation",
    "correct": true
   },
   {
    "text": "monolithic structure",
    "correct": false
   },
   {
    "text": "interface",
    "correct": false
   },
   {
    "text": "efficiency",
    "correct": false
   }
  ]
 },
 {
  "id": "t2-6",
  "w": 2,
  "n": 6,
  "p": 20,
  "key": "B",
  "stem": "Which statement best describes microkernel?",
  "ar": "أي عبارة تصف مصطلح ⁦microkernel⁩ بصورة أدق؟",
  "ex": "microkernel — OS structure that keeps a minimal set of mechanisms in the kernel and moves other services to user space",
  "exar": "إبقاء الآليات الأساسية بالنواة ونقل خدمات لفضاء المستخدم",
  "type": "Description",
  "options": [
   {
    "text": "Design objectives such as maintainability, flexibility, correctness, and efficiency",
    "correct": false
   },
   {
    "text": "OS structure that keeps a minimal set of mechanisms in the kernel and moves other services to user space",
    "correct": true
   },
   {
    "text": "ability to add or remove kernel services while the system is running",
    "correct": false
   },
   {
    "text": "The rule that determines what decision or choice should be made",
    "correct": false
   }
  ]
 },
 {
  "id": "t2-7",
  "w": 2,
  "n": 7,
  "p": 20,
  "key": "C",
  "stem": "Which term best matches this description: Limiting the effect of a component failure on the rest of the system?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ حصر أثر العطل في مكوّن محدد",
  "ex": "fault isolation — Limiting the effect of a component failure on the rest of the system",
  "exar": "حصر أثر العطل في مكوّن محدد",
  "type": "Term",
  "options": [
   {
    "text": "policy-mechanism separation",
    "correct": false
   },
   {
    "text": "convenience",
    "correct": false
   },
   {
    "text": "fault isolation",
    "correct": true
   },
   {
    "text": "correctness",
    "correct": false
   }
  ]
 },
 {
  "id": "t2-8",
  "w": 2,
  "n": 8,
  "p": 20,
  "key": "A",
  "stem": "Which statement best describes loadable kernel module?",
  "ar": "أي عبارة تصف مصطلح ⁦loadable kernel module⁩ بصورة أدق؟",
  "ex": "loadable kernel module — Kernel component that can be dynamically added or removed",
  "exar": "مكوّن يضاف للنواة ويزال أثناء التشغيل",
  "type": "Description",
  "options": [
   {
    "text": "Kernel component that can be dynamically added or removed",
    "correct": true
   },
   {
    "text": "system/developer goal that the OS behave according to its specification",
    "correct": false
   },
   {
    "text": "Limiting the effect of a component failure on the rest of the system",
    "correct": false
   },
   {
    "text": "language choice that generally improves portability and maintainability",
    "correct": false
   }
  ]
 },
 {
  "id": "t2-9",
  "w": 2,
  "n": 9,
  "p": 21,
  "key": "D",
  "stem": "Which term best matches this description: The rule that determines what decision or choice should be made?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ تحديد القرار الواجب اتخاذه",
  "ex": "policy — The rule that determines what decision or choice should be made",
  "exar": "تحديد القرار الواجب اتخاذه",
  "type": "Term",
  "options": [
   {
    "text": "user space",
    "correct": false
   },
   {
    "text": "portability",
    "correct": false
   },
   {
    "text": "kernel space",
    "correct": false
   },
   {
    "text": "policy",
    "correct": true
   }
  ]
 },
 {
  "id": "t2-10",
  "w": 2,
  "n": 10,
  "p": 21,
  "key": "A",
  "stem": "Which statement best describes interface?",
  "ar": "أي عبارة تصف مصطلح ⁦interface⁩ بصورة أدق؟",
  "ex": "interface — Defined boundary through which software components communicate",
  "exar": "حد يحدد طريقة تفاعل المكونات",
  "type": "Description",
  "options": [
   {
    "text": "Defined boundary through which software components communicate",
    "correct": true
   },
   {
    "text": "OS organization in which functionality is arranged in levels with defined interfaces",
    "correct": false
   },
   {
    "text": "Extra cost incurred when separated components exchange messages or data",
    "correct": false
   },
   {
    "text": "A design compromise in which improving one property may reduce another",
    "correct": false
   }
  ]
 },
 {
  "id": "t2-11",
  "w": 2,
  "n": 11,
  "p": 21,
  "key": "D",
  "stem": "Which term best matches this description: Extra cost incurred when separated components exchange messages or data?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ زمن إضافي لتبادل الرسائل بين المكونات",
  "ex": "communication overhead — Extra cost incurred when separated components exchange messages or data",
  "exar": "زمن إضافي لتبادل الرسائل بين المكونات",
  "type": "Term",
  "options": [
   {
    "text": "user goals",
    "correct": false
   },
   {
    "text": "higher-level implementation language",
    "correct": false
   },
   {
    "text": "policy",
    "correct": false
   },
   {
    "text": "communication overhead",
    "correct": true
   }
  ]
 },
 {
  "id": "t2-12",
  "w": 2,
  "n": 12,
  "p": 21,
  "key": "B",
  "stem": "Which statement best describes layered approach?",
  "ar": "أي عبارة تصف مصطلح ⁦layered approach⁩ بصورة أدق؟",
  "ex": "layered approach — OS organization in which functionality is arranged in levels with defined interfaces",
  "exar": "طبقات تستعمل خدمات ما تحتها",
  "type": "Description",
  "options": [
   {
    "text": "Design objectives such as convenience, reliability, safety, and speed",
    "correct": false
   },
   {
    "text": "OS organization in which functionality is arranged in levels with defined interfaces",
    "correct": true
   },
   {
    "text": "Privileged address space in which kernel components execute",
    "correct": false
   },
   {
    "text": "Division of a complex system into components with clear responsibilities",
    "correct": false
   }
  ]
 },
 {
  "id": "t2-13",
  "w": 2,
  "n": 13,
  "p": 21,
  "key": "A",
  "stem": "Which term best matches this description: Division of a complex system into components with clear responsibilities?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ تقسيم النظام إلى مكونات مستقلة نسبياً",
  "ex": "modularity — Division of a complex system into components with clear responsibilities",
  "exar": "تقسيم النظام إلى مكونات مستقلة نسبياً",
  "type": "Term",
  "options": [
   {
    "text": "modularity",
    "correct": true
   },
   {
    "text": "layered approach",
    "correct": false
   },
   {
    "text": "monolithic structure",
    "correct": false
   },
   {
    "text": "component responsibility",
    "correct": false
   }
  ]
 },
 {
  "id": "t2-14",
  "w": 2,
  "n": 14,
  "p": 22,
  "key": "A",
  "stem": "Which statement best describes maintainability?",
  "ar": "أي عبارة تصف مصطلح ⁦maintainability⁩ بصورة أدق؟",
  "ex": "maintainability — Ease with which software can be corrected, updated, and extended",
  "exar": "سهولة تصحيح البرامج وتحديثها وتوسيعها",
  "type": "Description",
  "options": [
   {
    "text": "Ease with which software can be corrected, updated, and extended",
    "correct": true
   },
   {
    "text": "Limiting the effect of a component failure on the rest of the system",
    "correct": false
   },
   {
    "text": "OS organization in which functionality is arranged in levels with defined interfaces",
    "correct": false
   },
   {
    "text": "system/developer goal of using resources with low unnecessary cost",
    "correct": false
   }
  ]
 },
 {
  "id": "t2-15",
  "w": 2,
  "n": 15,
  "p": 22,
  "key": "B",
  "stem": "Which term best matches this description: OS structure that combines features of multiple structural approaches?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ دمج أكثر من أسلوب لبناء النظام",
  "ex": "hybrid system — OS structure that combines features of multiple structural approaches",
  "exar": "دمج أكثر من أسلوب لبناء النظام",
  "type": "Term",
  "options": [
   {
    "text": "communication overhead",
    "correct": false
   },
   {
    "text": "hybrid system",
    "correct": true
   },
   {
    "text": "microkernel",
    "correct": false
   },
   {
    "text": "system goals",
    "correct": false
   }
  ]
 },
 {
  "id": "t2-16",
  "w": 2,
  "n": 16,
  "p": 22,
  "key": "C",
  "stem": "Which statement best describes policy-mechanism separation?",
  "ar": "أي عبارة تصف مصطلح ⁦policy-mechanism separation⁩ بصورة أدق؟",
  "ex": "policy-mechanism separation — Design principle that allows policies to change without redesigning the basic mechanism",
  "exar": "فصل القرار عن طريقة تنفيذه",
  "type": "Description",
  "options": [
   {
    "text": "Nonprivileged address space in which applications and many services execute",
    "correct": false
   },
   {
    "text": "Defined boundary through which software components communicate",
    "correct": false
   },
   {
    "text": "Design principle that allows policies to change without redesigning the basic mechanism",
    "correct": true
   },
   {
    "text": "defined function assigned to an OS component in a structured design",
    "correct": false
   }
  ]
 },
 {
  "id": "t2-17",
  "w": 2,
  "n": 17,
  "p": 22,
  "key": "B",
  "stem": "Which term best matches this description: Ease with which system software can be moved to different hardware or platforms?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ سهولة نقل النظام بين منصات مختلفة",
  "ex": "portability — Ease with which system software can be moved to different hardware or platforms",
  "exar": "سهولة نقل النظام بين منصات مختلفة",
  "type": "Term",
  "options": [
   {
    "text": "policy",
    "correct": false
   },
   {
    "text": "portability",
    "correct": true
   },
   {
    "text": "monolithic structure",
    "correct": false
   },
   {
    "text": "microkernel",
    "correct": false
   }
  ]
 },
 {
  "id": "t2-18",
  "w": 2,
  "n": 18,
  "p": 23,
  "key": "D",
  "stem": "Which statement best describes user goals?",
  "ar": "أي عبارة تصف مصطلح ⁦user goals⁩ بصورة أدق؟",
  "ex": "user goals — Design objectives such as convenience, reliability, safety, and speed",
  "exar": "السهولة والسرعة والأمان والاعتمادية للمستخدم",
  "type": "Description",
  "options": [
   {
    "text": "language choice that generally improves portability and maintainability",
    "correct": false
   },
   {
    "text": "Extra cost incurred when separated components exchange messages or data",
    "correct": false
   },
   {
    "text": "code retained where direct hardware control or exceptional performance is required",
    "correct": false
   },
   {
    "text": "Design objectives such as convenience, reliability, safety, and speed",
    "correct": true
   }
  ]
 },
 {
  "id": "t2-19",
  "w": 2,
  "n": 19,
  "p": 23,
  "key": "B",
  "stem": "Which term best matches this description: Design objectives such as maintainability, flexibility, correctness, and efficiency?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ الكفاءة والصحة والمرونة وسهولة الصيانة للمصمم",
  "ex": "system goals — Design objectives such as maintainability, flexibility, correctness, and efficiency",
  "exar": "الكفاءة والصحة والمرونة وسهولة الصيانة للمصمم",
  "type": "Term",
  "options": [
   {
    "text": "dynamic module loading",
    "correct": false
   },
   {
    "text": "system goals",
    "correct": true
   },
   {
    "text": "kernel space",
    "correct": false
   },
   {
    "text": "efficiency",
    "correct": false
   }
  ]
 },
 {
  "id": "t2-20",
  "w": 2,
  "n": 20,
  "p": 23,
  "key": "A",
  "stem": "Which statement best describes kernel space?",
  "ar": "أي عبارة تصف مصطلح ⁦kernel space⁩ بصورة أدق؟",
  "ex": "kernel space — Privileged address space in which kernel components execute",
  "exar": "منطقة تنفيذ شيفرة النظام ذات الامتيازات",
  "type": "Description",
  "options": [
   {
    "text": "Privileged address space in which kernel components execute",
    "correct": true
   },
   {
    "text": "Division of a complex system into components with clear responsibilities",
    "correct": false
   },
   {
    "text": "balance among efficiency, modularity, isolation, and communication cost in OS organization",
    "correct": false
   },
   {
    "text": "requirements shaped by hardware characteristics and the intended system type",
    "correct": false
   }
  ]
 },
 {
  "id": "t2-21",
  "w": 2,
  "n": 21,
  "p": 23,
  "key": "C",
  "stem": "Which term best matches this description: requirements shaped by hardware characteristics and the intended system type?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ تحديد أهداف النظام ومتطلباته قبل بنائه",
  "ex": "design specification — requirements shaped by hardware characteristics and the intended system type",
  "exar": "تحديد أهداف النظام ومتطلباته قبل بنائه",
  "type": "Term",
  "options": [
   {
    "text": "convenience",
    "correct": false
   },
   {
    "text": "dynamic module loading",
    "correct": false
   },
   {
    "text": "design specification",
    "correct": true
   },
   {
    "text": "mechanism",
    "correct": false
   }
  ]
 },
 {
  "id": "t2-22",
  "w": 2,
  "n": 22,
  "p": 23,
  "key": "D",
  "stem": "Which statement best describes convenience?",
  "ar": "أي عبارة تصف مصطلح ⁦convenience⁩ بصورة أدق؟",
  "ex": "convenience — user-oriented design goal that makes the system easier to use",
  "exar": "سهولة استخدام النظام",
  "type": "Description",
  "options": [
   {
    "text": "Limiting the effect of a component failure on the rest of the system",
    "correct": false
   },
   {
    "text": "balance among efficiency, modularity, isolation, and communication cost in OS organization",
    "correct": false
   },
   {
    "text": "ability to add or remove kernel services while the system is running",
    "correct": false
   },
   {
    "text": "user-oriented design goal that makes the system easier to use",
    "correct": true
   }
  ]
 },
 {
  "id": "t2-23",
  "w": 2,
  "n": 23,
  "p": 24,
  "key": "D",
  "stem": "Which term best matches this description: design goal concerned with dependable system operation?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ العمل بصورة مستقرة يمكن الاعتماد عليها",
  "ex": "reliability — design goal concerned with dependable system operation",
  "exar": "العمل بصورة مستقرة يمكن الاعتماد عليها",
  "type": "Term",
  "options": [
   {
    "text": "hybrid system",
    "correct": false
   },
   {
    "text": "kernel space",
    "correct": false
   },
   {
    "text": "portability",
    "correct": false
   },
   {
    "text": "reliability",
    "correct": true
   }
  ]
 },
 {
  "id": "t2-24",
  "w": 2,
  "n": 24,
  "p": 24,
  "key": "A",
  "stem": "Which statement best describes correctness?",
  "ar": "أي عبارة تصف مصطلح ⁦correctness⁩ بصورة أدق؟",
  "ex": "correctness — system/developer goal that the OS behave according to its specification",
  "exar": "العمل وفق المواصفات المطلوبة",
  "type": "Description",
  "options": [
   {
    "text": "system/developer goal that the OS behave according to its specification",
    "correct": true
   },
   {
    "text": "design goal concerned with dependable system operation",
    "correct": false
   },
   {
    "text": "requirements shaped by hardware characteristics and the intended system type",
    "correct": false
   },
   {
    "text": "OS organization in which functionality is arranged in levels with defined interfaces",
    "correct": false
   }
  ]
 },
 {
  "id": "t2-25",
  "w": 2,
  "n": 25,
  "p": 24,
  "key": "B",
  "stem": "Which term best matches this description: system/developer goal of using resources with low unnecessary cost?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ الاستفادة من الموارد بأقل هدر",
  "ex": "efficiency — system/developer goal of using resources with low unnecessary cost",
  "exar": "الاستفادة من الموارد بأقل هدر",
  "type": "Term",
  "options": [
   {
    "text": "low-level implementation code",
    "correct": false
   },
   {
    "text": "efficiency",
    "correct": true
   },
   {
    "text": "reliability",
    "correct": false
   },
   {
    "text": "loadable kernel module",
    "correct": false
   }
  ]
 },
 {
  "id": "t2-26",
  "w": 2,
  "n": 26,
  "p": 24,
  "key": "A",
  "stem": "Which statement best describes higher-level implementation language?",
  "ar": "أي عبارة تصف مصطلح ⁦higher-level implementation language⁩ بصورة أدق؟",
  "ex": "higher-level implementation language — language choice that generally improves portability and maintainability",
  "exar": "لغة مثل C تسهّل الصيانة والنقل",
  "type": "Description",
  "options": [
   {
    "text": "language choice that generally improves portability and maintainability",
    "correct": true
   },
   {
    "text": "user-oriented design goal that makes the system easier to use",
    "correct": false
   },
   {
    "text": "OS structure that keeps a minimal set of mechanisms in the kernel and moves other services to user space",
    "correct": false
   },
   {
    "text": "system/developer goal that the OS behave according to its specification",
    "correct": false
   }
  ]
 },
 {
  "id": "t2-27",
  "w": 2,
  "n": 27,
  "p": 25,
  "key": "C",
  "stem": "Which term best matches this description: code retained where direct hardware control or exceptional performance is required?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ شيفرة قريبة من العتاد للتحكم المباشر",
  "ex": "low-level implementation code — code retained where direct hardware control or exceptional performance is required",
  "exar": "شيفرة قريبة من العتاد للتحكم المباشر",
  "type": "Term",
  "options": [
   {
    "text": "modularity",
    "correct": false
   },
   {
    "text": "structural trade-off",
    "correct": false
   },
   {
    "text": "low-level implementation code",
    "correct": true
   },
   {
    "text": "reliability",
    "correct": false
   }
  ]
 },
 {
  "id": "t2-28",
  "w": 2,
  "n": 28,
  "p": 25,
  "key": "B",
  "stem": "Which statement best describes component responsibility?",
  "ar": "أي عبارة تصف مصطلح ⁦component responsibility⁩ بصورة أدق؟",
  "ex": "component responsibility — defined function assigned to an OS component in a structured design",
  "exar": "المهمة المحددة لكل جزء من النظام",
  "type": "Description",
  "options": [
   {
    "text": "Design principle that allows policies to change without redesigning the basic mechanism",
    "correct": false
   },
   {
    "text": "defined function assigned to an OS component in a structured design",
    "correct": true
   },
   {
    "text": "balance among efficiency, modularity, isolation, and communication cost in OS organization",
    "correct": false
   },
   {
    "text": "Defined boundary through which software components communicate",
    "correct": false
   }
  ]
 },
 {
  "id": "t2-29",
  "w": 2,
  "n": 29,
  "p": 25,
  "key": "B",
  "stem": "Which term best matches this description: ability to add or remove kernel services while the system is running?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ إضافة وحدة للنواة أثناء التشغيل",
  "ex": "dynamic module loading — ability to add or remove kernel services while the system is running",
  "exar": "إضافة وحدة للنواة أثناء التشغيل",
  "type": "Term",
  "options": [
   {
    "text": "user goals",
    "correct": false
   },
   {
    "text": "dynamic module loading",
    "correct": true
   },
   {
    "text": "hybrid system",
    "correct": false
   },
   {
    "text": "correctness",
    "correct": false
   }
  ]
 },
 {
  "id": "t2-30",
  "w": 2,
  "n": 30,
  "p": 25,
  "key": "C",
  "stem": "Which statement best describes structural trade-off?",
  "ar": "أي عبارة تصف مصطلح ⁦structural trade-off⁩ بصورة أدق؟",
  "ex": "structural trade-off — balance among efficiency, modularity, isolation, and communication cost in OS organization",
  "exar": "الموازنة بين كفاءة البنية وعزلها ومرونتها",
  "type": "Description",
  "options": [
   {
    "text": "Nonprivileged address space in which applications and many services execute",
    "correct": false
   },
   {
    "text": "A design compromise in which improving one property may reduce another",
    "correct": false
   },
   {
    "text": "balance among efficiency, modularity, isolation, and communication cost in OS organization",
    "correct": true
   },
   {
    "text": "OS structure that combines features of multiple structural approaches",
    "correct": false
   }
  ]
 },
 {
  "id": "t3-1",
  "w": 3,
  "n": 1,
  "p": 35,
  "key": "A",
  "stem": "Which term best matches this description: Controlling access of processes or users to system resources?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ ضبط من يحق له استعمال الموارد",
  "ex": "protection — Controlling access of processes or users to system resources",
  "exar": "ضبط من يحق له استعمال الموارد",
  "type": "Term",
  "options": [
   {
    "text": "protection",
    "correct": true
   },
   {
    "text": "authentication",
    "correct": false
   },
   {
    "text": "application request",
    "correct": false
   },
   {
    "text": "file creation and deletion",
    "correct": false
   }
  ]
 },
 {
  "id": "t3-2",
  "w": 3,
  "n": 2,
  "p": 35,
  "key": "B",
  "stem": "Which statement best describes communications?",
  "ar": "أي عبارة تصف مصطلح ⁦communications⁩ بصورة أدق؟",
  "ex": "communications — OS support for processes to exchange information",
  "exar": "تبادل المعلومات بين العمليات",
  "type": "Description",
  "options": [
   {
    "text": "file-system services that create new files and remove existing ones",
    "correct": false
   },
   {
    "text": "OS support for processes to exchange information",
    "correct": true
   },
   {
    "text": "Visual interface using windows, icons, menus, and pointing or touch interaction",
    "correct": false
   },
   {
    "text": "OS activity that detects and responds to hardware or software errors",
    "correct": false
   }
  ]
 },
 {
  "id": "t3-3",
  "w": 3,
  "n": 3,
  "p": 35,
  "key": "C",
  "stem": "Which term best matches this description: Program that accepts user commands and arranges for their execution?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ استقبال الأوامر النصية وتنفيذها",
  "ex": "command interpreter — Program that accepts user commands and arranges for their execution",
  "exar": "استقبال الأوامر النصية وتنفيذها",
  "type": "Term",
  "options": [
   {
    "text": "error detection",
    "correct": false
   },
   {
    "text": "file-system manipulation",
    "correct": false
   },
   {
    "text": "command interpreter",
    "correct": true
   },
   {
    "text": "file read and write",
    "correct": false
   }
  ]
 },
 {
  "id": "t3-4",
  "w": 3,
  "n": 4,
  "p": 35,
  "key": "B",
  "stem": "Which statement best describes command-line interface?",
  "ar": "أي عبارة تصف مصطلح ⁦command-line interface⁩ بصورة أدق؟",
  "ex": "command-line interface — Text-based interface in which users enter commands",
  "exar": "واجهة تعتمد كتابة الأوامر",
  "type": "Description",
  "options": [
   {
    "text": "OS service that loads a program into memory, runs it, and handles normal or abnormal termination",
    "correct": false
   },
   {
    "text": "Text-based interface in which users enter commands",
    "correct": true
   },
   {
    "text": "Defending system resources and information from unauthorized access or attack",
    "correct": false
   },
   {
    "text": "OS services that allow programs to interact with input/output devices",
    "correct": false
   }
  ]
 },
 {
  "id": "t3-5",
  "w": 3,
  "n": 5,
  "p": 36,
  "key": "C",
  "stem": "Which term best matches this description: OS services that allow programs to interact with input/output devices?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ وصول منظم للملفات والأجهزة",
  "ex": "I/O operations — OS services that allow programs to interact with input/output devices",
  "exar": "وصول منظم للملفات والأجهزة",
  "type": "Term",
  "options": [
   {
    "text": "interface-to-service relationship",
    "correct": false
   },
   {
    "text": "kernel interface boundary",
    "correct": false
   },
   {
    "text": "I/O operations",
    "correct": true
   },
   {
    "text": "file read and write",
    "correct": false
   }
  ]
 },
 {
  "id": "t3-6",
  "w": 3,
  "n": 6,
  "p": 36,
  "key": "A",
  "stem": "Which statement best describes user interface?",
  "ar": "أي عبارة تصف مصطلح ⁦user interface⁩ بصورة أدق؟",
  "ex": "user interface — Means by which a user interacts with the operating system",
  "exar": "وسيلة يطلب بها المستخدم خدمات النظام",
  "type": "Description",
  "options": [
   {
    "text": "Means by which a user interacts with the operating system",
    "correct": true
   },
   {
    "text": "Service primarily supporting efficient, safe management of the computer system",
    "correct": false
   },
   {
    "text": "Service directly helping users or applications perform work",
    "correct": false
   },
   {
    "text": "file-system services that create new files and remove existing ones",
    "correct": false
   }
  ]
 },
 {
  "id": "t3-7",
  "w": 3,
  "n": 7,
  "p": 36,
  "key": "A",
  "stem": "Which term best matches this description: Interface designed for direct interaction through a touch-sensitive display?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ واجهة تعتمد اللمس والإيماءات",
  "ex": "touch interface — Interface designed for direct interaction through a touch-sensitive display",
  "exar": "واجهة تعتمد اللمس والإيماءات",
  "type": "Term",
  "options": [
   {
    "text": "touch interface",
    "correct": true
   },
   {
    "text": "protection",
    "correct": false
   },
   {
    "text": "memory resource allocation",
    "correct": false
   },
   {
    "text": "file-system manipulation",
    "correct": false
   }
  ]
 },
 {
  "id": "t3-8",
  "w": 3,
  "n": 8,
  "p": 36,
  "key": "D",
  "stem": "Which statement best describes kernel interface boundary?",
  "ar": "أي عبارة تصف مصطلح ⁦kernel interface boundary⁩ بصورة أدق؟",
  "ex": "kernel interface boundary — The protected boundary separating ordinary user interaction from privileged OS execution",
  "exar": "الفاصل بين تفاعل المستخدم وآليات النواة المحمية",
  "type": "Description",
  "options": [
   {
    "text": "Recording and tracking resource usage",
    "correct": false
   },
   {
    "text": "Service directly helping users or applications perform work",
    "correct": false
   },
   {
    "text": "user interfaces request operations that ultimately rely on OS services and system calls",
    "correct": false
   },
   {
    "text": "The protected boundary separating ordinary user interaction from privileged OS execution",
    "correct": true
   }
  ]
 },
 {
  "id": "t3-9",
  "w": 3,
  "n": 9,
  "p": 37,
  "key": "B",
  "stem": "Which term best matches this description: Process of verifying an identity before access is granted?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ التحقق من هوية المستخدم",
  "ex": "authentication — Process of verifying an identity before access is granted",
  "exar": "التحقق من هوية المستخدم",
  "type": "Term",
  "options": [
   {
    "text": "user-oriented service",
    "correct": false
   },
   {
    "text": "authentication",
    "correct": true
   },
   {
    "text": "kernel interface boundary",
    "correct": false
   },
   {
    "text": "file-system manipulation",
    "correct": false
   }
  ]
 },
 {
  "id": "t3-10",
  "w": 3,
  "n": 10,
  "p": 37,
  "key": "A",
  "stem": "Which statement best describes security?",
  "ar": "أي عبارة تصف مصطلح ⁦security⁩ بصورة أدق؟",
  "ex": "security — Defending system resources and information from unauthorized access or attack",
  "exar": "حماية النظام من الوصول غير المصرح به",
  "type": "Description",
  "options": [
   {
    "text": "Defending system resources and information from unauthorized access or attack",
    "correct": true
   },
   {
    "text": "Services for creating, deleting, reading, writing, searching, and managing files",
    "correct": false
   },
   {
    "text": "OS facility that lets programs request input and output operations",
    "correct": false
   },
   {
    "text": "Means by which a user interacts with the operating system",
    "correct": false
   }
  ]
 },
 {
  "id": "t3-11",
  "w": 3,
  "n": 11,
  "p": 37,
  "key": "D",
  "stem": "Which term best matches this description: Recording and tracking resource usage?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ تسجيل استهلاك الموارد للإحصاء والفوترة",
  "ex": "accounting — Recording and tracking resource usage",
  "exar": "تسجيل استهلاك الموارد للإحصاء والفوترة",
  "type": "Term",
  "options": [
   {
    "text": "I/O service",
    "correct": false
   },
   {
    "text": "authentication",
    "correct": false
   },
   {
    "text": "user interface",
    "correct": false
   },
   {
    "text": "accounting",
    "correct": true
   }
  ]
 },
 {
  "id": "t3-12",
  "w": 3,
  "n": 12,
  "p": 37,
  "key": "C",
  "stem": "Which statement best describes resource allocation?",
  "ar": "أي عبارة تصف مصطلح ⁦resource allocation⁩ بصورة أدق؟",
  "ex": "resource allocation — Distribution of CPU, memory, storage, and I/O resources among competing users or processes",
  "exar": "توزيع الموارد على العمليات والمستخدمين",
  "type": "Description",
  "options": [
   {
    "text": "assignment of main-memory space among processes",
    "correct": false
   },
   {
    "text": "Means by which a user interacts with the operating system",
    "correct": false
   },
   {
    "text": "Distribution of CPU, memory, storage, and I/O resources among competing users or processes",
    "correct": true
   },
   {
    "text": "protection mechanism that regulates which users or processes may use resources",
    "correct": false
   }
  ]
 },
 {
  "id": "t3-13",
  "w": 3,
  "n": 13,
  "p": 37,
  "key": "B",
  "stem": "Which term best matches this description: Services for creating, deleting, reading, writing, searching, and managing files?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ إنشاء الملفات وقراءتها وتنظيمها وحذفها",
  "ex": "file-system manipulation — Services for creating, deleting, reading, writing, searching, and managing files",
  "exar": "إنشاء الملفات وقراءتها وتنظيمها وحذفها",
  "type": "Term",
  "options": [
   {
    "text": "kernel interface boundary",
    "correct": false
   },
   {
    "text": "file-system manipulation",
    "correct": true
   },
   {
    "text": "command-line interface",
    "correct": false
   },
   {
    "text": "program execution",
    "correct": false
   }
  ]
 },
 {
  "id": "t3-14",
  "w": 3,
  "n": 14,
  "p": 38,
  "key": "B",
  "stem": "Which statement best describes graphical user interface?",
  "ar": "أي عبارة تصف مصطلح ⁦graphical user interface⁩ بصورة أدق؟",
  "ex": "graphical user interface — Visual interface using windows, icons, menus, and pointing or touch interaction",
  "exar": "التفاعل بالنوافذ والأيقونات والقوائم",
  "type": "Description",
  "options": [
   {
    "text": "user interfaces request operations that ultimately rely on OS services and system calls",
    "correct": false
   },
   {
    "text": "Visual interface using windows, icons, menus, and pointing or touch interaction",
    "correct": true
   },
   {
    "text": "detection and response to errors in hardware, I/O devices, or programs",
    "correct": false
   },
   {
    "text": "assignment of processor time among competing processes",
    "correct": false
   }
  ]
 },
 {
  "id": "t3-15",
  "w": 3,
  "n": 15,
  "p": 38,
  "key": "D",
  "stem": "Which term best matches this description: Service primarily supporting efficient, safe management of the computer system?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ خدمة تدعم تشغيل النظام بكفاءة وأمان",
  "ex": "system operation service — Service primarily supporting efficient, safe management of the computer system",
  "exar": "خدمة تدعم تشغيل النظام بكفاءة وأمان",
  "type": "Term",
  "options": [
   {
    "text": "command interpreter",
    "correct": false
   },
   {
    "text": "file-system manipulation",
    "correct": false
   },
   {
    "text": "access control",
    "correct": false
   },
   {
    "text": "system operation service",
    "correct": true
   }
  ]
 },
 {
  "id": "t3-16",
  "w": 3,
  "n": 16,
  "p": 38,
  "key": "D",
  "stem": "Which statement best describes program execution?",
  "ar": "أي عبارة تصف مصطلح ⁦program execution⁩ بصورة أدق؟",
  "ex": "program execution — OS service that loads a program into memory, runs it, and handles normal or abnormal termination",
  "exar": "تحميل برنامج وتشغيله ومعالجة انتهائه",
  "type": "Description",
  "options": [
   {
    "text": "detection and response to errors in hardware, I/O devices, or programs",
    "correct": false
   },
   {
    "text": "Process of verifying an identity before access is granted",
    "correct": false
   },
   {
    "text": "accounting information that tracks how system resources are consumed",
    "correct": false
   },
   {
    "text": "OS service that loads a program into memory, runs it, and handles normal or abnormal termination",
    "correct": true
   }
  ]
 },
 {
  "id": "t3-17",
  "w": 3,
  "n": 17,
  "p": 38,
  "key": "C",
  "stem": "Which term best matches this description: A command interpreter that provides a command-line interface to OS services?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ برنامج يستقبل أوامر نصية وينفذها",
  "ex": "shell — A command interpreter that provides a command-line interface to OS services",
  "exar": "برنامج يستقبل أوامر نصية وينفذها",
  "type": "Term",
  "options": [
   {
    "text": "resource-use record",
    "correct": false
   },
   {
    "text": "resource allocation",
    "correct": false
   },
   {
    "text": "shell",
    "correct": true
   },
   {
    "text": "file creation and deletion",
    "correct": false
   }
  ]
 },
 {
  "id": "t3-18",
  "w": 3,
  "n": 18,
  "p": 39,
  "key": "A",
  "stem": "Which statement best describes application request?",
  "ar": "أي عبارة تصف مصطلح ⁦application request⁩ بصورة أدق؟",
  "ex": "application request — An operation initiated by a program that may require an OS service",
  "exar": "عملية يطلبها برنامج وقد تحتاج خدمة من النظام",
  "type": "Description",
  "options": [
   {
    "text": "An operation initiated by a program that may require an OS service",
    "correct": true
   },
   {
    "text": "OS support that allows processes to exchange information",
    "correct": false
   },
   {
    "text": "Visual interface using windows, icons, menus, and pointing or touch interaction",
    "correct": false
   },
   {
    "text": "Service directly helping users or applications perform work",
    "correct": false
   }
  ]
 },
 {
  "id": "t3-19",
  "w": 3,
  "n": 19,
  "p": 39,
  "key": "B",
  "stem": "Which term best matches this description: OS activity that detects and responds to hardware or software errors?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ اكتشاف أخطاء العتاد والبرامج والاستجابة لها",
  "ex": "error detection — OS activity that detects and responds to hardware or software errors",
  "exar": "اكتشاف أخطاء العتاد والبرامج والاستجابة لها",
  "type": "Term",
  "options": [
   {
    "text": "interface-to-service relationship",
    "correct": false
   },
   {
    "text": "error detection",
    "correct": true
   },
   {
    "text": "communications",
    "correct": false
   },
   {
    "text": "I/O operations",
    "correct": false
   }
  ]
 },
 {
  "id": "t3-20",
  "w": 3,
  "n": 20,
  "p": 39,
  "key": "C",
  "stem": "Which statement best describes user-oriented service?",
  "ar": "أي عبارة تصف مصطلح ⁦user-oriented service⁩ بصورة أدق؟",
  "ex": "user-oriented service — Service directly helping users or applications perform work",
  "exar": "خدمة تسهّل عمل المستخدم أو تنفيذ البرامج",
  "type": "Description",
  "options": [
   {
    "text": "protection mechanism that regulates which users or processes may use resources",
    "correct": false
   },
   {
    "text": "OS support for processes to exchange information",
    "correct": false
   },
   {
    "text": "Service directly helping users or applications perform work",
    "correct": true
   },
   {
    "text": "assignment of processor time among competing processes",
    "correct": false
   }
  ]
 },
 {
  "id": "t3-21",
  "w": 3,
  "n": 21,
  "p": 39,
  "key": "B",
  "stem": "Which term best matches this description: OS facility that lets programs request input and output operations?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ إتاحة الوصول المنظم للأجهزة",
  "ex": "I/O service — OS facility that lets programs request input and output operations",
  "exar": "إتاحة الوصول المنظم للأجهزة",
  "type": "Term",
  "options": [
   {
    "text": "application request",
    "correct": false
   },
   {
    "text": "I/O service",
    "correct": true
   },
   {
    "text": "CPU resource allocation",
    "correct": false
   },
   {
    "text": "program execution",
    "correct": false
   }
  ]
 },
 {
  "id": "t3-22",
  "w": 3,
  "n": 22,
  "p": 39,
  "key": "D",
  "stem": "Which statement best describes file creation and deletion?",
  "ar": "أي عبارة تصف مصطلح ⁦file creation and deletion⁩ بصورة أدق؟",
  "ex": "file creation and deletion — file-system services that create new files and remove existing ones",
  "exar": "إضافة ملفات وإزالتها",
  "type": "Description",
  "options": [
   {
    "text": "Controlling access of processes or users to system resources",
    "correct": false
   },
   {
    "text": "Distribution of CPU, memory, storage, and I/O resources among competing users or processes",
    "correct": false
   },
   {
    "text": "A command interpreter that provides a command-line interface to OS services",
    "correct": false
   },
   {
    "text": "file-system services that create new files and remove existing ones",
    "correct": true
   }
  ]
 },
 {
  "id": "t3-23",
  "w": 3,
  "n": 23,
  "p": 40,
  "key": "C",
  "stem": "Which term best matches this description: file-system services that transfer data between a file and a process?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ استرجاع بيانات الملف وتخزينها",
  "ex": "file read and write — file-system services that transfer data between a file and a process",
  "exar": "استرجاع بيانات الملف وتخزينها",
  "type": "Term",
  "options": [
   {
    "text": "accounting",
    "correct": false
   },
   {
    "text": "resource allocation",
    "correct": false
   },
   {
    "text": "file read and write",
    "correct": true
   },
   {
    "text": "kernel interface boundary",
    "correct": false
   }
  ]
 },
 {
  "id": "t3-24",
  "w": 3,
  "n": 24,
  "p": 40,
  "key": "A",
  "stem": "Which statement best describes interprocess communication?",
  "ar": "أي عبارة تصف مصطلح ⁦interprocess communication⁩ بصورة أدق؟",
  "ex": "interprocess communication — OS support that allows processes to exchange information",
  "exar": "تبادل المعلومات بذاكرة مشتركة أو رسائل",
  "type": "Description",
  "options": [
   {
    "text": "OS support that allows processes to exchange information",
    "correct": true
   },
   {
    "text": "Program that accepts user commands and arranges for their execution",
    "correct": false
   },
   {
    "text": "Defending system resources and information from unauthorized access or attack",
    "correct": false
   },
   {
    "text": "Process of verifying an identity before access is granted",
    "correct": false
   }
  ]
 },
 {
  "id": "t3-25",
  "w": 3,
  "n": 25,
  "p": 40,
  "key": "A",
  "stem": "Which term best matches this description: detection and response to errors in hardware, I/O devices, or programs?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ اكتشاف الخلل واتخاذ إجراء مناسب",
  "ex": "system error handling — detection and response to errors in hardware, I/O devices, or programs",
  "exar": "اكتشاف الخلل واتخاذ إجراء مناسب",
  "type": "Term",
  "options": [
   {
    "text": "system error handling",
    "correct": true
   },
   {
    "text": "security",
    "correct": false
   },
   {
    "text": "graphical user interface",
    "correct": false
   },
   {
    "text": "communications",
    "correct": false
   }
  ]
 },
 {
  "id": "t3-26",
  "w": 3,
  "n": 26,
  "p": 40,
  "key": "D",
  "stem": "Which statement best describes CPU resource allocation?",
  "ar": "أي عبارة تصف مصطلح ⁦CPU resource allocation⁩ بصورة أدق؟",
  "ex": "CPU resource allocation — assignment of processor time among competing processes",
  "exar": "تقسيم وقت المعالج بين العمليات",
  "type": "Description",
  "options": [
   {
    "text": "OS services that allow programs to interact with input/output devices",
    "correct": false
   },
   {
    "text": "OS facility that lets programs request input and output operations",
    "correct": false
   },
   {
    "text": "Defending system resources and information from unauthorized access or attack",
    "correct": false
   },
   {
    "text": "assignment of processor time among competing processes",
    "correct": true
   }
  ]
 },
 {
  "id": "t3-27",
  "w": 3,
  "n": 27,
  "p": 41,
  "key": "D",
  "stem": "Which term best matches this description: assignment of main-memory space among processes?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ توزيع مساحة الذاكرة بين البرامج",
  "ex": "memory resource allocation — assignment of main-memory space among processes",
  "exar": "توزيع مساحة الذاكرة بين البرامج",
  "type": "Term",
  "options": [
   {
    "text": "error detection",
    "correct": false
   },
   {
    "text": "system operation service",
    "correct": false
   },
   {
    "text": "application request",
    "correct": false
   },
   {
    "text": "memory resource allocation",
    "correct": true
   }
  ]
 },
 {
  "id": "t3-28",
  "w": 3,
  "n": 28,
  "p": 41,
  "key": "B",
  "stem": "Which statement best describes resource-use record?",
  "ar": "أي عبارة تصف مصطلح ⁦resource-use record⁩ بصورة أدق؟",
  "ex": "resource-use record — accounting information that tracks how system resources are consumed",
  "exar": "بيانات توضح من استهلك الموارد ومقدارها",
  "type": "Description",
  "options": [
   {
    "text": "Interface designed for direct interaction through a touch-sensitive display",
    "correct": false
   },
   {
    "text": "accounting information that tracks how system resources are consumed",
    "correct": true
   },
   {
    "text": "file-system services that transfer data between a file and a process",
    "correct": false
   },
   {
    "text": "Defending system resources and information from unauthorized access or attack",
    "correct": false
   }
  ]
 },
 {
  "id": "t3-29",
  "w": 3,
  "n": 29,
  "p": 41,
  "key": "A",
  "stem": "Which term best matches this description: protection mechanism that regulates which users or processes may use resources?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ تحديد العمليات المسموح بها لكل مستخدم",
  "ex": "access control — protection mechanism that regulates which users or processes may use resources",
  "exar": "تحديد العمليات المسموح بها لكل مستخدم",
  "type": "Term",
  "options": [
   {
    "text": "access control",
    "correct": true
   },
   {
    "text": "shell",
    "correct": false
   },
   {
    "text": "error detection",
    "correct": false
   },
   {
    "text": "file read and write",
    "correct": false
   }
  ]
 },
 {
  "id": "t3-30",
  "w": 3,
  "n": 30,
  "p": 41,
  "key": "C",
  "stem": "Which statement best describes interface-to-service relationship?",
  "ar": "أي عبارة تصف مصطلح ⁦interface-to-service relationship⁩ بصورة أدق؟",
  "ex": "interface-to-service relationship — user interfaces request operations that ultimately rely on OS services and system calls",
  "exar": "الواجهة تستقبل الطلب وتعتمد على خدمات النظام لتنفيذه",
  "type": "Description",
  "options": [
   {
    "text": "OS activity that detects and responds to hardware or software errors",
    "correct": false
   },
   {
    "text": "accounting information that tracks how system resources are consumed",
    "correct": false
   },
   {
    "text": "user interfaces request operations that ultimately rely on OS services and system calls",
    "correct": true
   },
   {
    "text": "OS support that allows processes to exchange information",
    "correct": false
   }
  ]
 },
 {
  "id": "t4-1",
  "w": 4,
  "n": 1,
  "p": 51,
  "key": "D",
  "stem": "Which term best matches this description: Programming interface through which a program requests a service from the operating system?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ طلب خدمة من النواة من خلال واجهة مضبوطة",
  "ex": "system call — Programming interface through which a program requests a service from the operating system",
  "exar": "طلب خدمة من النواة من خلال واجهة مضبوطة",
  "type": "Term",
  "options": [
   {
    "text": "process-control system call",
    "correct": false
   },
   {
    "text": "device-management system call",
    "correct": false
   },
   {
    "text": "communications system call",
    "correct": false
   },
   {
    "text": "system call",
    "correct": true
   }
  ]
 },
 {
  "id": "t4-2",
  "w": 4,
  "n": 2,
  "p": 51,
  "key": "C",
  "stem": "Which statement best describes file-management utility?",
  "ar": "أي عبارة تصف مصطلح ⁦file-management utility⁩ بصورة أدق؟",
  "ex": "file-management utility — System service that manipulates files and directories",
  "exar": "برنامج يساعد على تنظيم الملفات ومعالجتها",
  "type": "Description",
  "options": [
   {
    "text": "System program or utility providing a convenient environment for program development and execution",
    "correct": false
   },
   {
    "text": "Passing system-call parameters directly in processor registers",
    "correct": false
   },
   {
    "text": "System service that manipulates files and directories",
    "correct": true
   },
   {
    "text": "System call used for creating, terminating, loading, executing, or controlling processes",
    "correct": false
   }
  ]
 },
 {
  "id": "t4-3",
  "w": 4,
  "n": 3,
  "p": 51,
  "key": "A",
  "stem": "Which term best matches this description: Compiled machine-code representation whose final memory addresses are not yet fixed?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ شيفرة كائنية يمكن تغيير موقعها قبل التنفيذ",
  "ex": "relocatable object code — Compiled machine-code representation whose final memory addresses are not yet fixed",
  "exar": "شيفرة كائنية يمكن تغيير موقعها قبل التنفيذ",
  "type": "Term",
  "options": [
   {
    "text": "relocatable object code",
    "correct": true
   },
   {
    "text": "process creation call",
    "correct": false
   },
   {
    "text": "information-maintenance system call",
    "correct": false
   },
   {
    "text": "loader",
    "correct": false
   }
  ]
 },
 {
  "id": "t4-4",
  "w": 4,
  "n": 4,
  "p": 51,
  "key": "C",
  "stem": "Which statement best describes loader?",
  "ar": "أي عبارة تصف مصطلح ⁦loader⁩ بصورة أدق؟",
  "ex": "loader — Program that places an executable into memory and prepares it to run",
  "exar": "وضع الملف التنفيذي في الذاكرة وتهيئته للعمل",
  "type": "Description",
  "options": [
   {
    "text": "System service that reports system date, time, users, performance, or similar state",
    "correct": false
   },
   {
    "text": "System service that manipulates files and directories",
    "correct": false
   },
   {
    "text": "Program that places an executable into memory and prepares it to run",
    "correct": true
   },
   {
    "text": "System call used for creating, terminating, loading, executing, or controlling processes",
    "correct": false
   }
  ]
 },
 {
  "id": "t4-5",
  "w": 4,
  "n": 5,
  "p": 52,
  "key": "B",
  "stem": "Which term best matches this description: System call used for operations such as create, open, read, write, reposition, close, or delete?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ نداء لفتح ملف أو قراءته أو تعديله",
  "ex": "file-management system call — System call used for operations such as create, open, read, write, reposition, close, or delete",
  "exar": "نداء لفتح ملف أو قراءته أو تعديله",
  "type": "Term",
  "options": [
   {
    "text": "communications system call",
    "correct": false
   },
   {
    "text": "file-management system call",
    "correct": true
   },
   {
    "text": "load-time relocation",
    "correct": false
   },
   {
    "text": "run-time support",
    "correct": false
   }
  ]
 },
 {
  "id": "t4-6",
  "w": 4,
  "n": 6,
  "p": 52,
  "key": "A",
  "stem": "Which statement best describes memory-block parameter passing?",
  "ar": "أي عبارة تصف مصطلح ⁦memory-block parameter passing⁩ بصورة أدق؟",
  "ex": "memory-block parameter passing — Placing parameters in a memory block and passing its address to the kernel",
  "exar": "حفظ المعاملات بكتلة ذاكرة وتمرير عنوانها",
  "type": "Description",
  "options": [
   {
    "text": "Placing parameters in a memory block and passing its address to the kernel",
    "correct": true
   },
   {
    "text": "process-control operation used to create a new process",
    "correct": false
   },
   {
    "text": "adjustment of relocatable addresses when the loader places a program in memory",
    "correct": false
   },
   {
    "text": "System program or utility providing a convenient environment for program development and execution",
    "correct": false
   }
  ]
 },
 {
  "id": "t4-7",
  "w": 4,
  "n": 7,
  "p": 52,
  "key": "C",
  "stem": "Which term best matches this description: System call related to permissions and controlled resource access?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ نداء للتحكم بالأذونات والوصول",
  "ex": "protection system call — System call related to permissions and controlled resource access",
  "exar": "نداء للتحكم بالأذونات والوصول",
  "type": "Term",
  "options": [
   {
    "text": "system-call interface",
    "correct": false
   },
   {
    "text": "relocatable object code",
    "correct": false
   },
   {
    "text": "protection system call",
    "correct": true
   },
   {
    "text": "parameter passing",
    "correct": false
   }
  ]
 },
 {
  "id": "t4-8",
  "w": 4,
  "n": 8,
  "p": 52,
  "key": "D",
  "stem": "Which statement best describes API?",
  "ar": "أي عبارة تصف مصطلح ⁦API⁩ بصورة أدق؟",
  "ex": "API — Application programming interface commonly used by programs to invoke library or OS-related functions",
  "exar": "مجموعة دوال تستعملها التطبيقات لطلب الخدمات",
  "type": "Description",
  "options": [
   {
    "text": "System call used to obtain or set system and process information",
    "correct": false
   },
   {
    "text": "Passing system-call parameters directly in processor registers",
    "correct": false
   },
   {
    "text": "System call supporting information exchange between processes",
    "correct": false
   },
   {
    "text": "Application programming interface commonly used by programs to invoke library or OS-related functions",
    "correct": true
   }
  ]
 },
 {
  "id": "t4-9",
  "w": 4,
  "n": 9,
  "p": 53,
  "key": "B",
  "stem": "Which term best matches this description: Program that translates source code into object code?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ تحويل الشيفرة المصدرية إلى شيفرة كائنية",
  "ex": "compiler — Program that translates source code into object code",
  "exar": "تحويل الشيفرة المصدرية إلى شيفرة كائنية",
  "type": "Term",
  "options": [
   {
    "text": "system call",
    "correct": false
   },
   {
    "text": "compiler",
    "correct": true
   },
   {
    "text": "dynamic linking",
    "correct": false
   },
   {
    "text": "linker",
    "correct": false
   }
  ]
 },
 {
  "id": "t4-10",
  "w": 4,
  "n": 10,
  "p": 53,
  "key": "B",
  "stem": "Which statement best describes system-call interface?",
  "ar": "أي عبارة تصف مصطلح ⁦system-call interface⁩ بصورة أدق؟",
  "ex": "system-call interface — Mechanism that maps a program request to the appropriate kernel service",
  "exar": "ربط طلب التطبيق بنداء النواة المناسب",
  "type": "Description",
  "options": [
   {
    "text": "transfer of arguments needed by a system call using registers, a memory block, or a stack",
    "correct": false
   },
   {
    "text": "Mechanism that maps a program request to the appropriate kernel service",
    "correct": true
   },
   {
    "text": "library or execution support that helps arrange a program request for a system call",
    "correct": false
   },
   {
    "text": "adjustment of relocatable addresses when the loader places a program in memory",
    "correct": false
   }
  ]
 },
 {
  "id": "t4-11",
  "w": 4,
  "n": 11,
  "p": 53,
  "key": "A",
  "stem": "Which term best matches this description: System program or utility providing a convenient environment for program development and execution?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ برنامج يوفر بيئة للتطوير والتنفيذ",
  "ex": "system service — System program or utility providing a convenient environment for program development and execution",
  "exar": "برنامج يوفر بيئة للتطوير والتنفيذ",
  "type": "Term",
  "options": [
   {
    "text": "system service",
    "correct": true
   },
   {
    "text": "information-maintenance system call",
    "correct": false
   },
   {
    "text": "status information",
    "correct": false
   },
   {
    "text": "device-management system call",
    "correct": false
   }
  ]
 },
 {
  "id": "t4-12",
  "w": 4,
  "n": 12,
  "p": 53,
  "key": "D",
  "stem": "Which statement best describes information-maintenance system call?",
  "ar": "أي عبارة تصف مصطلح ⁦information-maintenance system call⁩ بصورة أدق؟",
  "ex": "information-maintenance system call — System call used to obtain or set system and process information",
  "exar": "نداء يقرأ أو يعدل وقت النظام ومعلوماته",
  "type": "Description",
  "options": [
   {
    "text": "adjustment of relocatable addresses when the loader places a program in memory",
    "correct": false
   },
   {
    "text": "System service that reports system date, time, users, performance, or similar state",
    "correct": false
   },
   {
    "text": "Program that places an executable into memory and prepares it to run",
    "correct": false
   },
   {
    "text": "System call used to obtain or set system and process information",
    "correct": true
   }
  ]
 },
 {
  "id": "t4-13",
  "w": 4,
  "n": 13,
  "p": 53,
  "key": "B",
  "stem": "Which term best matches this description: System call used to request, release, read, write, or control devices?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ نداء لطلب جهاز أو تحريره أو ضبطه",
  "ex": "device-management system call — System call used to request, release, read, write, or control devices",
  "exar": "نداء لطلب جهاز أو تحريره أو ضبطه",
  "type": "Term",
  "options": [
   {
    "text": "executable file",
    "correct": false
   },
   {
    "text": "device-management system call",
    "correct": true
   },
   {
    "text": "API",
    "correct": false
   },
   {
    "text": "dynamic linking",
    "correct": false
   }
  ]
 },
 {
  "id": "t4-14",
  "w": 4,
  "n": 14,
  "p": 54,
  "key": "B",
  "stem": "Which statement best describes stack parameter passing?",
  "ar": "أي عبارة تصف مصطلح ⁦stack parameter passing⁩ بصورة أدق؟",
  "ex": "stack parameter passing — Pushing system-call parameters onto a stack for access by the operating system",
  "exar": "دفع المعاملات إلى المكدس",
  "type": "Description",
  "options": [
   {
    "text": "device-management request that reads, writes, requests, releases, or controls a device",
    "correct": false
   },
   {
    "text": "Pushing system-call parameters onto a stack for access by the operating system",
    "correct": true
   },
   {
    "text": "process-control operation used to create a new process",
    "correct": false
   },
   {
    "text": "Program that translates source code into object code",
    "correct": false
   }
  ]
 },
 {
  "id": "t4-15",
  "w": 4,
  "n": 15,
  "p": 54,
  "key": "A",
  "stem": "Which term best matches this description: Linking approach in which some library resolution is postponed until load time or run time?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ تأجيل حل مراجع المكتبات للتحميل أو التنفيذ",
  "ex": "dynamic linking — Linking approach in which some library resolution is postponed until load time or run time",
  "exar": "تأجيل حل مراجع المكتبات للتحميل أو التنفيذ",
  "type": "Term",
  "options": [
   {
    "text": "dynamic linking",
    "correct": true
   },
   {
    "text": "stack parameter passing",
    "correct": false
   },
   {
    "text": "process creation call",
    "correct": false
   },
   {
    "text": "register parameter passing",
    "correct": false
   }
  ]
 },
 {
  "id": "t4-16",
  "w": 4,
  "n": 16,
  "p": 54,
  "key": "D",
  "stem": "Which statement best describes status information?",
  "ar": "أي عبارة تصف مصطلح ⁦status information⁩ بصورة أدق؟",
  "ex": "status information — System service that reports system date, time, users, performance, or similar state",
  "exar": "بيانات تبين حالة النظام والموارد",
  "type": "Description",
  "options": [
   {
    "text": "sequence from application/API request through the system-call interface to a kernel service",
    "correct": false
   },
   {
    "text": "Passing system-call parameters directly in processor registers",
    "correct": false
   },
   {
    "text": "Program that combines object modules and libraries into an executable representation",
    "correct": false
   },
   {
    "text": "System service that reports system date, time, users, performance, or similar state",
    "correct": true
   }
  ]
 },
 {
  "id": "t4-17",
  "w": 4,
  "n": 17,
  "p": 54,
  "key": "C",
  "stem": "Which term best matches this description: System call supporting information exchange between processes?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ نداء لإنشاء اتصال وتبادل البيانات",
  "ex": "communications system call — System call supporting information exchange between processes",
  "exar": "نداء لإنشاء اتصال وتبادل البيانات",
  "type": "Term",
  "options": [
   {
    "text": "linker",
    "correct": false
   },
   {
    "text": "API",
    "correct": false
   },
   {
    "text": "communications system call",
    "correct": true
   },
   {
    "text": "compiler",
    "correct": false
   }
  ]
 },
 {
  "id": "t4-18",
  "w": 4,
  "n": 18,
  "p": 55,
  "key": "B",
  "stem": "Which statement best describes process-control system call?",
  "ar": "أي عبارة تصف مصطلح ⁦process-control system call⁩ بصورة أدق؟",
  "ex": "process-control system call — System call used for creating, terminating, loading, executing, or controlling processes",
  "exar": "نداء لإنشاء عملية أو إنهائها أو انتظارها",
  "type": "Description",
  "options": [
   {
    "text": "System call used to obtain or set system and process information",
    "correct": false
   },
   {
    "text": "System call used for creating, terminating, loading, executing, or controlling processes",
    "correct": true
   },
   {
    "text": "Programming interface through which a program requests a service from the operating system",
    "correct": false
   },
   {
    "text": "System program or utility providing a convenient environment for program development and execution",
    "correct": false
   }
  ]
 },
 {
  "id": "t4-19",
  "w": 4,
  "n": 19,
  "p": 55,
  "key": "A",
  "stem": "Which term best matches this description: Passing system-call parameters directly in processor registers?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ وضع المعاملات مباشرة في سجلات المعالج",
  "ex": "register parameter passing — Passing system-call parameters directly in processor registers",
  "exar": "وضع المعاملات مباشرة في سجلات المعالج",
  "type": "Term",
  "options": [
   {
    "text": "register parameter passing",
    "correct": true
   },
   {
    "text": "relocatable object code",
    "correct": false
   },
   {
    "text": "background service",
    "correct": false
   },
   {
    "text": "file-management system call",
    "correct": false
   }
  ]
 },
 {
  "id": "t4-20",
  "w": 4,
  "n": 20,
  "p": 55,
  "key": "B",
  "stem": "Which statement best describes linker?",
  "ar": "أي عبارة تصف مصطلح ⁦linker⁩ بصورة أدق؟",
  "ex": "linker — Program that combines object modules and libraries into an executable representation",
  "exar": "جمع الوحدات والمكتبات وحل المراجع لتكوين ملف تنفيذي",
  "type": "Description",
  "options": [
   {
    "text": "adjustment of relocatable addresses when the loader places a program in memory",
    "correct": false
   },
   {
    "text": "Program that combines object modules and libraries into an executable representation",
    "correct": true
   },
   {
    "text": "Mechanism that maps a program request to the appropriate kernel service",
    "correct": false
   },
   {
    "text": "Passing system-call parameters directly in processor registers",
    "correct": false
   }
  ]
 },
 {
  "id": "t4-21",
  "w": 4,
  "n": 21,
  "p": 55,
  "key": "C",
  "stem": "Which term best matches this description: sequence from application/API request through the system-call interface to a kernel service?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ مرور طلب التطبيق عبر المكتبة وواجهة النداء إلى النواة",
  "ex": "system-call request path — sequence from application/API request through the system-call interface to a kernel service",
  "exar": "مرور طلب التطبيق عبر المكتبة وواجهة النداء إلى النواة",
  "type": "Term",
  "options": [
   {
    "text": "load-time relocation",
    "correct": false
   },
   {
    "text": "parameter passing",
    "correct": false
   },
   {
    "text": "system-call request path",
    "correct": true
   },
   {
    "text": "system-call interface",
    "correct": false
   }
  ]
 },
 {
  "id": "t4-22",
  "w": 4,
  "n": 22,
  "p": 55,
  "key": "C",
  "stem": "Which statement best describes run-time support?",
  "ar": "أي عبارة تصف مصطلح ⁦run-time support⁩ بصورة أدق؟",
  "ex": "run-time support — library or execution support that helps arrange a program request for a system call",
  "exar": "مكتبة تهيئ الطلب أثناء التشغيل وتعيد النتيجة",
  "type": "Description",
  "options": [
   {
    "text": "sequence from application/API request through the system-call interface to a kernel service",
    "correct": false
   },
   {
    "text": "System service that reports system date, time, users, performance, or similar state",
    "correct": false
   },
   {
    "text": "library or execution support that helps arrange a program request for a system call",
    "correct": true
   },
   {
    "text": "adjustment of relocatable addresses when the loader places a program in memory",
    "correct": false
   }
  ]
 },
 {
  "id": "t4-23",
  "w": 4,
  "n": 23,
  "p": 56,
  "key": "A",
  "stem": "Which term best matches this description: transfer of arguments needed by a system call using registers, a memory block, or a stack?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ إيصال قيم المدخلات المطلوبة إلى النظام",
  "ex": "parameter passing — transfer of arguments needed by a system call using registers, a memory block, or a stack",
  "exar": "إيصال قيم المدخلات المطلوبة إلى النظام",
  "type": "Term",
  "options": [
   {
    "text": "parameter passing",
    "correct": true
   },
   {
    "text": "memory-block parameter passing",
    "correct": false
   },
   {
    "text": "stack parameter passing",
    "correct": false
   },
   {
    "text": "communications system call",
    "correct": false
   }
  ]
 },
 {
  "id": "t4-24",
  "w": 4,
  "n": 24,
  "p": 56,
  "key": "D",
  "stem": "Which statement best describes file status query?",
  "ar": "أي عبارة تصف مصطلح ⁦file status query⁩ بصورة أدق؟",
  "ex": "file status query — system-call operation that obtains information about a file or system object",
  "exar": "الحصول على معلومات عن ملف أو كائن",
  "type": "Description",
  "options": [
   {
    "text": "Mechanism that maps a program request to the appropriate kernel service",
    "correct": false
   },
   {
    "text": "Programming interface through which a program requests a service from the operating system",
    "correct": false
   },
   {
    "text": "System program or utility providing a convenient environment for program development and execution",
    "correct": false
   },
   {
    "text": "system-call operation that obtains information about a file or system object",
    "correct": true
   }
  ]
 },
 {
  "id": "t4-25",
  "w": 4,
  "n": 25,
  "p": 56,
  "key": "C",
  "stem": "Which term best matches this description: process-control operation used to create a new process?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ طلب بدء عملية جديدة",
  "ex": "process creation call — process-control operation used to create a new process",
  "exar": "طلب بدء عملية جديدة",
  "type": "Term",
  "options": [
   {
    "text": "process-control system call",
    "correct": false
   },
   {
    "text": "executable file",
    "correct": false
   },
   {
    "text": "process creation call",
    "correct": true
   },
   {
    "text": "programming-language support",
    "correct": false
   }
  ]
 },
 {
  "id": "t4-26",
  "w": 4,
  "n": 26,
  "p": 56,
  "key": "D",
  "stem": "Which statement best describes device control operation?",
  "ar": "أي عبارة تصف مصطلح ⁦device control operation⁩ بصورة أدق؟",
  "ex": "device control operation — device-management request that reads, writes, requests, releases, or controls a device",
  "exar": "طلب ضبط جهاز أو خصائصه",
  "type": "Description",
  "options": [
   {
    "text": "System call used to obtain or set system and process information",
    "correct": false
   },
   {
    "text": "System call used for operations such as create, open, read, write, reposition, close, or delete",
    "correct": false
   },
   {
    "text": "process-control operation used to create a new process",
    "correct": false
   },
   {
    "text": "device-management request that reads, writes, requests, releases, or controls a device",
    "correct": true
   }
  ]
 },
 {
  "id": "t4-27",
  "w": 4,
  "n": 27,
  "p": 57,
  "key": "A",
  "stem": "Which term best matches this description: system service that performs supporting work without direct interactive control?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ برنامج يؤدي مهاماً دون تفاعل مباشر",
  "ex": "background service — system service that performs supporting work without direct interactive control",
  "exar": "برنامج يؤدي مهاماً دون تفاعل مباشر",
  "type": "Term",
  "options": [
   {
    "text": "background service",
    "correct": true
   },
   {
    "text": "run-time support",
    "correct": false
   },
   {
    "text": "parameter passing",
    "correct": false
   },
   {
    "text": "system call",
    "correct": false
   }
  ]
 },
 {
  "id": "t4-28",
  "w": 4,
  "n": 28,
  "p": 57,
  "key": "D",
  "stem": "Which statement best describes programming-language support?",
  "ar": "أي عبارة تصف مصطلح ⁦programming-language support⁩ بصورة أدق؟",
  "ex": "programming-language support — system-service category that includes compilers, assemblers, debuggers, and related tools",
  "exar": "أدوات تطوير وترجمة البرامج",
  "type": "Description",
  "options": [
   {
    "text": "Program that places an executable into memory and prepares it to run",
    "correct": false
   },
   {
    "text": "System call used for creating, terminating, loading, executing, or controlling processes",
    "correct": false
   },
   {
    "text": "System service that reports system date, time, users, performance, or similar state",
    "correct": false
   },
   {
    "text": "system-service category that includes compilers, assemblers, debuggers, and related tools",
    "correct": true
   }
  ]
 },
 {
  "id": "t4-29",
  "w": 4,
  "n": 29,
  "p": 57,
  "key": "A",
  "stem": "Which term best matches this description: linked program representation that can be loaded for execution?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ ملف جاهز للتحميل والتنفيذ",
  "ex": "executable file — linked program representation that can be loaded for execution",
  "exar": "ملف جاهز للتحميل والتنفيذ",
  "type": "Term",
  "options": [
   {
    "text": "executable file",
    "correct": true
   },
   {
    "text": "API",
    "correct": false
   },
   {
    "text": "linker",
    "correct": false
   },
   {
    "text": "system-call request path",
    "correct": false
   }
  ]
 },
 {
  "id": "t4-30",
  "w": 4,
  "n": 30,
  "p": 57,
  "key": "B",
  "stem": "Which statement best describes load-time relocation?",
  "ar": "أي عبارة تصف مصطلح ⁦load-time relocation⁩ بصورة أدق؟",
  "ex": "load-time relocation — adjustment of relocatable addresses when the loader places a program in memory",
  "exar": "تعديل العناوين بحسب الموقع المختار عند التحميل",
  "type": "Description",
  "options": [
   {
    "text": "system service that performs supporting work without direct interactive control",
    "correct": false
   },
   {
    "text": "adjustment of relocatable addresses when the loader places a program in memory",
    "correct": true
   },
   {
    "text": "Linking approach in which some library resolution is postponed until load time or run time",
    "correct": false
   },
   {
    "text": "Compiled machine-code representation whose final memory addresses are not yet fixed",
    "correct": false
   }
  ]
 },
 {
  "id": "t5-1",
  "w": 5,
  "n": 1,
  "p": 67,
  "key": "D",
  "stem": "Which term best matches this description: State change commonly caused when a running process requests I/O or waits for an event?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ انتقال العملية من التنفيذ إلى الانتظار عند طلب الإدخال والإخراج",
  "ex": "running-to-waiting transition — State change commonly caused when a running process requests I/O or waits for an event",
  "exar": "انتقال العملية من التنفيذ إلى الانتظار عند طلب الإدخال والإخراج",
  "type": "Term",
  "options": [
   {
    "text": "CPU scheduler",
    "correct": false
   },
   {
    "text": "CPU burst",
    "correct": false
   },
   {
    "text": "scheduling decision point",
    "correct": false
   },
   {
    "text": "running-to-waiting transition",
    "correct": true
   }
  ]
 },
 {
  "id": "t5-2",
  "w": 5,
  "n": 2,
  "p": 67,
  "key": "C",
  "stem": "Which statement best describes running-to-ready transition?",
  "ar": "أي عبارة تصف مصطلح ⁦running-to-ready transition⁩ بصورة أدق؟",
  "ex": "running-to-ready transition — State change that can occur when a running process is preempted",
  "exar": "عودة العملية المنفذة إلى الجاهزية عند مقاطعتها",
  "type": "Description",
  "options": [
   {
    "text": "Speed with which a system begins responding to an interactive request",
    "correct": false
   },
   {
    "text": "Period during which a process executes instructions on the CPU",
    "correct": false
   },
   {
    "text": "State change that can occur when a running process is preempted",
    "correct": true
   },
   {
    "text": "Scheduling algorithm that serves processes in arrival order",
    "correct": false
   }
  ]
 },
 {
  "id": "t5-3",
  "w": 5,
  "n": 3,
  "p": 67,
  "key": "A",
  "stem": "Which term best matches this description: Scheduling algorithm that serves processes in arrival order?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ خدمة العمليات بترتيب الوصول",
  "ex": "FCFS — Scheduling algorithm that serves processes in arrival order",
  "exar": "خدمة العمليات بترتيب الوصول",
  "type": "Term",
  "options": [
   {
    "text": "FCFS",
    "correct": true
   },
   {
    "text": "algorithm evaluation",
    "correct": false
   },
   {
    "text": "SJF",
    "correct": false
   },
   {
    "text": "CPU scheduler",
    "correct": false
   }
  ]
 },
 {
  "id": "t5-4",
  "w": 5,
  "n": 4,
  "p": 67,
  "key": "D",
  "stem": "Which statement best describes CPU burst?",
  "ar": "أي عبارة تصف مصطلح ⁦CPU burst⁩ بصورة أدق؟",
  "ex": "CPU burst — Period during which a process executes instructions on the CPU",
  "exar": "فترة ينفذ فيها المعالج تعليمات عملية",
  "type": "Description",
  "options": [
   {
    "text": "Scheduling algorithm that serves processes in arrival order",
    "correct": false
   },
   {
    "text": "Assumption about process arrivals, burst lengths, priorities, or behavior used when evaluating scheduling",
    "correct": false
   },
   {
    "text": "State change that can occur when a running process is preempted",
    "correct": false
   },
   {
    "text": "Period during which a process executes instructions on the CPU",
    "correct": true
   }
  ]
 },
 {
  "id": "t5-5",
  "w": 5,
  "n": 5,
  "p": 68,
  "key": "B",
  "stem": "Which term best matches this description: Collection of processes that are ready and waiting for CPU service?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ مجموعة عمليات جاهزة تنتظر المعالج",
  "ex": "ready queue — Collection of processes that are ready and waiting for CPU service",
  "exar": "مجموعة عمليات جاهزة تنتظر المعالج",
  "type": "Term",
  "options": [
   {
    "text": "waiting-to-ready",
    "correct": false
   },
   {
    "text": "ready queue",
    "correct": true
   },
   {
    "text": "CPU burst",
    "correct": false
   },
   {
    "text": "algorithm evaluation",
    "correct": false
   }
  ]
 },
 {
  "id": "t5-6",
  "w": 5,
  "n": 6,
  "p": 68,
  "key": "A",
  "stem": "Which statement best describes responsiveness?",
  "ar": "أي عبارة تصف مصطلح ⁦responsiveness⁩ بصورة أدق؟",
  "ex": "responsiveness — Speed with which a system begins responding to an interactive request",
  "exar": "سرعة استجابة النظام للطلب",
  "type": "Description",
  "options": [
   {
    "text": "Speed with which a system begins responding to an interactive request",
    "correct": true
   },
   {
    "text": "Selection of a ready process to receive a CPU core",
    "correct": false
   },
   {
    "text": "OS component that selects a process from the ready queue",
    "correct": false
   },
   {
    "text": "risk that a process is interrupted while accessing data shared with others",
    "correct": false
   }
  ]
 },
 {
  "id": "t5-7",
  "w": 5,
  "n": 7,
  "p": 68,
  "key": "B",
  "stem": "Which term best matches this description: Completion of a process, releasing its CPU use?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ انتهاء التنفيذ وتحرير المعالج",
  "ex": "termination — Completion of a process, releasing its CPU use",
  "exar": "انتهاء التنفيذ وتحرير المعالج",
  "type": "Term",
  "options": [
   {
    "text": "waiting-to-ready transition",
    "correct": false
   },
   {
    "text": "termination",
    "correct": true
   },
   {
    "text": "ready-process selection",
    "correct": false
   },
   {
    "text": "responsiveness",
    "correct": false
   }
  ]
 },
 {
  "id": "t5-8",
  "w": 5,
  "n": 8,
  "p": 68,
  "key": "D",
  "stem": "Which statement best describes nonpreemptive scheduling?",
  "ar": "أي عبارة تصف مصطلح ⁦nonpreemptive scheduling⁩ بصورة أدق؟",
  "ex": "nonpreemptive scheduling — Scheduling in which a process keeps the CPU until it terminates or enters the waiting state",
  "exar": "استمرار العملية حتى تنتظر أو تنتهي",
  "type": "Description",
  "options": [
   {
    "text": "comparison of scheduling methods using explicit performance criteria",
    "correct": false
   },
   {
    "text": "State change commonly caused when a running process requests I/O or waits for an event",
    "correct": false
   },
   {
    "text": "Rule used to decide which ready process receives the CPU",
    "correct": false
   },
   {
    "text": "Scheduling in which a process keeps the CPU until it terminates or enters the waiting state",
    "correct": true
   }
  ]
 },
 {
  "id": "t5-9",
  "w": 5,
  "n": 9,
  "p": 69,
  "key": "B",
  "stem": "Which term best matches this description: State change when a waited-for event completes and a process becomes ready?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ عودة العملية للجاهزية بعد اكتمال الحدث",
  "ex": "waiting-to-ready transition — State change when a waited-for event completes and a process becomes ready",
  "exar": "عودة العملية للجاهزية بعد اكتمال الحدث",
  "type": "Term",
  "options": [
   {
    "text": "shared-data preemption concern",
    "correct": false
   },
   {
    "text": "waiting-to-ready transition",
    "correct": true
   },
   {
    "text": "algorithm evaluation",
    "correct": false
   },
   {
    "text": "ready queue",
    "correct": false
   }
  ]
 },
 {
  "id": "t5-10",
  "w": 5,
  "n": 10,
  "p": 69,
  "key": "D",
  "stem": "Which statement best describes Round Robin?",
  "ar": "أي عبارة تصف مصطلح ⁦Round Robin⁩ بصورة أدق؟",
  "ex": "Round Robin — Preemptive time-sharing scheduling algorithm based on a time quantum",
  "exar": "توزيع المعالج بأدوار زمنية دورية",
  "type": "Description",
  "options": [
   {
    "text": "Scheduling algorithm that selects according to assigned process priority",
    "correct": false
   },
   {
    "text": "change between states such as running, waiting, and ready that may trigger scheduling",
    "correct": false
   },
   {
    "text": "Keeping multiple processes available so the CPU can be used while another process waits",
    "correct": false
   },
   {
    "text": "Preemptive time-sharing scheduling algorithm based on a time quantum",
    "correct": true
   }
  ]
 },
 {
  "id": "t5-11",
  "w": 5,
  "n": 11,
  "p": 69,
  "key": "C",
  "stem": "Which term best matches this description: Scheduling algorithm that selects the process with the shortest next CPU burst?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ اختيار أقصر فترة تنفيذ تالية",
  "ex": "SJF — Scheduling algorithm that selects the process with the shortest next CPU burst",
  "exar": "اختيار أقصر فترة تنفيذ تالية",
  "type": "Term",
  "options": [
   {
    "text": "process-state transition",
    "correct": false
   },
   {
    "text": "running-to-waiting",
    "correct": false
   },
   {
    "text": "SJF",
    "correct": true
   },
   {
    "text": "preemptive scheduling",
    "correct": false
   }
  ]
 },
 {
  "id": "t5-12",
  "w": 5,
  "n": 12,
  "p": 69,
  "key": "A",
  "stem": "Which statement best describes multiprogramming?",
  "ar": "أي عبارة تصف مصطلح ⁦multiprogramming⁩ بصورة أدق؟",
  "ex": "multiprogramming — Keeping multiple processes available so the CPU can be used while another process waits",
  "exar": "إبقاء عدة عمليات متاحة لتعمل إحداها عند انتظار الأخرى للإدخال والإخراج",
  "type": "Description",
  "options": [
   {
    "text": "Keeping multiple processes available so the CPU can be used while another process waits",
    "correct": true
   },
   {
    "text": "Process-state transition at which the OS may need to choose the next running process",
    "correct": false
   },
   {
    "text": "Speed with which a system begins responding to an interactive request",
    "correct": false
   },
   {
    "text": "State change commonly caused when a running process requests I/O or waits for an event",
    "correct": false
   }
  ]
 },
 {
  "id": "t5-13",
  "w": 5,
  "n": 13,
  "p": 69,
  "key": "C",
  "stem": "Which term best matches this description: Scheduling algorithm that selects according to assigned process priority?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ اختيار أعلى عملية جاهزة أولوية",
  "ex": "Priority Scheduling — Scheduling algorithm that selects according to assigned process priority",
  "exar": "اختيار أعلى عملية جاهزة أولوية",
  "type": "Term",
  "options": [
   {
    "text": "waiting-to-ready transition",
    "correct": false
   },
   {
    "text": "running-to-waiting transition",
    "correct": false
   },
   {
    "text": "Priority Scheduling",
    "correct": true
   },
   {
    "text": "scheduling decision point",
    "correct": false
   }
  ]
 },
 {
  "id": "t5-14",
  "w": 5,
  "n": 14,
  "p": 70,
  "key": "A",
  "stem": "Which statement best describes CPU scheduling?",
  "ar": "أي عبارة تصف مصطلح ⁦CPU scheduling⁩ بصورة أدق؟",
  "ex": "CPU scheduling — Selection of a ready process to receive a CPU core",
  "exar": "تحديد العملية التي تحصل على المعالج",
  "type": "Description",
  "options": [
   {
    "text": "Selection of a ready process to receive a CPU core",
    "correct": true
   },
   {
    "text": "Process-state transition at which the OS may need to choose the next running process",
    "correct": false
   },
   {
    "text": "alternation of CPU execution bursts and I/O waiting or activity",
    "correct": false
   },
   {
    "text": "choice of one process from the ready queue for CPU execution",
    "correct": false
   }
  ]
 },
 {
  "id": "t5-15",
  "w": 5,
  "n": 15,
  "p": 70,
  "key": "C",
  "stem": "Which term best matches this description: Assumption about process arrivals, burst lengths, priorities, or behavior used when evaluating scheduling?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ افتراضات عن وصول العمليات ومدد تنفيذها",
  "ex": "workload assumption — Assumption about process arrivals, burst lengths, priorities, or behavior used when evaluating scheduling",
  "exar": "افتراضات عن وصول العمليات ومدد تنفيذها",
  "type": "Term",
  "options": [
   {
    "text": "shared-data preemption concern",
    "correct": false
   },
   {
    "text": "I/O burst",
    "correct": false
   },
   {
    "text": "workload assumption",
    "correct": true
   },
   {
    "text": "running-to-waiting transition",
    "correct": false
   }
  ]
 },
 {
  "id": "t5-16",
  "w": 5,
  "n": 16,
  "p": 70,
  "key": "A",
  "stem": "Which statement best describes scheduling decision point?",
  "ar": "أي عبارة تصف مصطلح ⁦scheduling decision point⁩ بصورة أدق؟",
  "ex": "scheduling decision point — Process-state transition at which the OS may need to choose the next running process",
  "exar": "حدث قد يستدعي اختيار عملية أخرى",
  "type": "Description",
  "options": [
   {
    "text": "Process-state transition at which the OS may need to choose the next running process",
    "correct": true
   },
   {
    "text": "transition that occurs when a process blocks for I/O or an event",
    "correct": false
   },
   {
    "text": "transition that occurs when a waited-for event completes",
    "correct": false
   },
   {
    "text": "Assumption about process arrivals, burst lengths, priorities, or behavior used when evaluating scheduling",
    "correct": false
   }
  ]
 },
 {
  "id": "t5-17",
  "w": 5,
  "n": 17,
  "p": 70,
  "key": "A",
  "stem": "Which term best matches this description: OS component that selects a process from the ready queue?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ الجزء الذي يختار عملية من طابور الجاهزين",
  "ex": "CPU scheduler — OS component that selects a process from the ready queue",
  "exar": "الجزء الذي يختار عملية من طابور الجاهزين",
  "type": "Term",
  "options": [
   {
    "text": "CPU scheduler",
    "correct": true
   },
   {
    "text": "termination",
    "correct": false
   },
   {
    "text": "workload assumption",
    "correct": false
   },
   {
    "text": "nonpreemptive scheduling",
    "correct": false
   }
  ]
 },
 {
  "id": "t5-18",
  "w": 5,
  "n": 18,
  "p": 71,
  "key": "C",
  "stem": "Which statement best describes scheduling algorithm?",
  "ar": "أي عبارة تصف مصطلح ⁦scheduling algorithm⁩ بصورة أدق؟",
  "ex": "scheduling algorithm — Rule used to decide which ready process receives the CPU",
  "exar": "قاعدة اختيار العملية التالية",
  "type": "Description",
  "options": [
   {
    "text": "Selection of a ready process to receive a CPU core",
    "correct": false
   },
   {
    "text": "Preemptive time-sharing scheduling algorithm based on a time quantum",
    "correct": false
   },
   {
    "text": "Rule used to decide which ready process receives the CPU",
    "correct": true
   },
   {
    "text": "risk that a process is interrupted while accessing data shared with others",
    "correct": false
   }
  ]
 },
 {
  "id": "t5-19",
  "w": 5,
  "n": 19,
  "p": 71,
  "key": "B",
  "stem": "Which term best matches this description: Period during which a process waits for or performs input/output?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ فترة نشاط أو انتظار الإدخال والإخراج",
  "ex": "I/O burst — Period during which a process waits for or performs input/output",
  "exar": "فترة نشاط أو انتظار الإدخال والإخراج",
  "type": "Term",
  "options": [
   {
    "text": "nonpreemptive scheduling",
    "correct": false
   },
   {
    "text": "I/O burst",
    "correct": true
   },
   {
    "text": "termination",
    "correct": false
   },
   {
    "text": "CPU scheduling",
    "correct": false
   }
  ]
 },
 {
  "id": "t5-20",
  "w": 5,
  "n": 20,
  "p": 71,
  "key": "B",
  "stem": "Which statement best describes preemptive scheduling?",
  "ar": "أي عبارة تصف مصطلح ⁦preemptive scheduling⁩ بصورة أدق؟",
  "ex": "preemptive scheduling — Scheduling in which the OS may interrupt a running process and give the CPU to another ready process",
  "exar": "إمكانية سحب المعالج من عملية تعمل",
  "type": "Description",
  "options": [
   {
    "text": "Speed with which a system begins responding to an interactive request",
    "correct": false
   },
   {
    "text": "Scheduling in which the OS may interrupt a running process and give the CPU to another ready process",
    "correct": true
   },
   {
    "text": "alternation of CPU execution bursts and I/O waiting or activity",
    "correct": false
   },
   {
    "text": "transition that occurs when a waited-for event completes",
    "correct": false
   }
  ]
 },
 {
  "id": "t5-21",
  "w": 5,
  "n": 21,
  "p": 71,
  "key": "A",
  "stem": "Which term best matches this description: alternation of CPU execution bursts and I/O waiting or activity?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ تناوب التنفيذ وانتظار الإدخال والإخراج",
  "ex": "CPU-I/O burst cycle — alternation of CPU execution bursts and I/O waiting or activity",
  "exar": "تناوب التنفيذ وانتظار الإدخال والإخراج",
  "type": "Term",
  "options": [
   {
    "text": "CPU-I/O burst cycle",
    "correct": true
   },
   {
    "text": "termination",
    "correct": false
   },
   {
    "text": "multiprogramming",
    "correct": false
   },
   {
    "text": "CPU scheduler",
    "correct": false
   }
  ]
 },
 {
  "id": "t5-22",
  "w": 5,
  "n": 22,
  "p": 72,
  "key": "C",
  "stem": "Which statement best describes process-state transition?",
  "ar": "أي عبارة تصف مصطلح ⁦process-state transition⁩ بصورة أدق؟",
  "ex": "process-state transition — change between states such as running, waiting, and ready that may trigger scheduling",
  "exar": "تغير حالة العملية",
  "type": "Description",
  "options": [
   {
    "text": "Period during which a process waits for or performs input/output",
    "correct": false
   },
   {
    "text": "comparison of scheduling methods using explicit performance criteria",
    "correct": false
   },
   {
    "text": "change between states such as running, waiting, and ready that may trigger scheduling",
    "correct": true
   },
   {
    "text": "State change commonly caused when a running process requests I/O or waits for an event",
    "correct": false
   }
  ]
 },
 {
  "id": "t5-23",
  "w": 5,
  "n": 23,
  "p": 72,
  "key": "D",
  "stem": "Which term best matches this description: transition that occurs when a process blocks for I/O or an event?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ ترك المعالج لانتظار حدث",
  "ex": "running-to-waiting — transition that occurs when a process blocks for I/O or an event",
  "exar": "ترك المعالج لانتظار حدث",
  "type": "Term",
  "options": [
   {
    "text": "CPU-I/O burst cycle",
    "correct": false
   },
   {
    "text": "CPU burst",
    "correct": false
   },
   {
    "text": "multiprogramming",
    "correct": false
   },
   {
    "text": "running-to-waiting",
    "correct": true
   }
  ]
 },
 {
  "id": "t5-24",
  "w": 5,
  "n": 24,
  "p": 72,
  "key": "B",
  "stem": "Which statement best describes running-to-ready?",
  "ar": "أي عبارة تصف مصطلح ⁦running-to-ready⁩ بصورة أدق؟",
  "ex": "running-to-ready — transition that occurs when a running process is preempted",
  "exar": "سحب المعالج وإعادة العملية إلى الجاهزية",
  "type": "Description",
  "options": [
   {
    "text": "principle that no single scheduling rule is best for every workload",
    "correct": false
   },
   {
    "text": "transition that occurs when a running process is preempted",
    "correct": true
   },
   {
    "text": "transition that occurs when a waited-for event completes",
    "correct": false
   },
   {
    "text": "State change that can occur when a running process is preempted",
    "correct": false
   }
  ]
 },
 {
  "id": "t5-25",
  "w": 5,
  "n": 25,
  "p": 72,
  "key": "D",
  "stem": "Which term best matches this description: transition that occurs when a waited-for event completes?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ اكتمال الانتظار والعودة للجاهزية",
  "ex": "waiting-to-ready — transition that occurs when a waited-for event completes",
  "exar": "اكتمال الانتظار والعودة للجاهزية",
  "type": "Term",
  "options": [
   {
    "text": "responsiveness",
    "correct": false
   },
   {
    "text": "waiting-to-ready transition",
    "correct": false
   },
   {
    "text": "running-to-ready transition",
    "correct": false
   },
   {
    "text": "waiting-to-ready",
    "correct": true
   }
  ]
 },
 {
  "id": "t5-26",
  "w": 5,
  "n": 26,
  "p": 72,
  "key": "A",
  "stem": "Which statement best describes ready-process selection?",
  "ar": "أي عبارة تصف مصطلح ⁦ready-process selection⁩ بصورة أدق؟",
  "ex": "ready-process selection — choice of one process from the ready queue for CPU execution",
  "exar": "اختيار عملية قابلة للتنفيذ",
  "type": "Description",
  "options": [
   {
    "text": "choice of one process from the ready queue for CPU execution",
    "correct": true
   },
   {
    "text": "Period during which a process executes instructions on the CPU",
    "correct": false
   },
   {
    "text": "risk that a process is interrupted while accessing data shared with others",
    "correct": false
   },
   {
    "text": "need for responsive CPU sharing among interactive processes",
    "correct": false
   }
  ]
 },
 {
  "id": "t5-27",
  "w": 5,
  "n": 27,
  "p": 73,
  "key": "C",
  "stem": "Which term best matches this description: need for responsive CPU sharing among interactive processes?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ الحاجة إلى تبديل سريع لدعم التفاعل",
  "ex": "time-sharing requirement — need for responsive CPU sharing among interactive processes",
  "exar": "الحاجة إلى تبديل سريع لدعم التفاعل",
  "type": "Term",
  "options": [
   {
    "text": "nonpreemptive scheduling",
    "correct": false
   },
   {
    "text": "ready queue",
    "correct": false
   },
   {
    "text": "time-sharing requirement",
    "correct": true
   },
   {
    "text": "FCFS",
    "correct": false
   }
  ]
 },
 {
  "id": "t5-28",
  "w": 5,
  "n": 28,
  "p": 73,
  "key": "B",
  "stem": "Which statement best describes shared-data preemption concern?",
  "ar": "أي عبارة تصف مصطلح ⁦shared-data preemption concern⁩ بصورة أدق؟",
  "ex": "shared-data preemption concern — risk that a process is interrupted while accessing data shared with others",
  "exar": "خطر مقاطعة تحديث بيانات مشتركة قبل اكتماله",
  "type": "Description",
  "options": [
   {
    "text": "State change when a waited-for event completes and a process becomes ready",
    "correct": false
   },
   {
    "text": "risk that a process is interrupted while accessing data shared with others",
    "correct": true
   },
   {
    "text": "Preemptive time-sharing scheduling algorithm based on a time quantum",
    "correct": false
   },
   {
    "text": "principle that no single scheduling rule is best for every workload",
    "correct": false
   }
  ]
 },
 {
  "id": "t5-29",
  "w": 5,
  "n": 29,
  "p": 73,
  "key": "D",
  "stem": "Which term best matches this description: comparison of scheduling methods using explicit performance criteria?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ مقارنة الخوارزميات بنفس الحمل والمعايير",
  "ex": "algorithm evaluation — comparison of scheduling methods using explicit performance criteria",
  "exar": "مقارنة الخوارزميات بنفس الحمل والمعايير",
  "type": "Term",
  "options": [
   {
    "text": "time-sharing requirement",
    "correct": false
   },
   {
    "text": "Round Robin",
    "correct": false
   },
   {
    "text": "environment-dependent scheduling",
    "correct": false
   },
   {
    "text": "algorithm evaluation",
    "correct": true
   }
  ]
 },
 {
  "id": "t5-30",
  "w": 5,
  "n": 30,
  "p": 73,
  "key": "B",
  "stem": "Which statement best describes environment-dependent scheduling?",
  "ar": "أي عبارة تصف مصطلح ⁦environment-dependent scheduling⁩ بصورة أدق؟",
  "ex": "environment-dependent scheduling — principle that no single scheduling rule is best for every workload",
  "exar": "اختيار الجدولة وفق طبيعة النظام",
  "type": "Description",
  "options": [
   {
    "text": "Assumption about process arrivals, burst lengths, priorities, or behavior used when evaluating scheduling",
    "correct": false
   },
   {
    "text": "principle that no single scheduling rule is best for every workload",
    "correct": true
   },
   {
    "text": "Scheduling in which the OS may interrupt a running process and give the CPU to another ready process",
    "correct": false
   },
   {
    "text": "Scheduling algorithm that selects the process with the shortest next CPU burst",
    "correct": false
   }
  ]
 },
 {
  "id": "t6-1",
  "w": 6,
  "n": 1,
  "p": 83,
  "key": "A",
  "stem": "Which term best matches this description: Quantitative measure used to compare schedules or scheduling algorithms?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ قيمة تقيس أداء الجدولة",
  "ex": "performance metric — Quantitative measure used to compare schedules or scheduling algorithms",
  "exar": "قيمة تقيس أداء الجدولة",
  "type": "Term",
  "options": [
   {
    "text": "performance metric",
    "correct": true
   },
   {
    "text": "minimize",
    "correct": false
   },
   {
    "text": "user-mode transfer",
    "correct": false
   },
   {
    "text": "low waiting time",
    "correct": false
   }
  ]
 },
 {
  "id": "t6-2",
  "w": 6,
  "n": 2,
  "p": 83,
  "key": "D",
  "stem": "Which statement best describes response time?",
  "ar": "أي عبارة تصف مصطلح ⁦response time⁩ بصورة أدق؟",
  "ex": "response time — Time from submission or request until the first response is produced",
  "exar": "من تقديم الطلب حتى بدء الاستجابة الأولى",
  "type": "Description",
  "options": [
   {
    "text": "Saving the state of one process and restoring the state of another",
    "correct": false
   },
   {
    "text": "Processor time spent executing productive process work rather than scheduling overhead",
    "correct": false
   },
   {
    "text": "Time needed to stop one process and start another",
    "correct": false
   },
   {
    "text": "Time from submission or request until the first response is produced",
    "correct": true
   }
  ]
 },
 {
  "id": "t6-3",
  "w": 6,
  "n": 3,
  "p": 83,
  "key": "A",
  "stem": "Which term best matches this description: System in which throughput and turnaround may be more important than immediate interaction?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ نظام يهتم بمعدل الإنجاز وزمن الدوران",
  "ex": "batch system — System in which throughput and turnaround may be more important than immediate interaction",
  "exar": "نظام يهتم بمعدل الإنجاز وزمن الدوران",
  "type": "Term",
  "options": [
   {
    "text": "batch system",
    "correct": true
   },
   {
    "text": "low waiting time",
    "correct": false
   },
   {
    "text": "scheduler-dispatcher distinction",
    "correct": false
   },
   {
    "text": "user-mode transfer",
    "correct": false
   }
  ]
 },
 {
  "id": "t6-4",
  "w": 6,
  "n": 4,
  "p": 83,
  "key": "C",
  "stem": "Which statement best describes maximize?",
  "ar": "أي عبارة تصف مصطلح ⁦maximize⁩ بصورة أدق؟",
  "ex": "maximize — Optimization direction used for criteria such as CPU utilization and throughput",
  "exar": "رفع قيمة المعيار قدر الإمكان",
  "type": "Description",
  "options": [
   {
    "text": "Clock time at which a process finishes execution",
    "correct": false
   },
   {
    "text": "Time needed to stop one process and start another",
    "correct": false
   },
   {
    "text": "Optimization direction used for criteria such as CPU utilization and throughput",
    "correct": true
   },
   {
    "text": "Scheduler chooses a process whereas dispatcher performs the transfer of CPU control",
    "correct": false
   }
  ]
 },
 {
  "id": "t6-5",
  "w": 6,
  "n": 5,
  "p": 84,
  "key": "A",
  "stem": "Which term best matches this description: System in which prompt response to user requests is especially important?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ نظام يهتم بسرعة الاستجابة للمستخدم",
  "ex": "interactive system — System in which prompt response to user requests is especially important",
  "exar": "نظام يهتم بسرعة الاستجابة للمستخدم",
  "type": "Term",
  "options": [
   {
    "text": "interactive system",
    "correct": true
   },
   {
    "text": "maximize",
    "correct": false
   },
   {
    "text": "scheduler-dispatcher distinction",
    "correct": false
   },
   {
    "text": "low response time",
    "correct": false
   }
  ]
 },
 {
  "id": "t6-6",
  "w": 6,
  "n": 6,
  "p": 84,
  "key": "A",
  "stem": "Which statement best describes dispatch latency?",
  "ar": "أي عبارة تصف مصطلح ⁦dispatch latency⁩ بصورة أدق؟",
  "ex": "dispatch latency — Time needed to stop one process and start another",
  "exar": "زمن إيقاف عملية وبدء أخرى",
  "type": "Description",
  "options": [
   {
    "text": "Time needed to stop one process and start another",
    "correct": true
   },
   {
    "text": "dispatcher jump to the correct location in the selected program",
    "correct": false
   },
   {
    "text": "Number of processes completed per unit time",
    "correct": false
   },
   {
    "text": "Total time a process spends waiting in the ready queue",
    "correct": false
   }
  ]
 },
 {
  "id": "t6-7",
  "w": 6,
  "n": 7,
  "p": 84,
  "key": "C",
  "stem": "Which term best matches this description: Number of processes completed per unit time?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ عدد العمليات المكتملة في وحدة الزمن",
  "ex": "throughput — Number of processes completed per unit time",
  "exar": "عدد العمليات المكتملة في وحدة الزمن",
  "type": "Term",
  "options": [
   {
    "text": "maximize",
    "correct": false
   },
   {
    "text": "batch system",
    "correct": false
   },
   {
    "text": "throughput",
    "correct": true
   },
   {
    "text": "interactive system",
    "correct": false
   }
  ]
 },
 {
  "id": "t6-8",
  "w": 6,
  "n": 8,
  "p": 84,
  "key": "C",
  "stem": "Which statement best describes user-mode transfer?",
  "ar": "أي عبارة تصف مصطلح ⁦user-mode transfer⁩ بصورة أدق؟",
  "ex": "user-mode transfer — Dispatcher action that returns execution to the selected process in user mode",
  "exar": "الانتقال لوضع المستخدم لاستئناف التطبيق",
  "type": "Description",
  "options": [
   {
    "text": "Processor time spent executing productive process work rather than scheduling overhead",
    "correct": false
   },
   {
    "text": "Scheduler chooses a process whereas dispatcher performs the transfer of CPU control",
    "correct": false
   },
   {
    "text": "Dispatcher action that returns execution to the selected process in user mode",
    "correct": true
   },
   {
    "text": "principle that the importance of scheduling metrics changes between batch and interactive systems",
    "correct": false
   }
  ]
 },
 {
  "id": "t6-9",
  "w": 6,
  "n": 9,
  "p": 84,
  "key": "D",
  "stem": "Which term best matches this description: Clock time at which a process becomes available for scheduling?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ وقت وصول العملية للنظام",
  "ex": "arrival time — Clock time at which a process becomes available for scheduling",
  "exar": "وقت وصول العملية للنظام",
  "type": "Term",
  "options": [
   {
    "text": "dispatcher",
    "correct": false
   },
   {
    "text": "CPU utilization",
    "correct": false
   },
   {
    "text": "waiting time",
    "correct": false
   },
   {
    "text": "arrival time",
    "correct": true
   }
  ]
 },
 {
  "id": "t6-10",
  "w": 6,
  "n": 10,
  "p": 85,
  "key": "A",
  "stem": "Which statement best describes context switch?",
  "ar": "أي عبارة تصف مصطلح ⁦context switch⁩ بصورة أدق؟",
  "ex": "context switch — Saving the state of one process and restoring the state of another",
  "exar": "حفظ حالة عملية واسترجاع حالة أخرى",
  "type": "Description",
  "options": [
   {
    "text": "Saving the state of one process and restoring the state of another",
    "correct": true
   },
   {
    "text": "Time from submission or request until the first response is produced",
    "correct": false
   },
   {
    "text": "The correct instruction address at which a selected process continues execution",
    "correct": false
   },
   {
    "text": "Clock time at which a process finishes execution",
    "correct": false
   }
  ]
 },
 {
  "id": "t6-11",
  "w": 6,
  "n": 11,
  "p": 85,
  "key": "C",
  "stem": "Which term best matches this description: Scheduler chooses a process whereas dispatcher performs the transfer of CPU control?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ المجدول يختار والموزع ينقل التحكم",
  "ex": "scheduler-dispatcher distinction — Scheduler chooses a process whereas dispatcher performs the transfer of CPU control",
  "exar": "المجدول يختار والموزع ينقل التحكم",
  "type": "Term",
  "options": [
   {
    "text": "high CPU utilization",
    "correct": false
   },
   {
    "text": "scheduler",
    "correct": false
   },
   {
    "text": "scheduler-dispatcher distinction",
    "correct": true
   },
   {
    "text": "low turnaround time",
    "correct": false
   }
  ]
 },
 {
  "id": "t6-12",
  "w": 6,
  "n": 12,
  "p": 85,
  "key": "B",
  "stem": "Which statement best describes minimize?",
  "ar": "أي عبارة تصف مصطلح ⁦minimize⁩ بصورة أدق؟",
  "ex": "minimize — Optimization direction used for waiting, turnaround, and response times",
  "exar": "خفض قيمة المعيار قدر الإمكان",
  "type": "Description",
  "options": [
   {
    "text": "The correct instruction address at which a selected process continues execution",
    "correct": false
   },
   {
    "text": "Optimization direction used for waiting, turnaround, and response times",
    "correct": true
   },
   {
    "text": "goal of reducing delay until the first response begins",
    "correct": false
   },
   {
    "text": "Total time a process spends waiting in the ready queue",
    "correct": false
   }
  ]
 },
 {
  "id": "t6-13",
  "w": 6,
  "n": 13,
  "p": 85,
  "key": "A",
  "stem": "Which term best matches this description: Processor time spent executing productive process work rather than scheduling overhead?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ وقت ينفقه المعالج في عمل مفيد",
  "ex": "useful CPU time — Processor time spent executing productive process work rather than scheduling overhead",
  "exar": "وقت ينفقه المعالج في عمل مفيد",
  "type": "Term",
  "options": [
   {
    "text": "useful CPU time",
    "correct": true
   },
   {
    "text": "throughput",
    "correct": false
   },
   {
    "text": "high CPU utilization",
    "correct": false
   },
   {
    "text": "high throughput",
    "correct": false
   }
  ]
 },
 {
  "id": "t6-14",
  "w": 6,
  "n": 14,
  "p": 86,
  "key": "B",
  "stem": "Which statement best describes turnaround time?",
  "ar": "أي عبارة تصف مصطلح ⁦turnaround time⁩ بصورة أدق؟",
  "ex": "turnaround time — Time from process submission or arrival until completion",
  "exar": "من الوصول حتى اكتمال العملية",
  "type": "Description",
  "options": [
   {
    "text": "Time needed to stop one process and start another",
    "correct": false
   },
   {
    "text": "Time from process submission or arrival until completion",
    "correct": true
   },
   {
    "text": "System in which prompt response to user requests is especially important",
    "correct": false
   },
   {
    "text": "Clock time at which a process becomes available for scheduling",
    "correct": false
   }
  ]
 },
 {
  "id": "t6-15",
  "w": 6,
  "n": 15,
  "p": 86,
  "key": "D",
  "stem": "Which term best matches this description: Total time a process spends waiting in the ready queue?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ مجموع فترات الانتظار في طابور الجاهزين",
  "ex": "waiting time — Total time a process spends waiting in the ready queue",
  "exar": "مجموع فترات الانتظار في طابور الجاهزين",
  "type": "Term",
  "options": [
   {
    "text": "high CPU utilization",
    "correct": false
   },
   {
    "text": "scheduler-dispatcher distinction",
    "correct": false
   },
   {
    "text": "performance metric",
    "correct": false
   },
   {
    "text": "waiting time",
    "correct": true
   }
  ]
 },
 {
  "id": "t6-16",
  "w": 6,
  "n": 16,
  "p": 86,
  "key": "B",
  "stem": "Which statement best describes CPU utilization?",
  "ar": "أي عبارة تصف مصطلح ⁦CPU utilization⁩ بصورة أدق؟",
  "ex": "CPU utilization — Percentage of time the CPU is busy doing useful work",
  "exar": "نسبة الوقت الذي يكون المعالج مشغولاً فيه",
  "type": "Description",
  "options": [
   {
    "text": "goal of reducing time spent in the ready queue",
    "correct": false
   },
   {
    "text": "Percentage of time the CPU is busy doing useful work",
    "correct": true
   },
   {
    "text": "Optimization direction used for criteria such as CPU utilization and throughput",
    "correct": false
   },
   {
    "text": "dispatcher jump to the correct location in the selected program",
    "correct": false
   }
  ]
 },
 {
  "id": "t6-17",
  "w": 6,
  "n": 17,
  "p": 86,
  "key": "D",
  "stem": "Which term best matches this description: The correct instruction address at which a selected process continues execution?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ موضع التعليمة التي يستأنف منها البرنامج",
  "ex": "resume location — The correct instruction address at which a selected process continues execution",
  "exar": "موضع التعليمة التي يستأنف منها البرنامج",
  "type": "Term",
  "options": [
   {
    "text": "dispatcher",
    "correct": false
   },
   {
    "text": "arrival time",
    "correct": false
   },
   {
    "text": "user-mode transfer",
    "correct": false
   },
   {
    "text": "resume location",
    "correct": true
   }
  ]
 },
 {
  "id": "t6-18",
  "w": 6,
  "n": 18,
  "p": 86,
  "key": "C",
  "stem": "Which statement best describes completion time?",
  "ar": "أي عبارة تصف مصطلح ⁦completion time⁩ بصورة أدق؟",
  "ex": "completion time — Clock time at which a process finishes execution",
  "exar": "لحظة انتهاء العملية",
  "type": "Description",
  "options": [
   {
    "text": "Total time a process spends waiting in the ready queue",
    "correct": false
   },
   {
    "text": "goal of completing many processes per unit time",
    "correct": false
   },
   {
    "text": "Clock time at which a process finishes execution",
    "correct": true
   },
   {
    "text": "System in which prompt response to user requests is especially important",
    "correct": false
   }
  ]
 },
 {
  "id": "t6-19",
  "w": 6,
  "n": 19,
  "p": 87,
  "key": "B",
  "stem": "Which term best matches this description: OS component that gives CPU control to the process selected by the scheduler?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ مكوّن يسلم المعالج للعملية المختارة",
  "ex": "dispatcher — OS component that gives CPU control to the process selected by the scheduler",
  "exar": "مكوّن يسلم المعالج للعملية المختارة",
  "type": "Term",
  "options": [
   {
    "text": "context switch",
    "correct": false
   },
   {
    "text": "dispatcher",
    "correct": true
   },
   {
    "text": "arrival time",
    "correct": false
   },
   {
    "text": "context restoration",
    "correct": false
   }
  ]
 },
 {
  "id": "t6-20",
  "w": 6,
  "n": 20,
  "p": 87,
  "key": "B",
  "stem": "Which statement best describes scheduling criterion?",
  "ar": "أي عبارة تصف مصطلح ⁦scheduling criterion⁩ بصورة أدق؟",
  "ex": "scheduling criterion — Measurable property used to evaluate a CPU scheduling algorithm",
  "exar": "مقياس للمقارنة بين أساليب الجدولة",
  "type": "Description",
  "options": [
   {
    "text": "Saving the state of one process and restoring the state of another",
    "correct": false
   },
   {
    "text": "Measurable property used to evaluate a CPU scheduling algorithm",
    "correct": true
   },
   {
    "text": "goal of reducing time spent in the ready queue",
    "correct": false
   },
   {
    "text": "CPU time consumed by changing execution from one process to another",
    "correct": false
   }
  ]
 },
 {
  "id": "t6-21",
  "w": 6,
  "n": 21,
  "p": 87,
  "key": "A",
  "stem": "Which term best matches this description: component that selects the next ready process to run?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ الجزء الذي يقرر من ينفذ تالياً",
  "ex": "scheduler — component that selects the next ready process to run",
  "exar": "الجزء الذي يقرر من ينفذ تالياً",
  "type": "Term",
  "options": [
   {
    "text": "scheduler",
    "correct": true
   },
   {
    "text": "minimize",
    "correct": false
   },
   {
    "text": "low waiting time",
    "correct": false
   },
   {
    "text": "completion time",
    "correct": false
   }
  ]
 },
 {
  "id": "t6-22",
  "w": 6,
  "n": 22,
  "p": 87,
  "key": "D",
  "stem": "Which statement best describes context restoration?",
  "ar": "أي عبارة تصف مصطلح ⁦context restoration⁩ بصورة أدق؟",
  "ex": "context restoration — dispatcher action that restores the selected process state before execution resumes",
  "exar": "استرجاع الحالة المحفوظة للعملية",
  "type": "Description",
  "options": [
   {
    "text": "Dispatcher action that returns execution to the selected process in user mode",
    "correct": false
   },
   {
    "text": "Clock time at which a process becomes available for scheduling",
    "correct": false
   },
   {
    "text": "Time needed to stop one process and start another",
    "correct": false
   },
   {
    "text": "dispatcher action that restores the selected process state before execution resumes",
    "correct": true
   }
  ]
 },
 {
  "id": "t6-23",
  "w": 6,
  "n": 23,
  "p": 88,
  "key": "B",
  "stem": "Which term best matches this description: dispatcher jump to the correct location in the selected program?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ الانتقال إلى التعليمة الصحيحة عند استئناف التنفيذ",
  "ex": "instruction-pointer transfer — dispatcher jump to the correct location in the selected program",
  "exar": "الانتقال إلى التعليمة الصحيحة عند استئناف التنفيذ",
  "type": "Term",
  "options": [
   {
    "text": "low turnaround time",
    "correct": false
   },
   {
    "text": "instruction-pointer transfer",
    "correct": true
   },
   {
    "text": "completion time",
    "correct": false
   },
   {
    "text": "workload-dependent criterion",
    "correct": false
   }
  ]
 },
 {
  "id": "t6-24",
  "w": 6,
  "n": 24,
  "p": 88,
  "key": "B",
  "stem": "Which statement best describes dispatch overhead?",
  "ar": "أي عبارة تصف مصطلح ⁦dispatch overhead⁩ بصورة أدق؟",
  "ex": "dispatch overhead — CPU time consumed by changing execution from one process to another",
  "exar": "الوقت المستهلك في تسليم التحكم",
  "type": "Description",
  "options": [
   {
    "text": "Quantitative measure used to compare schedules or scheduling algorithms",
    "correct": false
   },
   {
    "text": "CPU time consumed by changing execution from one process to another",
    "correct": true
   },
   {
    "text": "Optimization direction used for criteria such as CPU utilization and throughput",
    "correct": false
   },
   {
    "text": "principle that the importance of scheduling metrics changes between batch and interactive systems",
    "correct": false
   }
  ]
 },
 {
  "id": "t6-25",
  "w": 6,
  "n": 25,
  "p": 88,
  "key": "D",
  "stem": "Which term best matches this description: goal of keeping the processor busy with useful work?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ إبقاء المعالج مشغولاً معظم الوقت",
  "ex": "high CPU utilization — goal of keeping the processor busy with useful work",
  "exar": "إبقاء المعالج مشغولاً معظم الوقت",
  "type": "Term",
  "options": [
   {
    "text": "scheduling criterion",
    "correct": false
   },
   {
    "text": "performance metric",
    "correct": false
   },
   {
    "text": "interactive system",
    "correct": false
   },
   {
    "text": "high CPU utilization",
    "correct": true
   }
  ]
 },
 {
  "id": "t6-26",
  "w": 6,
  "n": 26,
  "p": 88,
  "key": "C",
  "stem": "Which statement best describes high throughput?",
  "ar": "أي عبارة تصف مصطلح ⁦high throughput⁩ بصورة أدق؟",
  "ex": "high throughput — goal of completing many processes per unit time",
  "exar": "إنهاء أكبر عدد من العمليات في وحدة الزمن",
  "type": "Description",
  "options": [
   {
    "text": "Optimization direction used for criteria such as CPU utilization and throughput",
    "correct": false
   },
   {
    "text": "CPU time consumed by changing execution from one process to another",
    "correct": false
   },
   {
    "text": "goal of completing many processes per unit time",
    "correct": true
   },
   {
    "text": "System in which prompt response to user requests is especially important",
    "correct": false
   }
  ]
 },
 {
  "id": "t6-27",
  "w": 6,
  "n": 27,
  "p": 88,
  "key": "C",
  "stem": "Which term best matches this description: goal of reducing the interval from arrival or submission to completion?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ تقليل المدة بين الوصول والانتهاء",
  "ex": "low turnaround time — goal of reducing the interval from arrival or submission to completion",
  "exar": "تقليل المدة بين الوصول والانتهاء",
  "type": "Term",
  "options": [
   {
    "text": "batch system",
    "correct": false
   },
   {
    "text": "low waiting time",
    "correct": false
   },
   {
    "text": "low turnaround time",
    "correct": true
   },
   {
    "text": "workload-dependent criterion",
    "correct": false
   }
  ]
 },
 {
  "id": "t6-28",
  "w": 6,
  "n": 28,
  "p": 89,
  "key": "D",
  "stem": "Which statement best describes low waiting time?",
  "ar": "أي عبارة تصف مصطلح ⁦low waiting time⁩ بصورة أدق؟",
  "ex": "low waiting time — goal of reducing time spent in the ready queue",
  "exar": "تقليل البقاء في طابور الجاهزين",
  "type": "Description",
  "options": [
   {
    "text": "Total time a process spends waiting in the ready queue",
    "correct": false
   },
   {
    "text": "dispatcher action that restores the selected process state before execution resumes",
    "correct": false
   },
   {
    "text": "goal of completing many processes per unit time",
    "correct": false
   },
   {
    "text": "goal of reducing time spent in the ready queue",
    "correct": true
   }
  ]
 },
 {
  "id": "t6-29",
  "w": 6,
  "n": 29,
  "p": 89,
  "key": "B",
  "stem": "Which term best matches this description: goal of reducing delay until the first response begins?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ تقليل التأخير قبل أول استجابة",
  "ex": "low response time — goal of reducing delay until the first response begins",
  "exar": "تقليل التأخير قبل أول استجابة",
  "type": "Term",
  "options": [
   {
    "text": "CPU utilization",
    "correct": false
   },
   {
    "text": "low response time",
    "correct": true
   },
   {
    "text": "useful CPU time",
    "correct": false
   },
   {
    "text": "minimize",
    "correct": false
   }
  ]
 },
 {
  "id": "t6-30",
  "w": 6,
  "n": 30,
  "p": 89,
  "key": "A",
  "stem": "Which statement best describes workload-dependent criterion?",
  "ar": "أي عبارة تصف مصطلح ⁦workload-dependent criterion⁩ بصورة أدق؟",
  "ex": "workload-dependent criterion — principle that the importance of scheduling metrics changes between batch and interactive systems",
  "exar": "تحديد أهمية المقياس بحسب طبيعة العمل",
  "type": "Description",
  "options": [
   {
    "text": "principle that the importance of scheduling metrics changes between batch and interactive systems",
    "correct": true
   },
   {
    "text": "goal of reducing delay until the first response begins",
    "correct": false
   },
   {
    "text": "OS component that gives CPU control to the process selected by the scheduler",
    "correct": false
   },
   {
    "text": "Time from submission or request until the first response is produced",
    "correct": false
   }
  ]
 },
 {
  "id": "t7-1",
  "w": 7,
  "n": 1,
  "p": 98,
  "key": "A",
  "stem": "Which term best matches this description: First-Come, First-Served scheduling, which allocates the CPU in arrival order?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ خدمة العمليات بترتيب الوصول",
  "ex": "FCFS — First-Come, First-Served scheduling, which allocates the CPU in arrival order",
  "exar": "خدمة العمليات بترتيب الوصول",
  "type": "Term",
  "options": [
   {
    "text": "FCFS",
    "correct": true
   },
   {
    "text": "FIFO queue",
    "correct": false
   },
   {
    "text": "nonpreemptive FCFS",
    "correct": false
   },
   {
    "text": "average turnaround time",
    "correct": false
   }
  ]
 },
 {
  "id": "t7-2",
  "w": 7,
  "n": 2,
  "p": 98,
  "key": "A",
  "stem": "Which statement best describes CPU-bound process?",
  "ar": "أي عبارة تصف مصطلح ⁦CPU-bound process⁩ بصورة أدق؟",
  "ex": "CPU-bound process — Process that tends to have long CPU bursts",
  "exar": "عملية ذات فترات تنفيذ طويلة",
  "type": "Description",
  "options": [
   {
    "text": "Process that tends to have long CPU bursts",
    "correct": true
   },
   {
    "text": "FCFS behavior in which the running process keeps the CPU until its burst ends or it blocks",
    "correct": false
   },
   {
    "text": "delay imposed on short processes when a long CPU burst is ahead of them",
    "correct": false
   },
   {
    "text": "First-in, first-out queue used naturally to implement FCFS",
    "correct": false
   }
  ]
 },
 {
  "id": "t7-3",
  "w": 7,
  "n": 3,
  "p": 98,
  "key": "B",
  "stem": "Which term best matches this description: FCFS advantage resulting from straightforward implementation and reasoning?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ سهولة التنفيذ باستعمال طابور واحد",
  "ex": "simplicity — FCFS advantage resulting from straightforward implementation and reasoning",
  "exar": "سهولة التنفيذ باستعمال طابور واحد",
  "type": "Term",
  "options": [
   {
    "text": "waiting time",
    "correct": false
   },
   {
    "text": "simplicity",
    "correct": true
   },
   {
    "text": "FIFO implementation",
    "correct": false
   },
   {
    "text": "interactive weakness",
    "correct": false
   }
  ]
 },
 {
  "id": "t7-4",
  "w": 7,
  "n": 4,
  "p": 98,
  "key": "D",
  "stem": "Which statement best describes average waiting time?",
  "ar": "أي عبارة تصف مصطلح ⁦average waiting time⁩ بصورة أدق؟",
  "ex": "average waiting time — Sum of process waiting times divided by the number of processes",
  "exar": "مجموع أزمنة الانتظار مقسوماً على عدد العمليات",
  "type": "Description",
  "options": [
   {
    "text": "possible reduction in CPU/device overlap caused by the convoy effect",
    "correct": false
   },
   {
    "text": "First-Come, First-Served scheduling, which allocates the CPU in arrival order",
    "correct": false
   },
   {
    "text": "Time at which a process finishes",
    "correct": false
   },
   {
    "text": "Sum of process waiting times divided by the number of processes",
    "correct": true
   }
  ]
 },
 {
  "id": "t7-5",
  "w": 7,
  "n": 5,
  "p": 99,
  "key": "C",
  "stem": "Which term best matches this description: Case in which a stated queue order or tie-breaking rule determines FCFS order?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ وصول عدة عمليات بالوقت نفسه والحاجة لكسر التعادل",
  "ex": "same-arrival tie — Case in which a stated queue order or tie-breaking rule determines FCFS order",
  "exar": "وصول عدة عمليات بالوقت نفسه والحاجة لكسر التعادل",
  "type": "Term",
  "options": [
   {
    "text": "average waiting time",
    "correct": false
   },
   {
    "text": "completion time",
    "correct": false
   },
   {
    "text": "same-arrival tie",
    "correct": true
   },
   {
    "text": "device-utilization impact",
    "correct": false
   }
  ]
 },
 {
  "id": "t7-6",
  "w": 7,
  "n": 6,
  "p": 99,
  "key": "B",
  "stem": "Which statement best describes nonpreemptive FCFS?",
  "ar": "أي عبارة تصف مصطلح ⁦nonpreemptive FCFS⁩ بصورة أدق؟",
  "ex": "nonpreemptive FCFS — FCFS behavior in which the running process keeps the CPU until its burst ends or it blocks",
  "exar": "استمرار أول عملية حتى تنتظر أو تنتهي",
  "type": "Description",
  "options": [
   {
    "text": "Case in which a stated queue order or tie-breaking rule determines FCFS order",
    "correct": false
   },
   {
    "text": "FCFS behavior in which the running process keeps the CPU until its burst ends or it blocks",
    "correct": true
   },
   {
    "text": "Process that tends to have many short CPU bursts followed by I/O",
    "correct": false
   },
   {
    "text": "FCFS rule that the earliest CPU requester receives service first",
    "correct": false
   }
  ]
 },
 {
  "id": "t7-7",
  "w": 7,
  "n": 7,
  "p": 99,
  "key": "B",
  "stem": "Which term best matches this description: Sequence in which processes enter the ready queue?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ ترتيب طلب المعالج",
  "ex": "arrival order — Sequence in which processes enter the ready queue",
  "exar": "ترتيب طلب المعالج",
  "type": "Term",
  "options": [
   {
    "text": "priority-independent service",
    "correct": false
   },
   {
    "text": "arrival order",
    "correct": true
   },
   {
    "text": "convoy effect",
    "correct": false
   },
   {
    "text": "time-sharing limitation",
    "correct": false
   }
  ]
 },
 {
  "id": "t7-8",
  "w": 7,
  "n": 8,
  "p": 99,
  "key": "D",
  "stem": "Which statement best describes schedule calculation?",
  "ar": "أي عبارة تصف مصطلح ⁦schedule calculation⁩ بصورة أدق؟",
  "ex": "schedule calculation — Procedure of building the timeline and deriving completion, turnaround, and waiting times",
  "exar": "حساب أوقات البدء والانتهاء من ترتيب التنفيذ",
  "type": "Description",
  "options": [
   {
    "text": "Process that tends to have many short CPU bursts followed by I/O",
    "correct": false
   },
   {
    "text": "Time a process spends in the ready queue",
    "correct": false
   },
   {
    "text": "Sequence in which processes enter the ready queue",
    "correct": false
   },
   {
    "text": "Procedure of building the timeline and deriving completion, turnaround, and waiting times",
    "correct": true
   }
  ]
 },
 {
  "id": "t7-9",
  "w": 7,
  "n": 9,
  "p": 100,
  "key": "C",
  "stem": "Which term best matches this description: Time from arrival until completion?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ من الوصول حتى اكتمال العملية",
  "ex": "turnaround time — Time from arrival until completion",
  "exar": "من الوصول حتى اكتمال العملية",
  "type": "Term",
  "options": [
   {
    "text": "average waiting time",
    "correct": false
   },
   {
    "text": "FIFO queue",
    "correct": false
   },
   {
    "text": "turnaround time",
    "correct": true
   },
   {
    "text": "simplicity",
    "correct": false
   }
  ]
 },
 {
  "id": "t7-10",
  "w": 7,
  "n": 10,
  "p": 100,
  "key": "D",
  "stem": "Which statement best describes I/O-bound process?",
  "ar": "أي عبارة تصف مصطلح ⁦I/O-bound process⁩ بصورة أدق؟",
  "ex": "I/O-bound process — Process that tends to have many short CPU bursts followed by I/O",
  "exar": "عملية ذات فترات تنفيذ قصيرة وانتظار متكرر للأجهزة",
  "type": "Description",
  "options": [
   {
    "text": "Process that tends to have long CPU bursts",
    "correct": false
   },
   {
    "text": "weakness of FCFS caused by nonpreemptive service and potentially slow response",
    "correct": false
   },
   {
    "text": "Timeline diagram showing which process uses the CPU during each interval",
    "correct": false
   },
   {
    "text": "Process that tends to have many short CPU bursts followed by I/O",
    "correct": true
   }
  ]
 },
 {
  "id": "t7-11",
  "w": 7,
  "n": 11,
  "p": 100,
  "key": "B",
  "stem": "Which term best matches this description: Advantage arising from the simple FIFO selection rule?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ كلفة قليلة لاتخاذ قرار الجدولة",
  "ex": "low overhead — Advantage arising from the simple FIFO selection rule",
  "exar": "كلفة قليلة لاتخاذ قرار الجدولة",
  "type": "Term",
  "options": [
   {
    "text": "nonpreemptive FCFS",
    "correct": false
   },
   {
    "text": "low overhead",
    "correct": true
   },
   {
    "text": "I/O-bound process",
    "correct": false
   },
   {
    "text": "no priority-based starvation",
    "correct": false
   }
  ]
 },
 {
  "id": "t7-12",
  "w": 7,
  "n": 12,
  "p": 100,
  "key": "C",
  "stem": "Which statement best describes waiting time?",
  "ar": "أي عبارة تصف مصطلح ⁦waiting time⁩ بصورة أدق؟",
  "ex": "waiting time — Time a process spends in the ready queue",
  "exar": "مجموع فترات الانتظار في طابور الجاهزين",
  "type": "Description",
  "options": [
   {
    "text": "Process that tends to have many short CPU bursts followed by I/O",
    "correct": false
   },
   {
    "text": "Time at which a process finishes",
    "correct": false
   },
   {
    "text": "Time a process spends in the ready queue",
    "correct": true
   },
   {
    "text": "weakness of FCFS caused by nonpreemptive service and potentially slow response",
    "correct": false
   }
  ]
 },
 {
  "id": "t7-13",
  "w": 7,
  "n": 13,
  "p": 100,
  "key": "A",
  "stem": "Which term best matches this description: Property that FCFS performance can change greatly when arrival order changes?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ تغير متوسط الانتظار عند تغيير الترتيب",
  "ex": "order sensitivity — Property that FCFS performance can change greatly when arrival order changes",
  "exar": "تغير متوسط الانتظار عند تغيير الترتيب",
  "type": "Term",
  "options": [
   {
    "text": "order sensitivity",
    "correct": true
   },
   {
    "text": "long-job blocking",
    "correct": false
   },
   {
    "text": "waiting time",
    "correct": false
   },
   {
    "text": "arrival-order dependence",
    "correct": false
   }
  ]
 },
 {
  "id": "t7-14",
  "w": 7,
  "n": 14,
  "p": 101,
  "key": "C",
  "stem": "Which statement best describes FIFO queue?",
  "ar": "أي عبارة تصف مصطلح ⁦FIFO queue⁩ بصورة أدق؟",
  "ex": "FIFO queue — First-in, first-out queue used naturally to implement FCFS",
  "exar": "أول داخل هو أول خارج",
  "type": "Description",
  "options": [
   {
    "text": "FCFS advantage resulting from straightforward implementation and reasoning",
    "correct": false
   },
   {
    "text": "Time a process spends in the ready queue",
    "correct": false
   },
   {
    "text": "First-in, first-out queue used naturally to implement FCFS",
    "correct": true
   },
   {
    "text": "FCFS behavior in which the running process keeps the CPU until its burst ends or it blocks",
    "correct": false
   }
  ]
 },
 {
  "id": "t7-15",
  "w": 7,
  "n": 15,
  "p": 101,
  "key": "B",
  "stem": "Which term best matches this description: Situation in which short or I/O-bound processes wait behind a long CPU-bound process?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ تأخر مهام قصيرة خلف عملية طويلة",
  "ex": "convoy effect — Situation in which short or I/O-bound processes wait behind a long CPU-bound process",
  "exar": "تأخر مهام قصيرة خلف عملية طويلة",
  "type": "Term",
  "options": [
   {
    "text": "arrival order",
    "correct": false
   },
   {
    "text": "convoy effect",
    "correct": true
   },
   {
    "text": "FIFO implementation",
    "correct": false
   },
   {
    "text": "same-arrival tie",
    "correct": false
   }
  ]
 },
 {
  "id": "t7-16",
  "w": 7,
  "n": 16,
  "p": 101,
  "key": "A",
  "stem": "Which statement best describes completion time?",
  "ar": "أي عبارة تصف مصطلح ⁦completion time⁩ بصورة أدق؟",
  "ex": "completion time — Time at which a process finishes",
  "exar": "لحظة انتهاء العملية",
  "type": "Description",
  "options": [
   {
    "text": "Time at which a process finishes",
    "correct": true
   },
   {
    "text": "Process that tends to have long CPU bursts",
    "correct": false
   },
   {
    "text": "use of a first-in, first-out ready queue to realize FCFS",
    "correct": false
   },
   {
    "text": "Process that tends to have many short CPU bursts followed by I/O",
    "correct": false
   }
  ]
 },
 {
  "id": "t7-17",
  "w": 7,
  "n": 17,
  "p": 101,
  "key": "A",
  "stem": "Which term best matches this description: Sum of turnaround times divided by the number of processes?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ مجموع أزمنة الدوران مقسوماً على عدد العمليات",
  "ex": "average turnaround time — Sum of turnaround times divided by the number of processes",
  "exar": "مجموع أزمنة الدوران مقسوماً على عدد العمليات",
  "type": "Term",
  "options": [
   {
    "text": "average turnaround time",
    "correct": true
   },
   {
    "text": "arrival order",
    "correct": false
   },
   {
    "text": "FCFS scheduling overhead",
    "correct": false
   },
   {
    "text": "no priority-based starvation",
    "correct": false
   }
  ]
 },
 {
  "id": "t7-18",
  "w": 7,
  "n": 18,
  "p": 101,
  "key": "B",
  "stem": "Which statement best describes no priority-based starvation?",
  "ar": "أي عبارة تصف مصطلح ⁦no priority-based starvation⁩ بصورة أدق؟",
  "ex": "no priority-based starvation — Property that FCFS does not indefinitely bypass a process because of priority",
  "exar": "عدم تأجيل المهام بسبب أولويات أعلى",
  "type": "Description",
  "options": [
   {
    "text": "Advantage arising from the simple FIFO selection rule",
    "correct": false
   },
   {
    "text": "Property that FCFS does not indefinitely bypass a process because of priority",
    "correct": true
   },
   {
    "text": "Time a process spends in the ready queue",
    "correct": false
   },
   {
    "text": "FCFS property that does not bypass a process because of a priority value",
    "correct": false
   }
  ]
 },
 {
  "id": "t7-19",
  "w": 7,
  "n": 19,
  "p": 102,
  "key": "B",
  "stem": "Which term best matches this description: Poor response behavior that can occur because FCFS is nonpreemptive?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ احتمال بطء الاستجابة خلف مهمة طويلة",
  "ex": "interactive weakness — Poor response behavior that can occur because FCFS is nonpreemptive",
  "exar": "احتمال بطء الاستجابة خلف مهمة طويلة",
  "type": "Term",
  "options": [
   {
    "text": "simplicity",
    "correct": false
   },
   {
    "text": "interactive weakness",
    "correct": true
   },
   {
    "text": "FCFS turnaround calculation",
    "correct": false
   },
   {
    "text": "average turnaround time",
    "correct": false
   }
  ]
 },
 {
  "id": "t7-20",
  "w": 7,
  "n": 20,
  "p": 102,
  "key": "D",
  "stem": "Which statement best describes Gantt chart?",
  "ar": "أي عبارة تصف مصطلح ⁦Gantt chart⁩ بصورة أدق؟",
  "ex": "Gantt chart — Timeline diagram showing which process uses the CPU during each interval",
  "exar": "مخطط يبين من يستعمل المعالج عبر الزمن",
  "type": "Description",
  "options": [
   {
    "text": "delay imposed on short processes when a long CPU burst is ahead of them",
    "correct": false
   },
   {
    "text": "FCFS property that does not bypass a process because of a priority value",
    "correct": false
   },
   {
    "text": "Situation in which short or I/O-bound processes wait behind a long CPU-bound process",
    "correct": false
   },
   {
    "text": "Timeline diagram showing which process uses the CPU during each interval",
    "correct": true
   }
  ]
 },
 {
  "id": "t7-21",
  "w": 7,
  "n": 21,
  "p": 102,
  "key": "B",
  "stem": "Which term best matches this description: use of a first-in, first-out ready queue to realize FCFS?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ إضافة العمليات للذيل واختيار الرأس",
  "ex": "FIFO implementation — use of a first-in, first-out ready queue to realize FCFS",
  "exar": "إضافة العمليات للذيل واختيار الرأس",
  "type": "Term",
  "options": [
   {
    "text": "FCFS scheduling overhead",
    "correct": false
   },
   {
    "text": "FIFO implementation",
    "correct": true
   },
   {
    "text": "completion time",
    "correct": false
   },
   {
    "text": "Gantt chart",
    "correct": false
   }
  ]
 },
 {
  "id": "t7-22",
  "w": 7,
  "n": 22,
  "p": 102,
  "key": "D",
  "stem": "Which statement best describes first request first service?",
  "ar": "أي عبارة تصف مصطلح ⁦first request first service⁩ بصورة أدق؟",
  "ex": "first request first service — FCFS rule that the earliest CPU requester receives service first",
  "exar": "تخدم العملية التي تطلب المعالج أولاً",
  "type": "Description",
  "options": [
   {
    "text": "FCFS behavior in which the running process keeps the CPU until its burst ends or it blocks",
    "correct": false
   },
   {
    "text": "Advantage arising from the simple FIFO selection rule",
    "correct": false
   },
   {
    "text": "Sum of turnaround times divided by the number of processes",
    "correct": false
   },
   {
    "text": "FCFS rule that the earliest CPU requester receives service first",
    "correct": true
   }
  ]
 },
 {
  "id": "t7-23",
  "w": 7,
  "n": 23,
  "p": 103,
  "key": "A",
  "stem": "Which term best matches this description: property that FCFS results can change substantially when process order changes?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ تأثر الأداء بترتيب الوصول",
  "ex": "arrival-order dependence — property that FCFS results can change substantially when process order changes",
  "exar": "تأثر الأداء بترتيب الوصول",
  "type": "Term",
  "options": [
   {
    "text": "arrival-order dependence",
    "correct": true
   },
   {
    "text": "average turnaround time",
    "correct": false
   },
   {
    "text": "device-utilization impact",
    "correct": false
   },
   {
    "text": "FIFO queue",
    "correct": false
   }
  ]
 },
 {
  "id": "t7-24",
  "w": 7,
  "n": 24,
  "p": 103,
  "key": "C",
  "stem": "Which statement best describes long-job blocking?",
  "ar": "أي عبارة تصف مصطلح ⁦long-job blocking⁩ بصورة أدق؟",
  "ex": "long-job blocking — delay imposed on short processes when a long CPU burst is ahead of them",
  "exar": "تعطيل مهام قصيرة خلف مهمة طويلة",
  "type": "Description",
  "options": [
   {
    "text": "Procedure of building the timeline and deriving completion, turnaround, and waiting times",
    "correct": false
   },
   {
    "text": "use of a first-in, first-out ready queue to realize FCFS",
    "correct": false
   },
   {
    "text": "delay imposed on short processes when a long CPU burst is ahead of them",
    "correct": true
   },
   {
    "text": "Timeline diagram showing which process uses the CPU during each interval",
    "correct": false
   }
  ]
 },
 {
  "id": "t7-25",
  "w": 7,
  "n": 25,
  "p": 103,
  "key": "C",
  "stem": "Which term best matches this description: possible reduction in CPU/device overlap caused by the convoy effect?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ تأثر استغلال الأجهزة بانتظار العمليات",
  "ex": "device-utilization impact — possible reduction in CPU/device overlap caused by the convoy effect",
  "exar": "تأثر استغلال الأجهزة بانتظار العمليات",
  "type": "Term",
  "options": [
   {
    "text": "convoy effect",
    "correct": false
   },
   {
    "text": "arrival-order dependence",
    "correct": false
   },
   {
    "text": "device-utilization impact",
    "correct": true
   },
   {
    "text": "same-arrival tie",
    "correct": false
   }
  ]
 },
 {
  "id": "t7-26",
  "w": 7,
  "n": 26,
  "p": 103,
  "key": "D",
  "stem": "Which statement best describes average-wait calculation?",
  "ar": "أي عبارة تصف مصطلح ⁦average-wait calculation⁩ بصورة أدق؟",
  "ex": "average-wait calculation — sum of individual waiting times divided by the number of processes",
  "exar": "جمع فترات الانتظار وقسمتها على عدد المهام",
  "type": "Description",
  "options": [
   {
    "text": "Process that tends to have long CPU bursts",
    "correct": false
   },
   {
    "text": "possible reduction in CPU/device overlap caused by the convoy effect",
    "correct": false
   },
   {
    "text": "Time at which a process finishes",
    "correct": false
   },
   {
    "text": "sum of individual waiting times divided by the number of processes",
    "correct": true
   }
  ]
 },
 {
  "id": "t7-27",
  "w": 7,
  "n": 27,
  "p": 103,
  "key": "A",
  "stem": "Which term best matches this description: completion time minus arrival time for each process under an FCFS schedule?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ طرح الوصول من الإكمال لكل عملية",
  "ex": "FCFS turnaround calculation — completion time minus arrival time for each process under an FCFS schedule",
  "exar": "طرح الوصول من الإكمال لكل عملية",
  "type": "Term",
  "options": [
   {
    "text": "FCFS turnaround calculation",
    "correct": true
   },
   {
    "text": "waiting time",
    "correct": false
   },
   {
    "text": "device-utilization impact",
    "correct": false
   },
   {
    "text": "average turnaround time",
    "correct": false
   }
  ]
 },
 {
  "id": "t7-28",
  "w": 7,
  "n": 28,
  "p": 104,
  "key": "D",
  "stem": "Which statement best describes priority-independent service?",
  "ar": "أي عبارة تصف مصطلح ⁦priority-independent service⁩ بصورة أدق؟",
  "ex": "priority-independent service — FCFS property that does not bypass a process because of a priority value",
  "exar": "تحديد الترتيب بالوصول دون الأولوية",
  "type": "Description",
  "options": [
   {
    "text": "Time from arrival until completion",
    "correct": false
   },
   {
    "text": "FCFS rule that the earliest CPU requester receives service first",
    "correct": false
   },
   {
    "text": "Property that FCFS does not indefinitely bypass a process because of priority",
    "correct": false
   },
   {
    "text": "FCFS property that does not bypass a process because of a priority value",
    "correct": true
   }
  ]
 },
 {
  "id": "t7-29",
  "w": 7,
  "n": 29,
  "p": 104,
  "key": "A",
  "stem": "Which term best matches this description: weakness of FCFS caused by nonpreemptive service and potentially slow response?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ العملية الطويلة قد تؤخر تفاعل الآخرين",
  "ex": "time-sharing limitation — weakness of FCFS caused by nonpreemptive service and potentially slow response",
  "exar": "العملية الطويلة قد تؤخر تفاعل الآخرين",
  "type": "Term",
  "options": [
   {
    "text": "time-sharing limitation",
    "correct": true
   },
   {
    "text": "nonpreemptive FCFS",
    "correct": false
   },
   {
    "text": "arrival-order dependence",
    "correct": false
   },
   {
    "text": "FCFS scheduling overhead",
    "correct": false
   }
  ]
 },
 {
  "id": "t7-30",
  "w": 7,
  "n": 30,
  "p": 104,
  "key": "C",
  "stem": "Which statement best describes FCFS scheduling overhead?",
  "ar": "أي عبارة تصف مصطلح ⁦FCFS scheduling overhead⁩ بصورة أدق؟",
  "ex": "FCFS scheduling overhead — relatively low overhead resulting from simple FIFO selection",
  "exar": "كلفة اختيار منخفضة لطابور بسيط",
  "type": "Description",
  "options": [
   {
    "text": "Poor response behavior that can occur because FCFS is nonpreemptive",
    "correct": false
   },
   {
    "text": "Sequence in which processes enter the ready queue",
    "correct": false
   },
   {
    "text": "relatively low overhead resulting from simple FIFO selection",
    "correct": true
   },
   {
    "text": "sum of individual waiting times divided by the number of processes",
    "correct": false
   }
  ]
 },
 {
  "id": "t8-1",
  "w": 8,
  "n": 1,
  "p": 114,
  "key": "C",
  "stem": "Which term best matches this description: Prediction method combining recent measured burst behavior with a previous estimate?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ ترجيح الفترات الحديثة والقديمة لتوقع التالية",
  "ex": "exponential averaging — Prediction method combining recent measured burst behavior with a previous estimate",
  "exar": "ترجيح الفترات الحديثة والقديمة لتوقع التالية",
  "type": "Term",
  "options": [
   {
    "text": "shortest-next-burst rule",
    "correct": false
   },
   {
    "text": "burst estimate",
    "correct": false
   },
   {
    "text": "exponential averaging",
    "correct": true
   },
   {
    "text": "CPU-burst prediction",
    "correct": false
   }
  ]
 },
 {
  "id": "t8-2",
  "w": 8,
  "n": 2,
  "p": 114,
  "key": "B",
  "stem": "Which statement best describes short-job preference?",
  "ar": "أي عبارة تصف مصطلح ⁦short-job preference⁩ بصورة أدق؟",
  "ex": "short-job preference — SJF behavior of favoring processes with smaller predicted CPU bursts",
  "exar": "تفضيل أقصر فترة تنفيذ",
  "type": "Description",
  "options": [
   {
    "text": "Time at which a process becomes ready",
    "correct": false
   },
   {
    "text": "SJF behavior of favoring processes with smaller predicted CPU bursts",
    "correct": true
   },
   {
    "text": "observed historical burst value that can contribute to prediction",
    "correct": false
   },
   {
    "text": "selection of the ready process with the smallest predicted next CPU burst",
    "correct": false
   }
  ]
 },
 {
  "id": "t8-3",
  "w": 8,
  "n": 3,
  "p": 114,
  "key": "B",
  "stem": "Which term best matches this description: Timeline used to represent SJF or SRTF execution?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ مخطط يبين من يستعمل المعالج عبر الزمن",
  "ex": "Gantt chart — Timeline used to represent SJF or SRTF execution",
  "exar": "مخطط يبين من يستعمل المعالج عبر الزمن",
  "type": "Term",
  "options": [
   {
    "text": "waiting-time advantage",
    "correct": false
   },
   {
    "text": "Gantt chart",
    "correct": true
   },
   {
    "text": "prediction weight",
    "correct": false
   },
   {
    "text": "burst time",
    "correct": false
   }
  ]
 },
 {
  "id": "t8-4",
  "w": 8,
  "n": 4,
  "p": 114,
  "key": "D",
  "stem": "Which statement best describes long process?",
  "ar": "أي عبارة تصف مصطلح ⁦long process⁩ بصورة أدق؟",
  "ex": "long process — Process with a relatively large CPU burst that may be delayed under SJF",
  "exar": "عملية تحتاج فترة تنفيذ طويلة",
  "type": "Description",
  "options": [
   {
    "text": "SJF property of minimizing average waiting for a given set when burst lengths are known",
    "correct": false
   },
   {
    "text": "Shortest-Remaining-Time-First, the preemptive form of SJF",
    "correct": false
   },
   {
    "text": "extra overhead caused by preemptions in shortest-remaining-time-first scheduling",
    "correct": false
   },
   {
    "text": "Process with a relatively large CPU burst that may be delayed under SJF",
    "correct": true
   }
  ]
 },
 {
  "id": "t8-5",
  "w": 8,
  "n": 5,
  "p": 115,
  "key": "C",
  "stem": "Which term best matches this description: Time at which a process becomes ready?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ وقت وصول العملية للنظام",
  "ex": "arrival time — Time at which a process becomes ready",
  "exar": "وقت وصول العملية للنظام",
  "type": "Term",
  "options": [
   {
    "text": "waiting-time advantage",
    "correct": false
   },
   {
    "text": "SJF versus FCFS comparison",
    "correct": false
   },
   {
    "text": "arrival time",
    "correct": true
   },
   {
    "text": "exponential averaging",
    "correct": false
   }
  ]
 },
 {
  "id": "t8-6",
  "w": 8,
  "n": 6,
  "p": 115,
  "key": "C",
  "stem": "Which statement best describes preemptive overhead?",
  "ar": "أي عبارة تصف مصطلح ⁦preemptive overhead⁩ بصورة أدق؟",
  "ex": "preemptive overhead — Extra context-switch and scheduling cost introduced by SRTF",
  "exar": "كلفة إضافية لتبديل العمليات عند الاستباق",
  "type": "Description",
  "options": [
   {
    "text": "CPU service time required by a process",
    "correct": false
   },
   {
    "text": "Shortest-Job-First scheduling, which selects the process with the shortest next CPU burst",
    "correct": false
   },
   {
    "text": "Extra context-switch and scheduling cost introduced by SRTF",
    "correct": true
   },
   {
    "text": "SJF form that can interrupt the current process for a newly ready shorter remaining job",
    "correct": false
   }
  ]
 },
 {
  "id": "t8-7",
  "w": 8,
  "n": 7,
  "p": 115,
  "key": "D",
  "stem": "Which term best matches this description: Difference between predicted and actual next CPU-burst length?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ الفرق بين الفترة المتوقعة والفعلية",
  "ex": "prediction error — Difference between predicted and actual next CPU-burst length",
  "exar": "الفرق بين الفترة المتوقعة والفعلية",
  "type": "Term",
  "options": [
   {
    "text": "burst time",
    "correct": false
   },
   {
    "text": "long process",
    "correct": false
   },
   {
    "text": "turnaround time",
    "correct": false
   },
   {
    "text": "prediction error",
    "correct": true
   }
  ]
 },
 {
  "id": "t8-8",
  "w": 8,
  "n": 8,
  "p": 115,
  "key": "D",
  "stem": "Which statement best describes completion time?",
  "ar": "أي عبارة تصف مصطلح ⁦completion time⁩ بصورة أدق؟",
  "ex": "completion time — Time at which a scheduled process finishes",
  "exar": "لحظة انتهاء العملية",
  "type": "Description",
  "options": [
   {
    "text": "predicted value used because the exact next CPU burst is normally unknown",
    "correct": false
   },
   {
    "text": "selection of the ready process with the smallest predicted next CPU burst",
    "correct": false
   },
   {
    "text": "Secondary rule used when two candidate processes have equal shortest bursts",
    "correct": false
   },
   {
    "text": "Time at which a scheduled process finishes",
    "correct": true
   }
  ]
 },
 {
  "id": "t8-9",
  "w": 8,
  "n": 9,
  "p": 115,
  "key": "C",
  "stem": "Which term best matches this description: Completion time minus arrival time?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ من الوصول حتى اكتمال العملية",
  "ex": "turnaround time — Completion time minus arrival time",
  "exar": "من الوصول حتى اكتمال العملية",
  "type": "Term",
  "options": [
   {
    "text": "remaining time",
    "correct": false
   },
   {
    "text": "short-job responsiveness",
    "correct": false
   },
   {
    "text": "turnaround time",
    "correct": true
   },
   {
    "text": "completion time",
    "correct": false
   }
  ]
 },
 {
  "id": "t8-10",
  "w": 8,
  "n": 10,
  "p": 116,
  "key": "B",
  "stem": "Which statement best describes waiting-time advantage?",
  "ar": "أي عبارة تصف مصطلح ⁦waiting-time advantage⁩ بصورة أدق؟",
  "ex": "waiting-time advantage — Benefit SJF obtains by reducing accumulated waiting when short jobs run first",
  "exar": "تقليل متوسط الانتظار بتقديم المهام القصيرة",
  "type": "Description",
  "options": [
   {
    "text": "Prediction method combining recent measured burst behavior with a previous estimate",
    "correct": false
   },
   {
    "text": "Benefit SJF obtains by reducing accumulated waiting when short jobs run first",
    "correct": true
   },
   {
    "text": "factor in exponential averaging that controls emphasis on recent versus older behavior",
    "correct": false
   },
   {
    "text": "CPU service time required by a process",
    "correct": false
   }
  ]
 },
 {
  "id": "t8-11",
  "w": 8,
  "n": 11,
  "p": 116,
  "key": "B",
  "stem": "Which term best matches this description: Amount of CPU burst still required by a running or ready process?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ الزمن اللازم لإكمال الفترة الحالية",
  "ex": "remaining time — Amount of CPU burst still required by a running or ready process",
  "exar": "الزمن اللازم لإكمال الفترة الحالية",
  "type": "Term",
  "options": [
   {
    "text": "turnaround time",
    "correct": false
   },
   {
    "text": "remaining time",
    "correct": true
   },
   {
    "text": "completion time",
    "correct": false
   },
   {
    "text": "burst estimate",
    "correct": false
   }
  ]
 },
 {
  "id": "t8-12",
  "w": 8,
  "n": 12,
  "p": 116,
  "key": "D",
  "stem": "Which statement best describes tie breaking?",
  "ar": "أي عبارة تصف مصطلح ⁦tie breaking⁩ بصورة أدق؟",
  "ex": "tie breaking — Secondary rule used when two candidate processes have equal shortest bursts",
  "exar": "قاعدة تفصل بين فترات متساوية",
  "type": "Description",
  "options": [
   {
    "text": "CPU service time required by a process",
    "correct": false
   },
   {
    "text": "Extra context-switch and scheduling cost introduced by SRTF",
    "correct": false
   },
   {
    "text": "risk that long processes wait excessively when shorter jobs keep arriving",
    "correct": false
   },
   {
    "text": "Secondary rule used when two candidate processes have equal shortest bursts",
    "correct": true
   }
  ]
 },
 {
  "id": "t8-13",
  "w": 8,
  "n": 13,
  "p": 116,
  "key": "A",
  "stem": "Which term best matches this description: SJF form in which the chosen process keeps the CPU for its current burst?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ اختيار الأقصر دون قطع العملية الجارية",
  "ex": "nonpreemptive SJF — SJF form in which the chosen process keeps the CPU for its current burst",
  "exar": "اختيار الأقصر دون قطع العملية الجارية",
  "type": "Term",
  "options": [
   {
    "text": "nonpreemptive SJF",
    "correct": true
   },
   {
    "text": "remaining time",
    "correct": false
   },
   {
    "text": "SJF",
    "correct": false
   },
   {
    "text": "burst time",
    "correct": false
   }
  ]
 },
 {
  "id": "t8-14",
  "w": 8,
  "n": 14,
  "p": 117,
  "key": "B",
  "stem": "Which statement best describes SJF?",
  "ar": "أي عبارة تصف مصطلح ⁦SJF⁩ بصورة أدق؟",
  "ex": "SJF — Shortest-Job-First scheduling, which selects the process with the shortest next CPU burst",
  "exar": "اختيار أقصر فترة تنفيذ تالية",
  "type": "Description",
  "options": [
   {
    "text": "SJF property of minimizing average waiting for a given set when burst lengths are known",
    "correct": false
   },
   {
    "text": "Shortest-Job-First scheduling, which selects the process with the shortest next CPU burst",
    "correct": true
   },
   {
    "text": "Time at which a process becomes ready",
    "correct": false
   },
   {
    "text": "observed historical burst value that can contribute to prediction",
    "correct": false
   }
  ]
 },
 {
  "id": "t8-15",
  "w": 8,
  "n": 15,
  "p": 117,
  "key": "A",
  "stem": "Which term best matches this description: SJF property of minimizing average waiting for a given set when burst lengths are known?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ أقل متوسط انتظار عند معرفة الفترات للمهام المتاحة",
  "ex": "optimal average waiting time — SJF property of minimizing average waiting for a given set when burst lengths are known",
  "exar": "أقل متوسط انتظار عند معرفة الفترات للمهام المتاحة",
  "type": "Term",
  "options": [
   {
    "text": "optimal average waiting time",
    "correct": true
   },
   {
    "text": "preemption",
    "correct": false
   },
   {
    "text": "SRTF context-switch cost",
    "correct": false
   },
   {
    "text": "starvation",
    "correct": false
   }
  ]
 },
 {
  "id": "t8-16",
  "w": 8,
  "n": 16,
  "p": 117,
  "key": "A",
  "stem": "Which statement best describes CPU-burst prediction?",
  "ar": "أي عبارة تصف مصطلح ⁦CPU-burst prediction⁩ بصورة أدق؟",
  "ex": "CPU-burst prediction — Estimation of a process's next CPU-burst length",
  "exar": "تقدير الفترة المقبلة من الفترات السابقة",
  "type": "Description",
  "options": [
   {
    "text": "Estimation of a process's next CPU-burst length",
    "correct": true
   },
   {
    "text": "factor in exponential averaging that controls emphasis on recent versus older behavior",
    "correct": false
   },
   {
    "text": "SJF form that can interrupt the current process for a newly ready shorter remaining job",
    "correct": false
   },
   {
    "text": "Amount of CPU burst still required by a running or ready process",
    "correct": false
   }
  ]
 },
 {
  "id": "t8-17",
  "w": 8,
  "n": 17,
  "p": 117,
  "key": "D",
  "stem": "Which term best matches this description: CPU service time required by a process?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ مدة استخدام المعالج في فترة تنفيذ",
  "ex": "burst time — CPU service time required by a process",
  "exar": "مدة استخدام المعالج في فترة تنفيذ",
  "type": "Term",
  "options": [
   {
    "text": "prediction weight",
    "correct": false
   },
   {
    "text": "long-job delay",
    "correct": false
   },
   {
    "text": "turnaround time",
    "correct": false
   },
   {
    "text": "burst time",
    "correct": true
   }
  ]
 },
 {
  "id": "t8-18",
  "w": 8,
  "n": 18,
  "p": 117,
  "key": "A",
  "stem": "Which statement best describes SRTF?",
  "ar": "أي عبارة تصف مصطلح ⁦SRTF⁩ بصورة أدق؟",
  "ex": "SRTF — Shortest-Remaining-Time-First, the preemptive form of SJF",
  "exar": "اختيار أقل زمن متبق بصورة استباقية",
  "type": "Description",
  "options": [
   {
    "text": "Shortest-Remaining-Time-First, the preemptive form of SJF",
    "correct": true
   },
   {
    "text": "Extra context-switch and scheduling cost introduced by SRTF",
    "correct": false
   },
   {
    "text": "SJF property of minimizing average waiting for a given set when burst lengths are known",
    "correct": false
   },
   {
    "text": "SJF behavior of favoring processes with smaller predicted CPU bursts",
    "correct": false
   }
  ]
 },
 {
  "id": "t8-19",
  "w": 8,
  "n": 19,
  "p": 118,
  "key": "C",
  "stem": "Which term best matches this description: Interrupting a running process so another process can execute?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ إيقاف عملية جارية لإعطاء المعالج لأخرى",
  "ex": "preemption — Interrupting a running process so another process can execute",
  "exar": "إيقاف عملية جارية لإعطاء المعالج لأخرى",
  "type": "Term",
  "options": [
   {
    "text": "prediction error",
    "correct": false
   },
   {
    "text": "known-burst assumption",
    "correct": false
   },
   {
    "text": "preemption",
    "correct": true
   },
   {
    "text": "prediction weight",
    "correct": false
   }
  ]
 },
 {
  "id": "t8-20",
  "w": 8,
  "n": 20,
  "p": 118,
  "key": "A",
  "stem": "Which statement best describes starvation?",
  "ar": "أي عبارة تصف مصطلح ⁦starvation⁩ بصورة أدق؟",
  "ex": "starvation — Indefinite or excessive postponement that may affect long jobs when short jobs continue to arrive",
  "exar": "تأجيل طويل أو غير محدود لمهمة طويلة",
  "type": "Description",
  "options": [
   {
    "text": "Indefinite or excessive postponement that may affect long jobs when short jobs continue to arrive",
    "correct": true
   },
   {
    "text": "Difference between predicted and actual next CPU-burst length",
    "correct": false
   },
   {
    "text": "Amount of CPU burst still required by a running or ready process",
    "correct": false
   },
   {
    "text": "SJF behavior of favoring processes with smaller predicted CPU bursts",
    "correct": false
   }
  ]
 },
 {
  "id": "t8-21",
  "w": 8,
  "n": 21,
  "p": 118,
  "key": "B",
  "stem": "Which term best matches this description: selection of the ready process with the smallest predicted next CPU burst?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ المقارنة حسب الفترة التالية الأقصر",
  "ex": "shortest-next-burst rule — selection of the ready process with the smallest predicted next CPU burst",
  "exar": "المقارنة حسب الفترة التالية الأقصر",
  "type": "Term",
  "options": [
   {
    "text": "short-job preference",
    "correct": false
   },
   {
    "text": "shortest-next-burst rule",
    "correct": true
   },
   {
    "text": "short-job responsiveness",
    "correct": false
   },
   {
    "text": "preemption",
    "correct": false
   }
  ]
 },
 {
  "id": "t8-22",
  "w": 8,
  "n": 22,
  "p": 118,
  "key": "C",
  "stem": "Which statement best describes preemptive SJF?",
  "ar": "أي عبارة تصف مصطلح ⁦preemptive SJF⁩ بصورة أدق؟",
  "ex": "preemptive SJF — SJF form that can interrupt the current process for a newly ready shorter remaining job",
  "exar": "قطع العملية إذا وصلت مهمة بزمن متبق أقل",
  "type": "Description",
  "options": [
   {
    "text": "condition under which SJF achieves minimum average waiting time for a ready set",
    "correct": false
   },
   {
    "text": "Amount of CPU burst still required by a running or ready process",
    "correct": false
   },
   {
    "text": "SJF form that can interrupt the current process for a newly ready shorter remaining job",
    "correct": true
   },
   {
    "text": "Timeline used to represent SJF or SRTF execution",
    "correct": false
   }
  ]
 },
 {
  "id": "t8-23",
  "w": 8,
  "n": 23,
  "p": 119,
  "key": "B",
  "stem": "Which term best matches this description: condition under which SJF achieves minimum average waiting time for a ready set?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ افتراض معرفة مدد التنفيذ مسبقاً",
  "ex": "known-burst assumption — condition under which SJF achieves minimum average waiting time for a ready set",
  "exar": "افتراض معرفة مدد التنفيذ مسبقاً",
  "type": "Term",
  "options": [
   {
    "text": "completion time",
    "correct": false
   },
   {
    "text": "known-burst assumption",
    "correct": true
   },
   {
    "text": "remaining time",
    "correct": false
   },
   {
    "text": "long process",
    "correct": false
   }
  ]
 },
 {
  "id": "t8-24",
  "w": 8,
  "n": 24,
  "p": 119,
  "key": "A",
  "stem": "Which statement best describes burst estimate?",
  "ar": "أي عبارة تصف مصطلح ⁦burst estimate⁩ بصورة أدق؟",
  "ex": "burst estimate — predicted value used because the exact next CPU burst is normally unknown",
  "exar": "قيمة متوقعة لفترة التنفيذ التالية",
  "type": "Description",
  "options": [
   {
    "text": "predicted value used because the exact next CPU burst is normally unknown",
    "correct": true
   },
   {
    "text": "SJF form that can interrupt the current process for a newly ready shorter remaining job",
    "correct": false
   },
   {
    "text": "comparison in which SJF can reduce average waiting time when burst estimates are useful",
    "correct": false
   },
   {
    "text": "Timeline used to represent SJF or SRTF execution",
    "correct": false
   }
  ]
 },
 {
  "id": "t8-25",
  "w": 8,
  "n": 25,
  "p": 119,
  "key": "A",
  "stem": "Which term best matches this description: observed historical burst value that can contribute to prediction?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ فترة تنفيذ سابقة تدخل بالتوقع",
  "ex": "previous CPU burst — observed historical burst value that can contribute to prediction",
  "exar": "فترة تنفيذ سابقة تدخل بالتوقع",
  "type": "Term",
  "options": [
   {
    "text": "previous CPU burst",
    "correct": true
   },
   {
    "text": "burst time",
    "correct": false
   },
   {
    "text": "preemptive overhead",
    "correct": false
   },
   {
    "text": "preemptive SJF",
    "correct": false
   }
  ]
 },
 {
  "id": "t8-26",
  "w": 8,
  "n": 26,
  "p": 119,
  "key": "D",
  "stem": "Which statement best describes prediction weight?",
  "ar": "أي عبارة تصف مصطلح ⁦prediction weight⁩ بصورة أدق؟",
  "ex": "prediction weight — factor in exponential averaging that controls emphasis on recent versus older behavior",
  "exar": "مقدار تأثير القياسات الحديثة في التوقع",
  "type": "Description",
  "options": [
   {
    "text": "risk that long processes wait excessively when shorter jobs keep arriving",
    "correct": false
   },
   {
    "text": "Time at which a scheduled process finishes",
    "correct": false
   },
   {
    "text": "Extra context-switch and scheduling cost introduced by SRTF",
    "correct": false
   },
   {
    "text": "factor in exponential averaging that controls emphasis on recent versus older behavior",
    "correct": true
   }
  ]
 },
 {
  "id": "t8-27",
  "w": 8,
  "n": 27,
  "p": 120,
  "key": "D",
  "stem": "Which term best matches this description: benefit in which processes with short bursts receive service quickly?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ بدء المهام القصيرة بسرعة",
  "ex": "short-job responsiveness — benefit in which processes with short bursts receive service quickly",
  "exar": "بدء المهام القصيرة بسرعة",
  "type": "Term",
  "options": [
   {
    "text": "turnaround time",
    "correct": false
   },
   {
    "text": "long process",
    "correct": false
   },
   {
    "text": "prediction error",
    "correct": false
   },
   {
    "text": "short-job responsiveness",
    "correct": true
   }
  ]
 },
 {
  "id": "t8-28",
  "w": 8,
  "n": 28,
  "p": 120,
  "key": "C",
  "stem": "Which statement best describes long-job delay?",
  "ar": "أي عبارة تصف مصطلح ⁦long-job delay⁩ بصورة أدق؟",
  "ex": "long-job delay — risk that long processes wait excessively when shorter jobs keep arriving",
  "exar": "تأخر المهام الطويلة أمام القصيرة",
  "type": "Description",
  "options": [
   {
    "text": "SJF form in which the chosen process keeps the CPU for its current burst",
    "correct": false
   },
   {
    "text": "Prediction method combining recent measured burst behavior with a previous estimate",
    "correct": false
   },
   {
    "text": "risk that long processes wait excessively when shorter jobs keep arriving",
    "correct": true
   },
   {
    "text": "condition under which SJF achieves minimum average waiting time for a ready set",
    "correct": false
   }
  ]
 },
 {
  "id": "t8-29",
  "w": 8,
  "n": 29,
  "p": 120,
  "key": "B",
  "stem": "Which term best matches this description: extra overhead caused by preemptions in shortest-remaining-time-first scheduling?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ وقت تبديل السياق عند وصول عملية أقصر",
  "ex": "SRTF context-switch cost — extra overhead caused by preemptions in shortest-remaining-time-first scheduling",
  "exar": "وقت تبديل السياق عند وصول عملية أقصر",
  "type": "Term",
  "options": [
   {
    "text": "prediction error",
    "correct": false
   },
   {
    "text": "SRTF context-switch cost",
    "correct": true
   },
   {
    "text": "long process",
    "correct": false
   },
   {
    "text": "burst time",
    "correct": false
   }
  ]
 },
 {
  "id": "t8-30",
  "w": 8,
  "n": 30,
  "p": 120,
  "key": "A",
  "stem": "Which statement best describes SJF versus FCFS comparison?",
  "ar": "أي عبارة تصف مصطلح ⁦SJF versus FCFS comparison⁩ بصورة أدق؟",
  "ex": "SJF versus FCFS comparison — comparison in which SJF can reduce average waiting time when burst estimates are useful",
  "exar": "المقارنة بين الاختيار حسب الطول وحسب الوصول",
  "type": "Description",
  "options": [
   {
    "text": "comparison in which SJF can reduce average waiting time when burst estimates are useful",
    "correct": true
   },
   {
    "text": "Shortest-Job-First scheduling, which selects the process with the shortest next CPU burst",
    "correct": false
   },
   {
    "text": "CPU service time required by a process",
    "correct": false
   },
   {
    "text": "Completion time minus arrival time",
    "correct": false
   }
  ]
 },
 {
  "id": "t9-1",
  "w": 9,
  "n": 1,
  "p": 130,
  "key": "B",
  "stem": "Which term best matches this description: Hardware event used to preempt a process when its quantum expires?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ مقاطعة عند نهاية الشريحة",
  "ex": "timer interrupt — Hardware event used to preempt a process when its quantum expires",
  "exar": "مقاطعة عند نهاية الشريحة",
  "type": "Term",
  "options": [
   {
    "text": "context switch",
    "correct": false
   },
   {
    "text": "timer interrupt",
    "correct": true
   },
   {
    "text": "quantum selection",
    "correct": false
   },
   {
    "text": "time slice",
    "correct": false
   }
  ]
 },
 {
  "id": "t9-2",
  "w": 9,
  "n": 2,
  "p": 130,
  "key": "A",
  "stem": "Which statement best describes context switch?",
  "ar": "أي عبارة تصف مصطلح ⁦context switch⁩ بصورة أدق؟",
  "ex": "context switch — Saving one process state and restoring another when CPU ownership changes",
  "exar": "حفظ حالة عملية واسترجاع حالة أخرى",
  "type": "Description",
  "options": [
   {
    "text": "Saving one process state and restoring another when CPU ownership changes",
    "correct": true
   },
   {
    "text": "Interactive environment for which Round Robin is especially suitable",
    "correct": false
   },
   {
    "text": "Preemptive scheduling algorithm in which ready processes receive CPU time in cyclic order",
    "correct": false
   },
   {
    "text": "Forced removal of a running process from the CPU before its burst completes",
    "correct": false
   }
  ]
 },
 {
  "id": "t9-3",
  "w": 9,
  "n": 3,
  "p": 130,
  "key": "B",
  "stem": "Which term best matches this description: Forced removal of a running process from the CPU before its burst completes?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ إيقاف عملية جارية لإعطاء المعالج لأخرى",
  "ex": "preemption — Forced removal of a running process from the CPU before its burst completes",
  "exar": "إيقاف عملية جارية لإعطاء المعالج لأخرى",
  "type": "Term",
  "options": [
   {
    "text": "fairness",
    "correct": false
   },
   {
    "text": "preemption",
    "correct": true
   },
   {
    "text": "waiting time",
    "correct": false
   },
   {
    "text": "interactive response advantage",
    "correct": false
   }
  ]
 },
 {
  "id": "t9-4",
  "w": 9,
  "n": 4,
  "p": 130,
  "key": "A",
  "stem": "Which statement best describes Round Robin?",
  "ar": "أي عبارة تصف مصطلح ⁦Round Robin⁩ بصورة أدق؟",
  "ex": "Round Robin — Preemptive scheduling algorithm in which ready processes receive CPU time in cyclic order",
  "exar": "توزيع المعالج بأدوار زمنية دورية",
  "type": "Description",
  "options": [
   {
    "text": "Preemptive scheduling algorithm in which ready processes receive CPU time in cyclic order",
    "correct": true
   },
   {
    "text": "interruption of a process after it consumes its assigned time quantum",
    "correct": false
   },
   {
    "text": "Time until a process first receives CPU service or produces its first response",
    "correct": false
   },
   {
    "text": "behavior in which Round Robin approaches FCFS",
    "correct": false
   }
  ]
 },
 {
  "id": "t9-5",
  "w": 9,
  "n": 5,
  "p": 131,
  "key": "B",
  "stem": "Which term best matches this description: Position where an unfinished preempted process is normally reinserted?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ نهاية طابور الجاهزين",
  "ex": "ready-queue tail — Position where an unfinished preempted process is normally reinserted",
  "exar": "نهاية طابور الجاهزين",
  "type": "Term",
  "options": [
   {
    "text": "FCFS limit",
    "correct": false
   },
   {
    "text": "ready-queue tail",
    "correct": true
   },
   {
    "text": "time quantum",
    "correct": false
   },
   {
    "text": "repeated service opportunity",
    "correct": false
   }
  ]
 },
 {
  "id": "t9-6",
  "w": 9,
  "n": 6,
  "p": 131,
  "key": "D",
  "stem": "Which statement best describes response time?",
  "ar": "أي عبارة تصف مصطلح ⁦response time⁩ بصورة أدق؟",
  "ex": "response time — Time until a process first receives CPU service or produces its first response",
  "exar": "من تقديم الطلب حتى بدء الاستجابة الأولى",
  "type": "Description",
  "options": [
   {
    "text": "Round-Robin behavior of giving ready processes repeated turns in queue order",
    "correct": false
   },
   {
    "text": "Choice that balances responsiveness against context-switch cost",
    "correct": false
   },
   {
    "text": "Timeline showing successive Round-Robin quanta",
    "correct": false
   },
   {
    "text": "Time until a process first receives CPU service or produces its first response",
    "correct": true
   }
  ]
 },
 {
  "id": "t9-7",
  "w": 9,
  "n": 7,
  "p": 131,
  "key": "C",
  "stem": "Which term best matches this description: Behavior approached by Round Robin as the time quantum becomes very large?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ اقتراب الجدولة الدورية من ترتيب الوصول عند كبر الشريحة",
  "ex": "FCFS limit — Behavior approached by Round Robin as the time quantum becomes very large",
  "exar": "اقتراب الجدولة الدورية من ترتيب الوصول عند كبر الشريحة",
  "type": "Term",
  "options": [
   {
    "text": "circular ready queue",
    "correct": false
   },
   {
    "text": "large quantum",
    "correct": false
   },
   {
    "text": "FCFS limit",
    "correct": true
   },
   {
    "text": "very-small-quantum effect",
    "correct": false
   }
  ]
 },
 {
  "id": "t9-8",
  "w": 9,
  "n": 8,
  "p": 131,
  "key": "B",
  "stem": "Which statement best describes time slice?",
  "ar": "أي عبارة تصف مصطلح ⁦time slice⁩ بصورة أدق؟",
  "ex": "time slice — Another name for the Round-Robin time quantum",
  "exar": "المدة القصوى لدور واحد",
  "type": "Description",
  "options": [
   {
    "text": "case in which a process finishes before its quantum expires and leaves the CPU",
    "correct": false
   },
   {
    "text": "Another name for the Round-Robin time quantum",
    "correct": true
   },
   {
    "text": "Behavior approached by Round Robin as the time quantum becomes very large",
    "correct": false
   },
   {
    "text": "fact that Round Robin does not necessarily minimize average waiting or turnaround time",
    "correct": false
   }
  ]
 },
 {
  "id": "t9-9",
  "w": 9,
  "n": 9,
  "p": 132,
  "key": "B",
  "stem": "Which term best matches this description: Event occurring when a process uses its whole time quantum without finishing?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ انتهاء المدة المحددة للدور",
  "ex": "quantum expiration — Event occurring when a process uses its whole time quantum without finishing",
  "exar": "انتهاء المدة المحددة للدور",
  "type": "Term",
  "options": [
   {
    "text": "quantum selection",
    "correct": false
   },
   {
    "text": "quantum expiration",
    "correct": true
   },
   {
    "text": "waiting time",
    "correct": false
   },
   {
    "text": "time quantum",
    "correct": false
   }
  ]
 },
 {
  "id": "t9-10",
  "w": 9,
  "n": 10,
  "p": 132,
  "key": "C",
  "stem": "Which statement best describes time-sharing system?",
  "ar": "أي عبارة تصف مصطلح ⁦time-sharing system⁩ بصورة أدق؟",
  "ex": "time-sharing system — Interactive environment for which Round Robin is especially suitable",
  "exar": "نظام يمنح العمليات فرصاً متكررة للتنفيذ",
  "type": "Description",
  "options": [
   {
    "text": "Time until a process first receives CPU service or produces its first response",
    "correct": false
   },
   {
    "text": "frequent context switches that waste CPU time on overhead",
    "correct": false
   },
   {
    "text": "Interactive environment for which Round Robin is especially suitable",
    "correct": true
   },
   {
    "text": "Total ready-queue waiting accumulated across multiple turns",
    "correct": false
   }
  ]
 },
 {
  "id": "t9-11",
  "w": 9,
  "n": 11,
  "p": 132,
  "key": "A",
  "stem": "Which term best matches this description: Total ready-queue waiting accumulated across multiple turns?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ مجموع فترات الانتظار في طابور الجاهزين",
  "ex": "waiting time — Total ready-queue waiting accumulated across multiple turns",
  "exar": "مجموع فترات الانتظار في طابور الجاهزين",
  "type": "Term",
  "options": [
   {
    "text": "waiting time",
    "correct": true
   },
   {
    "text": "ready-queue tail",
    "correct": false
   },
   {
    "text": "circular ready queue",
    "correct": false
   },
   {
    "text": "small quantum",
    "correct": false
   }
  ]
 },
 {
  "id": "t9-12",
  "w": 9,
  "n": 12,
  "p": 132,
  "key": "B",
  "stem": "Which statement best describes small quantum?",
  "ar": "أي عبارة تصف مصطلح ⁦small quantum⁩ بصورة أدق؟",
  "ex": "small quantum — Quantum choice that improves sharing but can cause excessive context-switch overhead",
  "exar": "مدة قصيرة تزيد تكرار التبديل",
  "type": "Description",
  "options": [
   {
    "text": "Behavior approached by Round Robin as the time quantum becomes very large",
    "correct": false
   },
   {
    "text": "Quantum choice that improves sharing but can cause excessive context-switch overhead",
    "correct": true
   },
   {
    "text": "Quantum choice that makes Round Robin increasingly resemble FCFS",
    "correct": false
   },
   {
    "text": "Saving one process state and restoring another when CPU ownership changes",
    "correct": false
   }
  ]
 },
 {
  "id": "t9-13",
  "w": 9,
  "n": 13,
  "p": 132,
  "key": "C",
  "stem": "Which term best matches this description: Round-Robin property that gives ready processes repeated opportunities to execute?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ منح الجاهزين فرصاً منتظمة",
  "ex": "fairness — Round-Robin property that gives ready processes repeated opportunities to execute",
  "exar": "منح الجاهزين فرصاً منتظمة",
  "type": "Term",
  "options": [
   {
    "text": "turnaround time",
    "correct": false
   },
   {
    "text": "quantum selection",
    "correct": false
   },
   {
    "text": "fairness",
    "correct": true
   },
   {
    "text": "RR performance limitation",
    "correct": false
   }
  ]
 },
 {
  "id": "t9-14",
  "w": 9,
  "n": 14,
  "p": 133,
  "key": "D",
  "stem": "Which statement best describes Gantt chart?",
  "ar": "أي عبارة تصف مصطلح ⁦Gantt chart⁩ بصورة أدق؟",
  "ex": "Gantt chart — Timeline showing successive Round-Robin quanta",
  "exar": "مخطط يبين من يستعمل المعالج عبر الزمن",
  "type": "Description",
  "options": [
   {
    "text": "Quantum choice that improves sharing but can cause excessive context-switch overhead",
    "correct": false
   },
   {
    "text": "Event occurring when a process uses its whole time quantum without finishing",
    "correct": false
   },
   {
    "text": "Processor time spent changing processes rather than executing their useful work",
    "correct": false
   },
   {
    "text": "Timeline showing successive Round-Robin quanta",
    "correct": true
   }
  ]
 },
 {
  "id": "t9-15",
  "w": 9,
  "n": 15,
  "p": 133,
  "key": "A",
  "stem": "Which term best matches this description: Time from arrival to completion under the schedule?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ من الوصول حتى اكتمال العملية",
  "ex": "turnaround time — Time from arrival to completion under the schedule",
  "exar": "من الوصول حتى اكتمال العملية",
  "type": "Term",
  "options": [
   {
    "text": "turnaround time",
    "correct": true
   },
   {
    "text": "circular ready queue",
    "correct": false
   },
   {
    "text": "very-large-quantum effect",
    "correct": false
   },
   {
    "text": "context switch",
    "correct": false
   }
  ]
 },
 {
  "id": "t9-16",
  "w": 9,
  "n": 16,
  "p": 133,
  "key": "C",
  "stem": "Which statement best describes quantum selection?",
  "ar": "أي عبارة تصف مصطلح ⁦quantum selection⁩ بصورة أدق؟",
  "ex": "quantum selection — Choice that balances responsiveness against context-switch cost",
  "exar": "الموازنة بين الاستجابة وكلفة التبديل",
  "type": "Description",
  "options": [
   {
    "text": "Round-Robin property that gives ready processes repeated opportunities to execute",
    "correct": false
   },
   {
    "text": "Logical queue in which processes repeatedly return to the tail when their quantum expires",
    "correct": false
   },
   {
    "text": "Choice that balances responsiveness against context-switch cost",
    "correct": true
   },
   {
    "text": "Timeline showing successive Round-Robin quanta",
    "correct": false
   }
  ]
 },
 {
  "id": "t9-17",
  "w": 9,
  "n": 17,
  "p": 133,
  "key": "B",
  "stem": "Which term best matches this description: Quantum choice that makes Round Robin increasingly resemble FCFS?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ شريحة تسمح بإنهاء معظم الفترات دون مقاطعة",
  "ex": "large quantum — Quantum choice that makes Round Robin increasingly resemble FCFS",
  "exar": "شريحة تسمح بإنهاء معظم الفترات دون مقاطعة",
  "type": "Term",
  "options": [
   {
    "text": "unfinished-process requeue",
    "correct": false
   },
   {
    "text": "large quantum",
    "correct": true
   },
   {
    "text": "quantum expiration",
    "correct": false
   },
   {
    "text": "quantum-completion case",
    "correct": false
   }
  ]
 },
 {
  "id": "t9-18",
  "w": 9,
  "n": 18,
  "p": 134,
  "key": "C",
  "stem": "Which statement best describes context-switch overhead?",
  "ar": "أي عبارة تصف مصطلح ⁦context-switch overhead⁩ بصورة أدق؟",
  "ex": "context-switch overhead — Processor time spent changing processes rather than executing their useful work",
  "exar": "وقت إضافي لحفظ الحالات واسترجاعها",
  "type": "Description",
  "options": [
   {
    "text": "Quantum choice that makes Round Robin increasingly resemble FCFS",
    "correct": false
   },
   {
    "text": "Behavior approached by Round Robin as the time quantum becomes very large",
    "correct": false
   },
   {
    "text": "Processor time spent changing processes rather than executing their useful work",
    "correct": true
   },
   {
    "text": "Hardware event used to preempt a process when its quantum expires",
    "correct": false
   }
  ]
 },
 {
  "id": "t9-19",
  "w": 9,
  "n": 19,
  "p": 134,
  "key": "D",
  "stem": "Which term best matches this description: Logical queue in which processes repeatedly return to the tail when their quantum expires?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ طابور تعود العمليات غير المكتملة إلى ذيله",
  "ex": "circular ready queue — Logical queue in which processes repeatedly return to the tail when their quantum expires",
  "exar": "طابور تعود العمليات غير المكتملة إلى ذيله",
  "type": "Term",
  "options": [
   {
    "text": "very-small-quantum effect",
    "correct": false
   },
   {
    "text": "Gantt chart",
    "correct": false
   },
   {
    "text": "time-sharing system",
    "correct": false
   },
   {
    "text": "circular ready queue",
    "correct": true
   }
  ]
 },
 {
  "id": "t9-20",
  "w": 9,
  "n": 20,
  "p": 134,
  "key": "C",
  "stem": "Which statement best describes time quantum?",
  "ar": "أي عبارة تصف مصطلح ⁦time quantum⁩ بصورة أدق؟",
  "ex": "time quantum — Maximum CPU interval normally given to a process during one Round-Robin turn",
  "exar": "أقصى مدة تنفيذ في كل دور",
  "type": "Description",
  "options": [
   {
    "text": "Round-Robin property that gives ready processes repeated opportunities to execute",
    "correct": false
   },
   {
    "text": "Behavior approached by Round Robin as the time quantum becomes very large",
    "correct": false
   },
   {
    "text": "Maximum CPU interval normally given to a process during one Round-Robin turn",
    "correct": true
   },
   {
    "text": "return of a preempted process to the tail of the ready queue",
    "correct": false
   }
  ]
 },
 {
  "id": "t9-21",
  "w": 9,
  "n": 21,
  "p": 134,
  "key": "D",
  "stem": "Which term best matches this description: Round-Robin behavior of giving ready processes repeated turns in queue order?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ توزيع المعالج بالتناوب",
  "ex": "cyclic CPU allocation — Round-Robin behavior of giving ready processes repeated turns in queue order",
  "exar": "توزيع المعالج بالتناوب",
  "type": "Term",
  "options": [
   {
    "text": "context switch",
    "correct": false
   },
   {
    "text": "interactive response advantage",
    "correct": false
   },
   {
    "text": "quantum-overhead trade-off",
    "correct": false
   },
   {
    "text": "cyclic CPU allocation",
    "correct": true
   }
  ]
 },
 {
  "id": "t9-22",
  "w": 9,
  "n": 22,
  "p": 134,
  "key": "D",
  "stem": "Which statement best describes quantum-based preemption?",
  "ar": "أي عبارة تصف مصطلح ⁦quantum-based preemption⁩ بصورة أدق؟",
  "ex": "quantum-based preemption — interruption of a process after it consumes its assigned time quantum",
  "exar": "مقاطعة العملية عند نفاد شريحتها",
  "type": "Description",
  "options": [
   {
    "text": "balance between responsiveness and context-switch cost when choosing a time quantum",
    "correct": false
   },
   {
    "text": "Position where an unfinished preempted process is normally reinserted",
    "correct": false
   },
   {
    "text": "Round-Robin benefit of giving ready processes frequent opportunities to execute",
    "correct": false
   },
   {
    "text": "interruption of a process after it consumes its assigned time quantum",
    "correct": true
   }
  ]
 },
 {
  "id": "t9-23",
  "w": 9,
  "n": 23,
  "p": 135,
  "key": "C",
  "stem": "Which term best matches this description: return of a preempted process to the tail of the ready queue?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ إعادة المهمة غير المكتملة لذيل الطابور",
  "ex": "unfinished-process requeue — return of a preempted process to the tail of the ready queue",
  "exar": "إعادة المهمة غير المكتملة لذيل الطابور",
  "type": "Term",
  "options": [
   {
    "text": "very-large-quantum effect",
    "correct": false
   },
   {
    "text": "interactive response advantage",
    "correct": false
   },
   {
    "text": "unfinished-process requeue",
    "correct": true
   },
   {
    "text": "ready-queue tail",
    "correct": false
   }
  ]
 },
 {
  "id": "t9-24",
  "w": 9,
  "n": 24,
  "p": 135,
  "key": "A",
  "stem": "Which statement best describes quantum-completion case?",
  "ar": "أي عبارة تصف مصطلح ⁦quantum-completion case⁩ بصورة أدق؟",
  "ex": "quantum-completion case — case in which a process finishes before its quantum expires and leaves the CPU",
  "exar": "اختيار التالية فور انتهاء المهمة قبل نفاد شريحتها",
  "type": "Description",
  "options": [
   {
    "text": "case in which a process finishes before its quantum expires and leaves the CPU",
    "correct": true
   },
   {
    "text": "Saving one process state and restoring another when CPU ownership changes",
    "correct": false
   },
   {
    "text": "Quantum choice that improves sharing but can cause excessive context-switch overhead",
    "correct": false
   },
   {
    "text": "Another name for the Round-Robin time quantum",
    "correct": false
   }
  ]
 },
 {
  "id": "t9-25",
  "w": 9,
  "n": 25,
  "p": 135,
  "key": "D",
  "stem": "Which term best matches this description: Round-Robin benefit of giving ready processes frequent opportunities to execute?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ فرص متكررة تحسن الاستجابة",
  "ex": "interactive response advantage — Round-Robin benefit of giving ready processes frequent opportunities to execute",
  "exar": "فرص متكررة تحسن الاستجابة",
  "type": "Term",
  "options": [
   {
    "text": "small quantum",
    "correct": false
   },
   {
    "text": "quantum selection",
    "correct": false
   },
   {
    "text": "circular ready queue",
    "correct": false
   },
   {
    "text": "interactive response advantage",
    "correct": true
   }
  ]
 },
 {
  "id": "t9-26",
  "w": 9,
  "n": 26,
  "p": 135,
  "key": "A",
  "stem": "Which statement best describes quantum-overhead trade-off?",
  "ar": "أي عبارة تصف مصطلح ⁦quantum-overhead trade-off⁩ بصورة أدق؟",
  "ex": "quantum-overhead trade-off — balance between responsiveness and context-switch cost when choosing a time quantum",
  "exar": "تأثير حجم الشريحة على كلفة التبديل",
  "type": "Description",
  "options": [
   {
    "text": "balance between responsiveness and context-switch cost when choosing a time quantum",
    "correct": true
   },
   {
    "text": "fairness property that ready processes receive CPU turns over successive cycles",
    "correct": false
   },
   {
    "text": "Total ready-queue waiting accumulated across multiple turns",
    "correct": false
   },
   {
    "text": "Logical queue in which processes repeatedly return to the tail when their quantum expires",
    "correct": false
   }
  ]
 },
 {
  "id": "t9-27",
  "w": 9,
  "n": 27,
  "p": 136,
  "key": "A",
  "stem": "Which term best matches this description: frequent context switches that waste CPU time on overhead?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ زيادة الكلفة عند تقصير الشريحة كثيراً",
  "ex": "very-small-quantum effect — frequent context switches that waste CPU time on overhead",
  "exar": "زيادة الكلفة عند تقصير الشريحة كثيراً",
  "type": "Term",
  "options": [
   {
    "text": "very-small-quantum effect",
    "correct": true
   },
   {
    "text": "timer interrupt",
    "correct": false
   },
   {
    "text": "fairness",
    "correct": false
   },
   {
    "text": "quantum-based preemption",
    "correct": false
   }
  ]
 },
 {
  "id": "t9-28",
  "w": 9,
  "n": 28,
  "p": 136,
  "key": "D",
  "stem": "Which statement best describes very-large-quantum effect?",
  "ar": "أي عبارة تصف مصطلح ⁦very-large-quantum effect⁩ بصورة أدق؟",
  "ex": "very-large-quantum effect — behavior in which Round Robin approaches FCFS",
  "exar": "تقارب الأداء مع خدمة الأسبق وصولاً",
  "type": "Description",
  "options": [
   {
    "text": "Quantum choice that makes Round Robin increasingly resemble FCFS",
    "correct": false
   },
   {
    "text": "Processor time spent changing processes rather than executing their useful work",
    "correct": false
   },
   {
    "text": "Round-Robin property that gives ready processes repeated opportunities to execute",
    "correct": false
   },
   {
    "text": "behavior in which Round Robin approaches FCFS",
    "correct": true
   }
  ]
 },
 {
  "id": "t9-29",
  "w": 9,
  "n": 29,
  "p": 136,
  "key": "B",
  "stem": "Which term best matches this description: fairness property that ready processes receive CPU turns over successive cycles?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ تكرر دور كل عملية جاهزة",
  "ex": "repeated service opportunity — fairness property that ready processes receive CPU turns over successive cycles",
  "exar": "تكرر دور كل عملية جاهزة",
  "type": "Term",
  "options": [
   {
    "text": "circular ready queue",
    "correct": false
   },
   {
    "text": "repeated service opportunity",
    "correct": true
   },
   {
    "text": "waiting time",
    "correct": false
   },
   {
    "text": "time slice",
    "correct": false
   }
  ]
 },
 {
  "id": "t9-30",
  "w": 9,
  "n": 30,
  "p": 136,
  "key": "A",
  "stem": "Which statement best describes RR performance limitation?",
  "ar": "أي عبارة تصف مصطلح ⁦RR performance limitation⁩ بصورة أدق؟",
  "ex": "RR performance limitation — fact that Round Robin does not necessarily minimize average waiting or turnaround time",
  "exar": "تراجع الأداء بسبب كثرة تبديل السياق",
  "type": "Description",
  "options": [
   {
    "text": "fact that Round Robin does not necessarily minimize average waiting or turnaround time",
    "correct": true
   },
   {
    "text": "frequent context switches that waste CPU time on overhead",
    "correct": false
   },
   {
    "text": "Quantum choice that makes Round Robin increasingly resemble FCFS",
    "correct": false
   },
   {
    "text": "Maximum CPU interval normally given to a process during one Round-Robin turn",
    "correct": false
   }
  ]
 },
 {
  "id": "t10-1",
  "w": 10,
  "n": 1,
  "p": 146,
  "key": "C",
  "stem": "For review, which term best matches this description: Keeping several processes available so the CPU can run another when one waits for I/O?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ إبقاء عدة عمليات متاحة لتعمل إحداها عند انتظار الأخرى للإدخال والإخراج",
  "ex": "multiprogramming — Keeping several processes available so the CPU can run another when one waits for I/O",
  "exar": "إبقاء عدة عمليات متاحة لتعمل إحداها عند انتظار الأخرى للإدخال والإخراج",
  "type": "Term",
  "options": [
   {
    "text": "environment-dependent scheduling",
    "correct": false
   },
   {
    "text": "resume location",
    "correct": false
   },
   {
    "text": "multiprogramming",
    "correct": true
   },
   {
    "text": "SRTF",
    "correct": false
   }
  ]
 },
 {
  "id": "t10-2",
  "w": 10,
  "n": 2,
  "p": 146,
  "key": "D",
  "stem": "For review, which statement best describes user mode?",
  "ar": "أي عبارة تصف مصطلح ⁦user mode⁩ بصورة أدق؟",
  "ex": "user mode — A restricted execution mode in which privileged instructions are not allowed",
  "exar": "وضع مقيّد يمنع تنفيذ التعليمات ذات الامتياز",
  "type": "Description",
  "options": [
   {
    "text": "goal of completing many processes per unit time",
    "correct": false
   },
   {
    "text": "principle that no single scheduling rule is best for every workload",
    "correct": false
   },
   {
    "text": "OS support for processes to exchange information",
    "correct": false
   },
   {
    "text": "A restricted execution mode in which privileged instructions are not allowed",
    "correct": true
   }
  ]
 },
 {
  "id": "t10-3",
  "w": 10,
  "n": 3,
  "p": 146,
  "key": "D",
  "stem": "For review, which term best matches this description: Software that uses computer resources to solve user problems?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ برنامج يستخدم موارد الحاسوب لحل مشكلات المستخدم",
  "ex": "application program — Software that uses computer resources to solve user problems",
  "exar": "برنامج يستخدم موارد الحاسوب لحل مشكلات المستخدم",
  "type": "Term",
  "options": [
   {
    "text": "user-mode transfer",
    "correct": false
   },
   {
    "text": "dynamic linking",
    "correct": false
   },
   {
    "text": "file status query",
    "correct": false
   },
   {
    "text": "application program",
    "correct": true
   }
  ]
 },
 {
  "id": "t10-4",
  "w": 10,
  "n": 4,
  "p": 146,
  "key": "A",
  "stem": "For review, which statement best describes process creation and deletion?",
  "ar": "أي عبارة تصف مصطلح ⁦process creation and deletion⁩ بصورة أدق؟",
  "ex": "process creation and deletion — process-management functions for starting and removing processes",
  "exar": "بدء العمليات وإزالتها",
  "type": "Description",
  "options": [
   {
    "text": "process-management functions for starting and removing processes",
    "correct": true
   },
   {
    "text": "OS activity that detects and responds to hardware or software errors",
    "correct": false
   },
   {
    "text": "Shortest-Remaining-Time-First, the preemptive form of SJF",
    "correct": false
   },
   {
    "text": "OS structure that keeps a minimal set of mechanisms in the kernel and moves other services to user space",
    "correct": false
   }
  ]
 },
 {
  "id": "t10-5",
  "w": 10,
  "n": 5,
  "p": 147,
  "key": "B",
  "stem": "For review, which term best matches this description: OS structure that keeps a minimal set of mechanisms in the kernel and moves other services to user space?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ إبقاء الآليات الأساسية بالنواة ونقل خدمات لفضاء المستخدم",
  "ex": "microkernel — OS structure that keeps a minimal set of mechanisms in the kernel and moves other services to user space",
  "exar": "إبقاء الآليات الأساسية بالنواة ونقل خدمات لفضاء المستخدم",
  "type": "Term",
  "options": [
   {
    "text": "short-job responsiveness",
    "correct": false
   },
   {
    "text": "microkernel",
    "correct": true
   },
   {
    "text": "file status query",
    "correct": false
   },
   {
    "text": "user-mode transfer",
    "correct": false
   }
  ]
 },
 {
  "id": "t10-6",
  "w": 10,
  "n": 6,
  "p": 147,
  "key": "C",
  "stem": "For review, which statement best describes maintainability?",
  "ar": "أي عبارة تصف مصطلح ⁦maintainability⁩ بصورة أدق؟",
  "ex": "maintainability — Ease with which software can be corrected, updated, and extended",
  "exar": "سهولة تصحيح البرامج وتحديثها وتوسيعها",
  "type": "Description",
  "options": [
   {
    "text": "system-call operation that obtains information about a file or system object",
    "correct": false
   },
   {
    "text": "alternation of CPU execution bursts and I/O waiting or activity",
    "correct": false
   },
   {
    "text": "Ease with which software can be corrected, updated, and extended",
    "correct": true
   },
   {
    "text": "Scheduling algorithm that serves processes in arrival order",
    "correct": false
   }
  ]
 },
 {
  "id": "t10-7",
  "w": 10,
  "n": 7,
  "p": 147,
  "key": "A",
  "stem": "For review, which term best matches this description: design goal concerned with dependable system operation?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ العمل بصورة مستقرة يمكن الاعتماد عليها",
  "ex": "reliability — design goal concerned with dependable system operation",
  "exar": "العمل بصورة مستقرة يمكن الاعتماد عليها",
  "type": "Term",
  "options": [
   {
    "text": "reliability",
    "correct": true
   },
   {
    "text": "short-job responsiveness",
    "correct": false
   },
   {
    "text": "resume location",
    "correct": false
   },
   {
    "text": "SJF",
    "correct": false
   }
  ]
 },
 {
  "id": "t10-8",
  "w": 10,
  "n": 8,
  "p": 147,
  "key": "A",
  "stem": "For review, which statement best describes communications?",
  "ar": "أي عبارة تصف مصطلح ⁦communications⁩ بصورة أدق؟",
  "ex": "communications — OS support for processes to exchange information",
  "exar": "تبادل المعلومات بين العمليات",
  "type": "Description",
  "options": [
   {
    "text": "OS support for processes to exchange information",
    "correct": true
   },
   {
    "text": "process-management functions for starting and removing processes",
    "correct": false
   },
   {
    "text": "Recording and tracking resource usage",
    "correct": false
   },
   {
    "text": "Keeping several processes available so the CPU can run another when one waits for I/O",
    "correct": false
   }
  ]
 },
 {
  "id": "t10-9",
  "w": 10,
  "n": 9,
  "p": 148,
  "key": "B",
  "stem": "For review, which term best matches this description: Recording and tracking resource usage?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ تسجيل استهلاك الموارد للإحصاء والفوترة",
  "ex": "accounting — Recording and tracking resource usage",
  "exar": "تسجيل استهلاك الموارد للإحصاء والفوترة",
  "type": "Term",
  "options": [
   {
    "text": "SJF",
    "correct": false
   },
   {
    "text": "accounting",
    "correct": true
   },
   {
    "text": "CPU-I/O burst cycle",
    "correct": false
   },
   {
    "text": "protection system call",
    "correct": false
   }
  ]
 },
 {
  "id": "t10-10",
  "w": 10,
  "n": 10,
  "p": 148,
  "key": "D",
  "stem": "For review, which statement best describes error detection?",
  "ar": "أي عبارة تصف مصطلح ⁦error detection⁩ بصورة أدق؟",
  "ex": "error detection — OS activity that detects and responds to hardware or software errors",
  "exar": "اكتشاف أخطاء العتاد والبرامج والاستجابة لها",
  "type": "Description",
  "options": [
   {
    "text": "Scheduling algorithm that serves processes in arrival order",
    "correct": false
   },
   {
    "text": "OS structure that keeps a minimal set of mechanisms in the kernel and moves other services to user space",
    "correct": false
   },
   {
    "text": "accounting information that tracks how system resources are consumed",
    "correct": false
   },
   {
    "text": "OS activity that detects and responds to hardware or software errors",
    "correct": true
   }
  ]
 },
 {
  "id": "t10-11",
  "w": 10,
  "n": 11,
  "p": 148,
  "key": "C",
  "stem": "For review, which term best matches this description: accounting information that tracks how system resources are consumed?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ بيانات توضح من استهلك الموارد ومقدارها",
  "ex": "resource-use record — accounting information that tracks how system resources are consumed",
  "exar": "بيانات توضح من استهلك الموارد ومقدارها",
  "type": "Term",
  "options": [
   {
    "text": "FCFS",
    "correct": false
   },
   {
    "text": "SRTF",
    "correct": false
   },
   {
    "text": "resource-use record",
    "correct": true
   },
   {
    "text": "same-arrival tie",
    "correct": false
   }
  ]
 },
 {
  "id": "t10-12",
  "w": 10,
  "n": 12,
  "p": 148,
  "key": "B",
  "stem": "For review, which statement best describes protection system call?",
  "ar": "أي عبارة تصف مصطلح ⁦protection system call⁩ بصورة أدق؟",
  "ex": "protection system call — System call related to permissions and controlled resource access",
  "exar": "نداء للتحكم بالأذونات والوصول",
  "type": "Description",
  "options": [
   {
    "text": "principle that no single scheduling rule is best for every workload",
    "correct": false
   },
   {
    "text": "System call related to permissions and controlled resource access",
    "correct": true
   },
   {
    "text": "goal of completing many processes per unit time",
    "correct": false
   },
   {
    "text": "OS structure that keeps a minimal set of mechanisms in the kernel and moves other services to user space",
    "correct": false
   }
  ]
 },
 {
  "id": "t10-13",
  "w": 10,
  "n": 13,
  "p": 148,
  "key": "A",
  "stem": "For review, which term best matches this description: Linking approach in which some library resolution is postponed until load time or run time?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ تأجيل حل مراجع المكتبات للتحميل أو التنفيذ",
  "ex": "dynamic linking — Linking approach in which some library resolution is postponed until load time or run time",
  "exar": "تأجيل حل مراجع المكتبات للتحميل أو التنفيذ",
  "type": "Term",
  "options": [
   {
    "text": "dynamic linking",
    "correct": true
   },
   {
    "text": "communications",
    "correct": false
   },
   {
    "text": "microkernel",
    "correct": false
   },
   {
    "text": "time-sharing system",
    "correct": false
   }
  ]
 },
 {
  "id": "t10-14",
  "w": 10,
  "n": 14,
  "p": 149,
  "key": "B",
  "stem": "For review, which statement best describes file status query?",
  "ar": "أي عبارة تصف مصطلح ⁦file status query⁩ بصورة أدق؟",
  "ex": "file status query — system-call operation that obtains information about a file or system object",
  "exar": "الحصول على معلومات عن ملف أو كائن",
  "type": "Description",
  "options": [
   {
    "text": "System call related to permissions and controlled resource access",
    "correct": false
   },
   {
    "text": "system-call operation that obtains information about a file or system object",
    "correct": true
   },
   {
    "text": "fact that Round Robin does not necessarily minimize average waiting or turnaround time",
    "correct": false
   },
   {
    "text": "Recording and tracking resource usage",
    "correct": false
   }
  ]
 },
 {
  "id": "t10-15",
  "w": 10,
  "n": 15,
  "p": 149,
  "key": "C",
  "stem": "For review, which term best matches this description: Scheduling algorithm that serves processes in arrival order?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ خدمة العمليات بترتيب الوصول",
  "ex": "FCFS — Scheduling algorithm that serves processes in arrival order",
  "exar": "خدمة العمليات بترتيب الوصول",
  "type": "Term",
  "options": [
   {
    "text": "CPU-I/O burst cycle",
    "correct": false
   },
   {
    "text": "resume location",
    "correct": false
   },
   {
    "text": "FCFS",
    "correct": true
   },
   {
    "text": "process creation and deletion",
    "correct": false
   }
  ]
 },
 {
  "id": "t10-16",
  "w": 10,
  "n": 16,
  "p": 149,
  "key": "A",
  "stem": "For review, which statement best describes SJF?",
  "ar": "أي عبارة تصف مصطلح ⁦SJF⁩ بصورة أدق؟",
  "ex": "SJF — Scheduling algorithm that selects the process with the shortest next CPU burst",
  "exar": "اختيار أقصر فترة تنفيذ تالية",
  "type": "Description",
  "options": [
   {
    "text": "Scheduling algorithm that selects the process with the shortest next CPU burst",
    "correct": true
   },
   {
    "text": "process-management functions for starting and removing processes",
    "correct": false
   },
   {
    "text": "OS activity that detects and responds to hardware or software errors",
    "correct": false
   },
   {
    "text": "Interactive environment for which Round Robin is especially suitable",
    "correct": false
   }
  ]
 },
 {
  "id": "t10-17",
  "w": 10,
  "n": 17,
  "p": 149,
  "key": "C",
  "stem": "For review, which term best matches this description: alternation of CPU execution bursts and I/O waiting or activity?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ تناوب التنفيذ وانتظار الإدخال والإخراج",
  "ex": "CPU-I/O burst cycle — alternation of CPU execution bursts and I/O waiting or activity",
  "exar": "تناوب التنفيذ وانتظار الإدخال والإخراج",
  "type": "Term",
  "options": [
   {
    "text": "user mode",
    "correct": false
   },
   {
    "text": "dynamic linking",
    "correct": false
   },
   {
    "text": "CPU-I/O burst cycle",
    "correct": true
   },
   {
    "text": "user-mode transfer",
    "correct": false
   }
  ]
 },
 {
  "id": "t10-18",
  "w": 10,
  "n": 18,
  "p": 150,
  "key": "A",
  "stem": "For review, which statement best describes environment-dependent scheduling?",
  "ar": "أي عبارة تصف مصطلح ⁦environment-dependent scheduling⁩ بصورة أدق؟",
  "ex": "environment-dependent scheduling — principle that no single scheduling rule is best for every workload",
  "exar": "اختيار الجدولة وفق طبيعة النظام",
  "type": "Description",
  "options": [
   {
    "text": "principle that no single scheduling rule is best for every workload",
    "correct": true
   },
   {
    "text": "A restricted execution mode in which privileged instructions are not allowed",
    "correct": false
   },
   {
    "text": "goal of completing many processes per unit time",
    "correct": false
   },
   {
    "text": "accounting information that tracks how system resources are consumed",
    "correct": false
   }
  ]
 },
 {
  "id": "t10-19",
  "w": 10,
  "n": 19,
  "p": 150,
  "key": "B",
  "stem": "For review, which term best matches this description: Dispatcher action that returns execution to the selected process in user mode?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ الانتقال لوضع المستخدم لاستئناف التطبيق",
  "ex": "user-mode transfer — Dispatcher action that returns execution to the selected process in user mode",
  "exar": "الانتقال لوضع المستخدم لاستئناف التطبيق",
  "type": "Term",
  "options": [
   {
    "text": "RR performance limitation",
    "correct": false
   },
   {
    "text": "user-mode transfer",
    "correct": true
   },
   {
    "text": "microkernel",
    "correct": false
   },
   {
    "text": "short-job responsiveness",
    "correct": false
   }
  ]
 },
 {
  "id": "t10-20",
  "w": 10,
  "n": 20,
  "p": 150,
  "key": "C",
  "stem": "For review, which statement best describes resume location?",
  "ar": "أي عبارة تصف مصطلح ⁦resume location⁩ بصورة أدق؟",
  "ex": "resume location — The correct instruction address at which a selected process continues execution",
  "exar": "موضع التعليمة التي يستأنف منها البرنامج",
  "type": "Description",
  "options": [
   {
    "text": "System call related to permissions and controlled resource access",
    "correct": false
   },
   {
    "text": "design goal concerned with dependable system operation",
    "correct": false
   },
   {
    "text": "The correct instruction address at which a selected process continues execution",
    "correct": true
   },
   {
    "text": "benefit in which processes with short bursts receive service quickly",
    "correct": false
   }
  ]
 },
 {
  "id": "t10-21",
  "w": 10,
  "n": 21,
  "p": 150,
  "key": "D",
  "stem": "For review, which term best matches this description: goal of completing many processes per unit time?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ إنهاء أكبر عدد من العمليات في وحدة الزمن",
  "ex": "high throughput — goal of completing many processes per unit time",
  "exar": "إنهاء أكبر عدد من العمليات في وحدة الزمن",
  "type": "Term",
  "options": [
   {
    "text": "multiprogramming",
    "correct": false
   },
   {
    "text": "FCFS",
    "correct": false
   },
   {
    "text": "time-sharing system",
    "correct": false
   },
   {
    "text": "high throughput",
    "correct": true
   }
  ]
 },
 {
  "id": "t10-22",
  "w": 10,
  "n": 22,
  "p": 150,
  "key": "D",
  "stem": "For review, which statement best describes same-arrival tie?",
  "ar": "أي عبارة تصف مصطلح ⁦same-arrival tie⁩ بصورة أدق؟",
  "ex": "same-arrival tie — Case in which a stated queue order or tie-breaking rule determines FCFS order",
  "exar": "وصول عدة عمليات بالوقت نفسه والحاجة لكسر التعادل",
  "type": "Description",
  "options": [
   {
    "text": "Ease with which software can be corrected, updated, and extended",
    "correct": false
   },
   {
    "text": "fact that Round Robin does not necessarily minimize average waiting or turnaround time",
    "correct": false
   },
   {
    "text": "Interactive environment for which Round Robin is especially suitable",
    "correct": false
   },
   {
    "text": "Case in which a stated queue order or tie-breaking rule determines FCFS order",
    "correct": true
   }
  ]
 },
 {
  "id": "t10-23",
  "w": 10,
  "n": 23,
  "p": 151,
  "key": "B",
  "stem": "For review, which term best matches this description: Sum of turnaround times divided by the number of processes?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ مجموع أزمنة الدوران مقسوماً على عدد العمليات",
  "ex": "average turnaround time — Sum of turnaround times divided by the number of processes",
  "exar": "مجموع أزمنة الدوران مقسوماً على عدد العمليات",
  "type": "Term",
  "options": [
   {
    "text": "dynamic linking",
    "correct": false
   },
   {
    "text": "average turnaround time",
    "correct": true
   },
   {
    "text": "reliability",
    "correct": false
   },
   {
    "text": "same-arrival tie",
    "correct": false
   }
  ]
 },
 {
  "id": "t10-24",
  "w": 10,
  "n": 24,
  "p": 151,
  "key": "D",
  "stem": "For review, which statement best describes average-wait calculation?",
  "ar": "أي عبارة تصف مصطلح ⁦average-wait calculation⁩ بصورة أدق؟",
  "ex": "average-wait calculation — sum of individual waiting times divided by the number of processes",
  "exar": "جمع فترات الانتظار وقسمتها على عدد المهام",
  "type": "Description",
  "options": [
   {
    "text": "system-call operation that obtains information about a file or system object",
    "correct": false
   },
   {
    "text": "Interactive environment for which Round Robin is especially suitable",
    "correct": false
   },
   {
    "text": "Case in which a stated queue order or tie-breaking rule determines FCFS order",
    "correct": false
   },
   {
    "text": "sum of individual waiting times divided by the number of processes",
    "correct": true
   }
  ]
 },
 {
  "id": "t10-25",
  "w": 10,
  "n": 25,
  "p": 151,
  "key": "B",
  "stem": "For review, which term best matches this description: Difference between predicted and actual next CPU-burst length?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ الفرق بين الفترة المتوقعة والفعلية",
  "ex": "prediction error — Difference between predicted and actual next CPU-burst length",
  "exar": "الفرق بين الفترة المتوقعة والفعلية",
  "type": "Term",
  "options": [
   {
    "text": "user mode",
    "correct": false
   },
   {
    "text": "prediction error",
    "correct": true
   },
   {
    "text": "same-arrival tie",
    "correct": false
   },
   {
    "text": "error detection",
    "correct": false
   }
  ]
 },
 {
  "id": "t10-26",
  "w": 10,
  "n": 26,
  "p": 151,
  "key": "A",
  "stem": "For review, which statement best describes SRTF?",
  "ar": "أي عبارة تصف مصطلح ⁦SRTF⁩ بصورة أدق؟",
  "ex": "SRTF — Shortest-Remaining-Time-First, the preemptive form of SJF",
  "exar": "اختيار أقل زمن متبق بصورة استباقية",
  "type": "Description",
  "options": [
   {
    "text": "Shortest-Remaining-Time-First, the preemptive form of SJF",
    "correct": true
   },
   {
    "text": "process-management functions for starting and removing processes",
    "correct": false
   },
   {
    "text": "Dispatcher action that returns execution to the selected process in user mode",
    "correct": false
   },
   {
    "text": "Scheduling algorithm that selects the process with the shortest next CPU burst",
    "correct": false
   }
  ]
 },
 {
  "id": "t10-27",
  "w": 10,
  "n": 27,
  "p": 152,
  "key": "A",
  "stem": "For review, which term best matches this description: benefit in which processes with short bursts receive service quickly?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ بدء المهام القصيرة بسرعة",
  "ex": "short-job responsiveness — benefit in which processes with short bursts receive service quickly",
  "exar": "بدء المهام القصيرة بسرعة",
  "type": "Term",
  "options": [
   {
    "text": "short-job responsiveness",
    "correct": true
   },
   {
    "text": "multiprogramming",
    "correct": false
   },
   {
    "text": "SRTF",
    "correct": false
   },
   {
    "text": "dynamic linking",
    "correct": false
   }
  ]
 },
 {
  "id": "t10-28",
  "w": 10,
  "n": 28,
  "p": 152,
  "key": "C",
  "stem": "For review, which statement best describes time-sharing system?",
  "ar": "أي عبارة تصف مصطلح ⁦time-sharing system⁩ بصورة أدق؟",
  "ex": "time-sharing system — Interactive environment for which Round Robin is especially suitable",
  "exar": "نظام يمنح العمليات فرصاً متكررة للتنفيذ",
  "type": "Description",
  "options": [
   {
    "text": "fact that Round Robin does not necessarily minimize average waiting or turnaround time",
    "correct": false
   },
   {
    "text": "Keeping several processes available so the CPU can run another when one waits for I/O",
    "correct": false
   },
   {
    "text": "Interactive environment for which Round Robin is especially suitable",
    "correct": true
   },
   {
    "text": "design goal concerned with dependable system operation",
    "correct": false
   }
  ]
 },
 {
  "id": "t10-29",
  "w": 10,
  "n": 29,
  "p": 152,
  "key": "D",
  "stem": "For review, which term best matches this description: Round-Robin behavior of giving ready processes repeated turns in queue order?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ توزيع المعالج بالتناوب",
  "ex": "cyclic CPU allocation — Round-Robin behavior of giving ready processes repeated turns in queue order",
  "exar": "توزيع المعالج بالتناوب",
  "type": "Term",
  "options": [
   {
    "text": "multiprogramming",
    "correct": false
   },
   {
    "text": "accounting",
    "correct": false
   },
   {
    "text": "time-sharing system",
    "correct": false
   },
   {
    "text": "cyclic CPU allocation",
    "correct": true
   }
  ]
 },
 {
  "id": "t10-30",
  "w": 10,
  "n": 30,
  "p": 152,
  "key": "B",
  "stem": "For review, which statement best describes RR performance limitation?",
  "ar": "أي عبارة تصف مصطلح ⁦RR performance limitation⁩ بصورة أدق؟",
  "ex": "RR performance limitation — fact that Round Robin does not necessarily minimize average waiting or turnaround time",
  "exar": "تراجع الأداء بسبب كثرة تبديل السياق",
  "type": "Description",
  "options": [
   {
    "text": "Interactive environment for which Round Robin is especially suitable",
    "correct": false
   },
   {
    "text": "fact that Round Robin does not necessarily minimize average waiting or turnaround time",
    "correct": true
   },
   {
    "text": "Sum of turnaround times divided by the number of processes",
    "correct": false
   },
   {
    "text": "system-call operation that obtains information about a file or system object",
    "correct": false
   }
  ]
 },
 {
  "id": "t11-1",
  "w": 11,
  "n": 1,
  "p": 162,
  "key": "A",
  "stem": "Which term best matches this description: Event that can trigger preemption under preemptive priority scheduling?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ وصول عملية تتقدم على الحالية بالأولوية",
  "ex": "higher-priority arrival — Event that can trigger preemption under preemptive priority scheduling",
  "exar": "وصول عملية تتقدم على الحالية بالأولوية",
  "type": "Term",
  "options": [
   {
    "text": "higher-priority arrival",
    "correct": true
   },
   {
    "text": "static priority",
    "correct": false
   },
   {
    "text": "priority assignment",
    "correct": false
   },
   {
    "text": "highest-priority selection",
    "correct": false
   }
  ]
 },
 {
  "id": "t11-2",
  "w": 11,
  "n": 2,
  "p": 162,
  "key": "B",
  "stem": "Which statement best describes tie breaking?",
  "ar": "أي عبارة تصف مصطلح ⁦tie breaking⁩ بصورة أدق؟",
  "ex": "tie breaking — Secondary scheduling rule used when processes have equal priority",
  "exar": "قاعدة تفصل بين فترات متساوية",
  "type": "Description",
  "options": [
   {
    "text": "Time accumulated by a process in the ready queue",
    "correct": false
   },
   {
    "text": "Secondary scheduling rule used when processes have equal priority",
    "correct": true
   },
   {
    "text": "Time from process arrival to completion",
    "correct": false
   },
   {
    "text": "setting of a process priority according to system or application policy",
    "correct": false
   }
  ]
 },
 {
  "id": "t11-3",
  "w": 11,
  "n": 3,
  "p": 162,
  "key": "A",
  "stem": "Which term best matches this description: Indefinite blocking of a low-priority process because higher-priority work keeps being selected?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ تأجيل طويل أو غير محدود لمهمة طويلة",
  "ex": "starvation — Indefinite blocking of a low-priority process because higher-priority work keeps being selected",
  "exar": "تأجيل طويل أو غير محدود لمهمة طويلة",
  "type": "Term",
  "options": [
   {
    "text": "starvation",
    "correct": true
   },
   {
    "text": "waiting time",
    "correct": false
   },
   {
    "text": "indefinite blocking",
    "correct": false
   },
   {
    "text": "fairness mechanism",
    "correct": false
   }
  ]
 },
 {
  "id": "t11-4",
  "w": 11,
  "n": 4,
  "p": 162,
  "key": "D",
  "stem": "Which statement best describes waiting time?",
  "ar": "أي عبارة تصف مصطلح ⁦waiting time⁩ بصورة أدق؟",
  "ex": "waiting time — Time accumulated by a process in the ready queue",
  "exar": "مجموع فترات الانتظار في طابور الجاهزين",
  "type": "Description",
  "options": [
   {
    "text": "Time from arrival until the process first obtains service",
    "correct": false
   },
   {
    "text": "Priority that does not change automatically with waiting or execution",
    "correct": false
   },
   {
    "text": "use of Round Robin to share CPU time among processes having equal priority",
    "correct": false
   },
   {
    "text": "Time accumulated by a process in the ready queue",
    "correct": true
   }
  ]
 },
 {
  "id": "t11-5",
  "w": 11,
  "n": 5,
  "p": 163,
  "key": "D",
  "stem": "Which term best matches this description: Set of processes eligible for CPU scheduling?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ مجموعة عمليات جاهزة تنتظر المعالج",
  "ex": "ready queue — Set of processes eligible for CPU scheduling",
  "exar": "مجموعة عمليات جاهزة تنتظر المعالج",
  "type": "Term",
  "options": [
   {
    "text": "indefinite blocking",
    "correct": false
   },
   {
    "text": "static priority",
    "correct": false
   },
   {
    "text": "higher-priority arrival",
    "correct": false
   },
   {
    "text": "ready queue",
    "correct": true
   }
  ]
 },
 {
  "id": "t11-6",
  "w": 11,
  "n": 6,
  "p": 163,
  "key": "C",
  "stem": "Which statement best describes response time?",
  "ar": "أي عبارة تصف مصطلح ⁦response time⁩ بصورة أدق؟",
  "ex": "response time — Time from arrival until the process first obtains service",
  "exar": "من تقديم الطلب حتى بدء الاستجابة الأولى",
  "type": "Description",
  "options": [
   {
    "text": "Set of processes eligible for CPU scheduling",
    "correct": false
   },
   {
    "text": "Priority policy in which arrival of a higher-priority process may interrupt the running process",
    "correct": false
   },
   {
    "text": "Time from arrival until the process first obtains service",
    "correct": true
   },
   {
    "text": "CPU scheduling in which the highest-priority ready process is selected",
    "correct": false
   }
  ]
 },
 {
  "id": "t11-7",
  "w": 11,
  "n": 7,
  "p": 163,
  "key": "B",
  "stem": "Which term best matches this description: Combined policy that can use RR among processes at the same priority level?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ اختيار أعلى فئة ثم التناوب بين المتساوين",
  "ex": "priority plus Round Robin — Combined policy that can use RR among processes at the same priority level",
  "exar": "اختيار أعلى فئة ثم التناوب بين المتساوين",
  "type": "Term",
  "options": [
   {
    "text": "Gantt chart",
    "correct": false
   },
   {
    "text": "priority plus Round Robin",
    "correct": true
   },
   {
    "text": "dynamic priority",
    "correct": false
   },
   {
    "text": "starvation prevention",
    "correct": false
   }
  ]
 },
 {
  "id": "t11-8",
  "w": 11,
  "n": 8,
  "p": 163,
  "key": "A",
  "stem": "Which statement best describes aging?",
  "ar": "أي عبارة تصف مصطلح ⁦aging⁩ بصورة أدق؟",
  "ex": "aging — Gradual improvement of a waiting process's priority to reduce starvation",
  "exar": "تحسين أولوية العملية مع طول انتظارها",
  "type": "Description",
  "options": [
   {
    "text": "Gradual improvement of a waiting process's priority to reduce starvation",
    "correct": true
   },
   {
    "text": "system-specific rule determining whether smaller or larger numbers represent higher priority",
    "correct": false
   },
   {
    "text": "Timeline used to represent priority-scheduling execution",
    "correct": false
   },
   {
    "text": "another description of starvation of a process that is continually bypassed",
    "correct": false
   }
  ]
 },
 {
  "id": "t11-9",
  "w": 11,
  "n": 9,
  "p": 163,
  "key": "A",
  "stem": "Which term best matches this description: Priority policy in which arrival of a higher-priority process may interrupt the running process?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ إمكان قطع الحالية عند وصول عملية أعلى أولوية",
  "ex": "preemptive priority scheduling — Priority policy in which arrival of a higher-priority process may interrupt the running process",
  "exar": "إمكان قطع الحالية عند وصول عملية أعلى أولوية",
  "type": "Term",
  "options": [
   {
    "text": "preemptive priority scheduling",
    "correct": true
   },
   {
    "text": "highest-priority selection",
    "correct": false
   },
   {
    "text": "dynamic priority",
    "correct": false
   },
   {
    "text": "nonpreemptive priority scheduling",
    "correct": false
   }
  ]
 },
 {
  "id": "t11-10",
  "w": 11,
  "n": 10,
  "p": 164,
  "key": "C",
  "stem": "Which statement best describes priority inversion concept?",
  "ar": "أي عبارة تصف مصطلح ⁦priority inversion concept⁩ بصورة أدق؟",
  "ex": "priority inversion concept — Situation in which a high-priority activity can be indirectly delayed by lower-priority activity",
  "exar": "تأخير عملية عالية الأولوية بصورة غير مباشرة بسبب أخرى أدنى",
  "type": "Description",
  "options": [
   {
    "text": "Policy such as aging that prevents permanent neglect of waiting processes",
    "correct": false
   },
   {
    "text": "Rule specifying whether a smaller or larger numeric value means higher priority",
    "correct": false
   },
   {
    "text": "Situation in which a high-priority activity can be indirectly delayed by lower-priority activity",
    "correct": true
   },
   {
    "text": "Set of processes eligible for CPU scheduling",
    "correct": false
   }
  ]
 },
 {
  "id": "t11-11",
  "w": 11,
  "n": 11,
  "p": 164,
  "key": "D",
  "stem": "Which term best matches this description: Priority that can change in response to system policy or process behavior?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ أولوية تتغير أثناء التشغيل",
  "ex": "dynamic priority — Priority that can change in response to system policy or process behavior",
  "exar": "أولوية تتغير أثناء التشغيل",
  "type": "Term",
  "options": [
   {
    "text": "waiting time",
    "correct": false
   },
   {
    "text": "ready queue",
    "correct": false
   },
   {
    "text": "priority convention",
    "correct": false
   },
   {
    "text": "dynamic priority",
    "correct": true
   }
  ]
 },
 {
  "id": "t11-12",
  "w": 11,
  "n": 12,
  "p": 164,
  "key": "C",
  "stem": "Which statement best describes fairness mechanism?",
  "ar": "أي عبارة تصف مصطلح ⁦fairness mechanism⁩ بصورة أدق؟",
  "ex": "fairness mechanism — Policy such as aging that prevents permanent neglect of waiting processes",
  "exar": "آلية تقلل إهمال العمليات المنتظرة",
  "type": "Description",
  "options": [
   {
    "text": "Timeline used to represent priority-scheduling execution",
    "correct": false
   },
   {
    "text": "another description of starvation of a process that is continually bypassed",
    "correct": false
   },
   {
    "text": "Policy such as aging that prevents permanent neglect of waiting processes",
    "correct": true
   },
   {
    "text": "system-specific rule determining whether smaller or larger numbers represent higher priority",
    "correct": false
   }
  ]
 },
 {
  "id": "t11-13",
  "w": 11,
  "n": 13,
  "p": 164,
  "key": "D",
  "stem": "Which term best matches this description: CPU scheduling in which the highest-priority ready process is selected?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ اختيار أعلى عملية جاهزة أولوية",
  "ex": "priority scheduling — CPU scheduling in which the highest-priority ready process is selected",
  "exar": "اختيار أعلى عملية جاهزة أولوية",
  "type": "Term",
  "options": [
   {
    "text": "numeric priority convention",
    "correct": false
   },
   {
    "text": "waiting time",
    "correct": false
   },
   {
    "text": "RR within a priority level",
    "correct": false
   },
   {
    "text": "priority scheduling",
    "correct": true
   }
  ]
 },
 {
  "id": "t11-14",
  "w": 11,
  "n": 14,
  "p": 165,
  "key": "A",
  "stem": "Which statement best describes low-priority process?",
  "ar": "أي عبارة تصف مصطلح ⁦low-priority process⁩ بصورة أدق؟",
  "ex": "low-priority process — Process that may experience long waiting or starvation without an aging mechanism",
  "exar": "عملية تتأخر خلف مهام أعلى منها",
  "type": "Description",
  "options": [
   {
    "text": "Process that may experience long waiting or starvation without an aging mechanism",
    "correct": true
   },
   {
    "text": "Time accumulated by a process in the ready queue",
    "correct": false
   },
   {
    "text": "Set of processes eligible for CPU scheduling",
    "correct": false
   },
   {
    "text": "Time from process arrival to completion",
    "correct": false
   }
  ]
 },
 {
  "id": "t11-15",
  "w": 11,
  "n": 15,
  "p": 165,
  "key": "B",
  "stem": "Which term best matches this description: Priority that does not change automatically with waiting or execution?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ أولوية ثابتة بمرور الوقت",
  "ex": "static priority — Priority that does not change automatically with waiting or execution",
  "exar": "أولوية ثابتة بمرور الوقت",
  "type": "Term",
  "options": [
   {
    "text": "waiting time",
    "correct": false
   },
   {
    "text": "static priority",
    "correct": true
   },
   {
    "text": "dynamic priority",
    "correct": false
   },
   {
    "text": "priority inversion concept",
    "correct": false
   }
  ]
 },
 {
  "id": "t11-16",
  "w": 11,
  "n": 16,
  "p": 165,
  "key": "A",
  "stem": "Which statement best describes turnaround time?",
  "ar": "أي عبارة تصف مصطلح ⁦turnaround time⁩ بصورة أدق؟",
  "ex": "turnaround time — Time from process arrival to completion",
  "exar": "من الوصول حتى اكتمال العملية",
  "type": "Description",
  "options": [
   {
    "text": "Time from process arrival to completion",
    "correct": true
   },
   {
    "text": "setting of a process priority according to system or application policy",
    "correct": false
   },
   {
    "text": "Gradual improvement of a waiting process's priority to reduce starvation",
    "correct": false
   },
   {
    "text": "another description of starvation of a process that is continually bypassed",
    "correct": false
   }
  ]
 },
 {
  "id": "t11-17",
  "w": 11,
  "n": 17,
  "p": 165,
  "key": "C",
  "stem": "Which term best matches this description: Value representing the relative scheduling importance of a process?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ رتبة تحدد أفضلية الحصول على المعالج",
  "ex": "priority — Value representing the relative scheduling importance of a process",
  "exar": "رتبة تحدد أفضلية الحصول على المعالج",
  "type": "Term",
  "options": [
   {
    "text": "nonpreemptive priority scheduling",
    "correct": false
   },
   {
    "text": "priority assignment",
    "correct": false
   },
   {
    "text": "priority",
    "correct": true
   },
   {
    "text": "ready queue",
    "correct": false
   }
  ]
 },
 {
  "id": "t11-18",
  "w": 11,
  "n": 18,
  "p": 166,
  "key": "A",
  "stem": "Which statement best describes Gantt chart?",
  "ar": "أي عبارة تصف مصطلح ⁦Gantt chart⁩ بصورة أدق؟",
  "ex": "Gantt chart — Timeline used to represent priority-scheduling execution",
  "exar": "مخطط يبين من يستعمل المعالج عبر الزمن",
  "type": "Description",
  "options": [
   {
    "text": "Timeline used to represent priority-scheduling execution",
    "correct": true
   },
   {
    "text": "Situation in which a high-priority activity can be indirectly delayed by lower-priority activity",
    "correct": false
   },
   {
    "text": "system-specific rule determining whether smaller or larger numbers represent higher priority",
    "correct": false
   },
   {
    "text": "Indefinite blocking of a low-priority process because higher-priority work keeps being selected",
    "correct": false
   }
  ]
 },
 {
  "id": "t11-19",
  "w": 11,
  "n": 19,
  "p": 166,
  "key": "B",
  "stem": "Which term best matches this description: Priority policy in which a running process keeps the CPU until its burst ends or it blocks?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ انتظار الواصلة الأعلى حتى تحرر الحالية المعالج",
  "ex": "nonpreemptive priority scheduling — Priority policy in which a running process keeps the CPU until its burst ends or it blocks",
  "exar": "انتظار الواصلة الأعلى حتى تحرر الحالية المعالج",
  "type": "Term",
  "options": [
   {
    "text": "priority aging rate",
    "correct": false
   },
   {
    "text": "nonpreemptive priority scheduling",
    "correct": true
   },
   {
    "text": "higher-priority arrival",
    "correct": false
   },
   {
    "text": "nonpreemptive priority decision",
    "correct": false
   }
  ]
 },
 {
  "id": "t11-20",
  "w": 11,
  "n": 20,
  "p": 166,
  "key": "C",
  "stem": "Which statement best describes priority convention?",
  "ar": "أي عبارة تصف مصطلح ⁦priority convention⁩ بصورة أدق؟",
  "ex": "priority convention — Rule specifying whether a smaller or larger numeric value means higher priority",
  "exar": "قاعدة تحدد هل الرقم الأكبر أم الأصغر يمثل الرتبة الأعلى",
  "type": "Description",
  "options": [
   {
    "text": "Time from arrival until the process first obtains service",
    "correct": false
   },
   {
    "text": "Time accumulated by a process in the ready queue",
    "correct": false
   },
   {
    "text": "Rule specifying whether a smaller or larger numeric value means higher priority",
    "correct": true
   },
   {
    "text": "Process that may experience long waiting or starvation without an aging mechanism",
    "correct": false
   }
  ]
 },
 {
  "id": "t11-21",
  "w": 11,
  "n": 21,
  "p": 166,
  "key": "C",
  "stem": "Which term best matches this description: rule that chooses the ready process with the highest scheduling priority?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ اختيار صاحب أعلى رتبة من الجاهزين",
  "ex": "highest-priority selection — rule that chooses the ready process with the highest scheduling priority",
  "exar": "اختيار صاحب أعلى رتبة من الجاهزين",
  "type": "Term",
  "options": [
   {
    "text": "numeric priority convention",
    "correct": false
   },
   {
    "text": "preemptive priority scheduling",
    "correct": false
   },
   {
    "text": "highest-priority selection",
    "correct": true
   },
   {
    "text": "higher-priority arrival",
    "correct": false
   }
  ]
 },
 {
  "id": "t11-22",
  "w": 11,
  "n": 22,
  "p": 166,
  "key": "B",
  "stem": "Which statement best describes numeric priority convention?",
  "ar": "أي عبارة تصف مصطلح ⁦numeric priority convention⁩ بصورة أدق؟",
  "ex": "numeric priority convention — system-specific rule determining whether smaller or larger numbers represent higher priority",
  "exar": "تفسير ترتيب قيم الأولوية الرقمية",
  "type": "Description",
  "options": [
   {
    "text": "Priority that does not change automatically with waiting or execution",
    "correct": false
   },
   {
    "text": "system-specific rule determining whether smaller or larger numbers represent higher priority",
    "correct": true
   },
   {
    "text": "Priority policy in which a running process keeps the CPU until its burst ends or it blocks",
    "correct": false
   },
   {
    "text": "Time from arrival until the process first obtains service",
    "correct": false
   }
  ]
 },
 {
  "id": "t11-23",
  "w": 11,
  "n": 23,
  "p": 167,
  "key": "A",
  "stem": "Which term best matches this description: interruption of a running process when a higher-priority process becomes ready?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ إعادة الاختيار فور وصول عملية أعلى رتبة",
  "ex": "preemptive priority decision — interruption of a running process when a higher-priority process becomes ready",
  "exar": "إعادة الاختيار فور وصول عملية أعلى رتبة",
  "type": "Term",
  "options": [
   {
    "text": "preemptive priority decision",
    "correct": true
   },
   {
    "text": "fairness mechanism",
    "correct": false
   },
   {
    "text": "priority scheduling",
    "correct": false
   },
   {
    "text": "preemptive priority scheduling",
    "correct": false
   }
  ]
 },
 {
  "id": "t11-24",
  "w": 11,
  "n": 24,
  "p": 167,
  "key": "B",
  "stem": "Which statement best describes nonpreemptive priority decision?",
  "ar": "أي عبارة تصف مصطلح ⁦nonpreemptive priority decision⁩ بصورة أدق؟",
  "ex": "nonpreemptive priority decision — continuation of the running process until it blocks or finishes despite later arrivals",
  "exar": "تأجيل اختيار الجديدة حتى انتهاء الفترة الحالية",
  "type": "Description",
  "options": [
   {
    "text": "set of ready processes with the same priority that may be ordered by another rule",
    "correct": false
   },
   {
    "text": "continuation of the running process until it blocks or finishes despite later arrivals",
    "correct": true
   },
   {
    "text": "Gradual improvement of a waiting process's priority to reduce starvation",
    "correct": false
   },
   {
    "text": "use of aging or another fairness mechanism to ensure long-waiting processes eventually run",
    "correct": false
   }
  ]
 },
 {
  "id": "t11-25",
  "w": 11,
  "n": 25,
  "p": 167,
  "key": "D",
  "stem": "Which term best matches this description: another description of starvation of a process that is continually bypassed?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ تأجيل العملية إلى أجل غير معلوم",
  "ex": "indefinite blocking — another description of starvation of a process that is continually bypassed",
  "exar": "تأجيل العملية إلى أجل غير معلوم",
  "type": "Term",
  "options": [
   {
    "text": "fairness mechanism",
    "correct": false
   },
   {
    "text": "starvation prevention",
    "correct": false
   },
   {
    "text": "priority aging rate",
    "correct": false
   },
   {
    "text": "indefinite blocking",
    "correct": true
   }
  ]
 },
 {
  "id": "t11-26",
  "w": 11,
  "n": 26,
  "p": 167,
  "key": "D",
  "stem": "Which statement best describes priority aging rate?",
  "ar": "أي عبارة تصف مصطلح ⁦priority aging rate⁩ بصورة أدق؟",
  "ex": "priority aging rate — policy determining how a waiting process priority improves over time",
  "exar": "سرعة تحسن الأولوية مع الانتظار",
  "type": "Description",
  "options": [
   {
    "text": "Policy such as aging that prevents permanent neglect of waiting processes",
    "correct": false
   },
   {
    "text": "interruption of a running process when a higher-priority process becomes ready",
    "correct": false
   },
   {
    "text": "Priority that does not change automatically with waiting or execution",
    "correct": false
   },
   {
    "text": "policy determining how a waiting process priority improves over time",
    "correct": true
   }
  ]
 },
 {
  "id": "t11-27",
  "w": 11,
  "n": 27,
  "p": 168,
  "key": "C",
  "stem": "Which term best matches this description: set of ready processes with the same priority that may be ordered by another rule?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ طابور لعمليات متساوية الرتبة",
  "ex": "equal-priority queue — set of ready processes with the same priority that may be ordered by another rule",
  "exar": "طابور لعمليات متساوية الرتبة",
  "type": "Term",
  "options": [
   {
    "text": "priority inversion concept",
    "correct": false
   },
   {
    "text": "ready queue",
    "correct": false
   },
   {
    "text": "equal-priority queue",
    "correct": true
   },
   {
    "text": "low-priority process",
    "correct": false
   }
  ]
 },
 {
  "id": "t11-28",
  "w": 11,
  "n": 28,
  "p": 168,
  "key": "B",
  "stem": "Which statement best describes RR within a priority level?",
  "ar": "أي عبارة تصف مصطلح ⁦RR within a priority level⁩ بصورة أدق؟",
  "ex": "RR within a priority level — use of Round Robin to share CPU time among processes having equal priority",
  "exar": "دوران بشرائح زمنية بين المتساوين",
  "type": "Description",
  "options": [
   {
    "text": "Time from arrival until the process first obtains service",
    "correct": false
   },
   {
    "text": "use of Round Robin to share CPU time among processes having equal priority",
    "correct": true
   },
   {
    "text": "Time from process arrival to completion",
    "correct": false
   },
   {
    "text": "Priority policy in which a running process keeps the CPU until its burst ends or it blocks",
    "correct": false
   }
  ]
 },
 {
  "id": "t11-29",
  "w": 11,
  "n": 29,
  "p": 168,
  "key": "D",
  "stem": "Which term best matches this description: setting of a process priority according to system or application policy?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ تحديد رتبة كل عملية",
  "ex": "priority assignment — setting of a process priority according to system or application policy",
  "exar": "تحديد رتبة كل عملية",
  "type": "Term",
  "options": [
   {
    "text": "aging",
    "correct": false
   },
   {
    "text": "priority scheduling",
    "correct": false
   },
   {
    "text": "turnaround time",
    "correct": false
   },
   {
    "text": "priority assignment",
    "correct": true
   }
  ]
 },
 {
  "id": "t11-30",
  "w": 11,
  "n": 30,
  "p": 168,
  "key": "B",
  "stem": "Which statement best describes starvation prevention?",
  "ar": "أي عبارة تصف مصطلح ⁦starvation prevention⁩ بصورة أدق؟",
  "ex": "starvation prevention — use of aging or another fairness mechanism to ensure long-waiting processes eventually run",
  "exar": "تجنب الانتظار الدائم بالتقادم أو آلية للعدالة",
  "type": "Description",
  "options": [
   {
    "text": "continuation of the running process until it blocks or finishes despite later arrivals",
    "correct": false
   },
   {
    "text": "use of aging or another fairness mechanism to ensure long-waiting processes eventually run",
    "correct": true
   },
   {
    "text": "another description of starvation of a process that is continually bypassed",
    "correct": false
   },
   {
    "text": "Event that can trigger preemption under preemptive priority scheduling",
    "correct": false
   }
  ]
 },
 {
  "id": "t12-1",
  "w": 12,
  "n": 1,
  "p": 178,
  "key": "D",
  "stem": "Which term best matches this description: Allocation strategy choosing the smallest hole large enough for a request?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ اختيار أصغر فجوة كافية",
  "ex": "best fit — Allocation strategy choosing the smallest hole large enough for a request",
  "exar": "اختيار أصغر فجوة كافية",
  "type": "Term",
  "options": [
   {
    "text": "MMU",
    "correct": false
   },
   {
    "text": "address translation",
    "correct": false
   },
   {
    "text": "paging",
    "correct": false
   },
   {
    "text": "best fit",
    "correct": true
   }
  ]
 },
 {
  "id": "t12-2",
  "w": 12,
  "n": 2,
  "p": 178,
  "key": "B",
  "stem": "Which statement best describes internal fragmentation?",
  "ar": "أي عبارة تصف مصطلح ⁦internal fragmentation⁩ بصورة أدق؟",
  "ex": "internal fragmentation — Unused space inside an allocated memory unit",
  "exar": "مساحة مهدرة داخل الوحدة المخصصة",
  "type": "Description",
  "options": [
   {
    "text": "Actual address presented to main memory hardware",
    "correct": false
   },
   {
    "text": "Unused space inside an allocated memory unit",
    "correct": true
   },
   {
    "text": "bound used to verify that a logical address lies within the process legal range",
    "correct": false
   },
   {
    "text": "Movement of memory contents, especially pages in modern treatment, between RAM and backing storage",
    "correct": false
   }
  ]
 },
 {
  "id": "t12-3",
  "w": 12,
  "n": 3,
  "p": 178,
  "key": "C",
  "stem": "Which term best matches this description: Translation lookaside buffer that caches recent page-table translations?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ مخبأ سريع لترجمات الصفحات الحديثة",
  "ex": "TLB — Translation lookaside buffer that caches recent page-table translations",
  "exar": "مخبأ سريع لترجمات الصفحات الحديثة",
  "type": "Term",
  "options": [
   {
    "text": "frame",
    "correct": false
   },
   {
    "text": "main memory",
    "correct": false
   },
   {
    "text": "TLB",
    "correct": true
   },
   {
    "text": "address translation",
    "correct": false
   }
  ]
 },
 {
  "id": "t12-4",
  "w": 12,
  "n": 4,
  "p": 178,
  "key": "D",
  "stem": "Which statement best describes page?",
  "ar": "أي عبارة تصف مصطلح ⁦page⁩ بصورة أدق؟",
  "ex": "page — Fixed-size block of logical memory",
  "exar": "وحدة ثابتة من الذاكرة المنطقية",
  "type": "Description",
  "options": [
   {
    "text": "Translation lookaside buffer that caches recent page-table translations",
    "correct": false
   },
   {
    "text": "Directly addressable storage that holds instructions and data needed for execution",
    "correct": false
   },
   {
    "text": "Fixed-size block of physical memory",
    "correct": false
   },
   {
    "text": "Fixed-size block of logical memory",
    "correct": true
   }
  ]
 },
 {
  "id": "t12-5",
  "w": 12,
  "n": 5,
  "p": 179,
  "key": "D",
  "stem": "Which term best matches this description: Memory-management scheme using fixed-size logical pages and physical frames?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ تقسيم المنطقي إلى صفحات والفيزيائي إلى إطارات",
  "ex": "paging — Memory-management scheme using fixed-size logical pages and physical frames",
  "exar": "تقسيم المنطقي إلى صفحات والفيزيائي إلى إطارات",
  "type": "Term",
  "options": [
   {
    "text": "TLB hit",
    "correct": false
   },
   {
    "text": "MMU",
    "correct": false
   },
   {
    "text": "limit register concept",
    "correct": false
   },
   {
    "text": "paging",
    "correct": true
   }
  ]
 },
 {
  "id": "t12-6",
  "w": 12,
  "n": 6,
  "p": 179,
  "key": "B",
  "stem": "Which statement best describes inverted page table?",
  "ar": "أي عبارة تصف مصطلح ⁦inverted page table⁩ بصورة أدق؟",
  "ex": "inverted page table — Page-table organization with entries associated primarily with physical frames",
  "exar": "مدخل لكل إطار فيزيائي",
  "type": "Description",
  "options": [
   {
    "text": "Block of available free memory",
    "correct": false
   },
   {
    "text": "Page-table organization with entries associated primarily with physical frames",
    "correct": true
   },
   {
    "text": "Scheme in which each process occupies one contiguous region of physical memory",
    "correct": false
   },
   {
    "text": "record of available memory holes used by contiguous allocation",
    "correct": false
   }
  ]
 },
 {
  "id": "t12-7",
  "w": 12,
  "n": 7,
  "p": 179,
  "key": "C",
  "stem": "Which term best matches this description: Block of available free memory?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ كتلة حرة متصلة",
  "ex": "hole — Block of available free memory",
  "exar": "كتلة حرة متصلة",
  "type": "Term",
  "options": [
   {
    "text": "physical address",
    "correct": false
   },
   {
    "text": "TLB",
    "correct": false
   },
   {
    "text": "hole",
    "correct": true
   },
   {
    "text": "free-space list",
    "correct": false
   }
  ]
 },
 {
  "id": "t12-8",
  "w": 12,
  "n": 8,
  "p": 179,
  "key": "B",
  "stem": "Which statement best describes external fragmentation?",
  "ar": "أي عبارة تصف مصطلح ⁦external fragmentation⁩ بصورة أدق؟",
  "ex": "external fragmentation — Free memory split into many noncontiguous holes",
  "exar": "توزع الذاكرة الحرة في فجوات منفصلة",
  "type": "Description",
  "options": [
   {
    "text": "Address generated by the CPU from the process’s point of view",
    "correct": false
   },
   {
    "text": "Free memory split into many noncontiguous holes",
    "correct": true
   },
   {
    "text": "bound used to verify that a logical address lies within the process legal range",
    "correct": false
   },
   {
    "text": "Fixed-size block of physical memory",
    "correct": false
   }
  ]
 },
 {
  "id": "t12-9",
  "w": 12,
  "n": 9,
  "p": 180,
  "key": "C",
  "stem": "Which term best matches this description: Position within a page that is preserved during page-to-frame translation?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ موضع داخل الصفحة أو المقطع",
  "ex": "offset — Position within a page that is preserved during page-to-frame translation",
  "exar": "موضع داخل الصفحة أو المقطع",
  "type": "Term",
  "options": [
   {
    "text": "frame number",
    "correct": false
   },
   {
    "text": "TLB",
    "correct": false
   },
   {
    "text": "offset",
    "correct": true
   },
   {
    "text": "limit register concept",
    "correct": false
   }
  ]
 },
 {
  "id": "t12-10",
  "w": 12,
  "n": 10,
  "p": 180,
  "key": "A",
  "stem": "Which statement best describes hierarchical paging?",
  "ar": "أي عبارة تصف مصطلح ⁦hierarchical paging⁩ بصورة أدق؟",
  "ex": "hierarchical paging — Multilevel organization used to reduce or manage page-table storage",
  "exar": "تقسيم جدول الصفحات إلى مستويات",
  "type": "Description",
  "options": [
   {
    "text": "Multilevel organization used to reduce or manage page-table storage",
    "correct": true
   },
   {
    "text": "physical-frame identifier obtained from the page-table translation",
    "correct": false
   },
   {
    "text": "case in which the needed page-to-frame translation is found in the translation lookaside buffer",
    "correct": false
   },
   {
    "text": "Address generated by the CPU from the process’s point of view",
    "correct": false
   }
  ]
 },
 {
  "id": "t12-11",
  "w": 12,
  "n": 11,
  "p": 180,
  "key": "B",
  "stem": "Which term best matches this description: Address generated by the CPU from the process’s point of view?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ عنوان يولده المعالج",
  "ex": "logical address — Address generated by the CPU from the process’s point of view",
  "exar": "عنوان يولده المعالج",
  "type": "Term",
  "options": [
   {
    "text": "limit register concept",
    "correct": false
   },
   {
    "text": "logical address",
    "correct": true
   },
   {
    "text": "external fragmentation",
    "correct": false
   },
   {
    "text": "inverted page table",
    "correct": false
   }
  ]
 },
 {
  "id": "t12-12",
  "w": 12,
  "n": 12,
  "p": 180,
  "key": "D",
  "stem": "Which statement best describes page table?",
  "ar": "أي عبارة تصف مصطلح ⁦page table⁩ بصورة أدق؟",
  "ex": "page table — Data structure mapping logical page numbers to physical frame numbers",
  "exar": "جدول يربط الصفحات بإطاراتها",
  "type": "Description",
  "options": [
   {
    "text": "Fixed-size block of logical memory",
    "correct": false
   },
   {
    "text": "Memory-management unit that performs run-time address translation",
    "correct": false
   },
   {
    "text": "Unused space inside an allocated memory unit",
    "correct": false
   },
   {
    "text": "Data structure mapping logical page numbers to physical frame numbers",
    "correct": true
   }
  ]
 },
 {
  "id": "t12-13",
  "w": 12,
  "n": 13,
  "p": 180,
  "key": "A",
  "stem": "Which term best matches this description: Allocation strategy choosing the first hole large enough for a request?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ اختيار أول فجوة كافية",
  "ex": "first fit — Allocation strategy choosing the first hole large enough for a request",
  "exar": "اختيار أول فجوة كافية",
  "type": "Term",
  "options": [
   {
    "text": "first fit",
    "correct": true
   },
   {
    "text": "inverted page table",
    "correct": false
   },
   {
    "text": "logical address",
    "correct": false
   },
   {
    "text": "hole",
    "correct": false
   }
  ]
 },
 {
  "id": "t12-14",
  "w": 12,
  "n": 14,
  "p": 181,
  "key": "A",
  "stem": "Which statement best describes swapping?",
  "ar": "أي عبارة تصف مصطلح ⁦swapping⁩ بصورة أدق؟",
  "ex": "swapping — Movement of memory contents, especially pages in modern treatment, between RAM and backing storage",
  "exar": "نقل عملية أو صفحات بين الذاكرة والتخزين الداعم",
  "type": "Description",
  "options": [
   {
    "text": "Movement of memory contents, especially pages in modern treatment, between RAM and backing storage",
    "correct": true
   },
   {
    "text": "physical-frame identifier obtained from the page-table translation",
    "correct": false
   },
   {
    "text": "Allocation strategy choosing the largest available hole",
    "correct": false
   },
   {
    "text": "Memory-management scheme using fixed-size logical pages and physical frames",
    "correct": false
   }
  ]
 },
 {
  "id": "t12-15",
  "w": 12,
  "n": 15,
  "p": 181,
  "key": "C",
  "stem": "Which term best matches this description: Memory-management unit that performs run-time address translation?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ عتاد يترجم العناوين أثناء التنفيذ",
  "ex": "MMU — Memory-management unit that performs run-time address translation",
  "exar": "عتاد يترجم العناوين أثناء التنفيذ",
  "type": "Term",
  "options": [
   {
    "text": "inverted page table",
    "correct": false
   },
   {
    "text": "paging",
    "correct": false
   },
   {
    "text": "MMU",
    "correct": true
   },
   {
    "text": "TLB miss",
    "correct": false
   }
  ]
 },
 {
  "id": "t12-16",
  "w": 12,
  "n": 16,
  "p": 181,
  "key": "B",
  "stem": "Which statement best describes main memory?",
  "ar": "أي عبارة تصف مصطلح ⁦main memory⁩ بصورة أدق؟",
  "ex": "main memory — Directly addressable storage that holds instructions and data needed for execution",
  "exar": "ذاكرة تحوي تعليمات وبيانات العمل المباشر",
  "type": "Description",
  "options": [
   {
    "text": "bound used to verify that a logical address lies within the process legal range",
    "correct": false
   },
   {
    "text": "Directly addressable storage that holds instructions and data needed for execution",
    "correct": true
   },
   {
    "text": "Address generated by the CPU from the process’s point of view",
    "correct": false
   },
   {
    "text": "Fixed-size block of logical memory",
    "correct": false
   }
  ]
 },
 {
  "id": "t12-17",
  "w": 12,
  "n": 17,
  "p": 181,
  "key": "B",
  "stem": "Which term best matches this description: Allocation strategy choosing the largest available hole?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ اختيار أكبر فجوة",
  "ex": "worst fit — Allocation strategy choosing the largest available hole",
  "exar": "اختيار أكبر فجوة",
  "type": "Term",
  "options": [
   {
    "text": "frame number",
    "correct": false
   },
   {
    "text": "worst fit",
    "correct": true
   },
   {
    "text": "TLB miss",
    "correct": false
   },
   {
    "text": "variable-size partition",
    "correct": false
   }
  ]
 },
 {
  "id": "t12-18",
  "w": 12,
  "n": 18,
  "p": 182,
  "key": "D",
  "stem": "Which statement best describes contiguous memory allocation?",
  "ar": "أي عبارة تصف مصطلح ⁦contiguous memory allocation⁩ بصورة أدق؟",
  "ex": "contiguous memory allocation — Scheme in which each process occupies one contiguous region of physical memory",
  "exar": "منطقة فيزيائية متصلة واحدة لكل عملية",
  "type": "Description",
  "options": [
   {
    "text": "Actual address presented to main memory hardware",
    "correct": false
   },
   {
    "text": "Address generated by the CPU from the process’s point of view",
    "correct": false
   },
   {
    "text": "Memory-management scheme using fixed-size logical pages and physical frames",
    "correct": false
   },
   {
    "text": "Scheme in which each process occupies one contiguous region of physical memory",
    "correct": true
   }
  ]
 },
 {
  "id": "t12-19",
  "w": 12,
  "n": 19,
  "p": 182,
  "key": "A",
  "stem": "Which term best matches this description: Fixed-size block of physical memory?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ وحدة فيزيائية بحجم الصفحة",
  "ex": "frame — Fixed-size block of physical memory",
  "exar": "وحدة فيزيائية بحجم الصفحة",
  "type": "Term",
  "options": [
   {
    "text": "frame",
    "correct": true
   },
   {
    "text": "page number",
    "correct": false
   },
   {
    "text": "best fit",
    "correct": false
   },
   {
    "text": "MMU",
    "correct": false
   }
  ]
 },
 {
  "id": "t12-20",
  "w": 12,
  "n": 20,
  "p": 182,
  "key": "A",
  "stem": "Which statement best describes physical address?",
  "ar": "أي عبارة تصف مصطلح ⁦physical address⁩ بصورة أدق؟",
  "ex": "physical address — Actual address presented to main memory hardware",
  "exar": "عنوان فعلي يقدم للذاكرة",
  "type": "Description",
  "options": [
   {
    "text": "Actual address presented to main memory hardware",
    "correct": true
   },
   {
    "text": "Allocation strategy choosing the smallest hole large enough for a request",
    "correct": false
   },
   {
    "text": "Data structure mapping logical page numbers to physical frame numbers",
    "correct": false
   },
   {
    "text": "conversion from a CPU-generated logical address to a physical memory address",
    "correct": false
   }
  ]
 },
 {
  "id": "t12-21",
  "w": 12,
  "n": 21,
  "p": 182,
  "key": "B",
  "stem": "Which term best matches this description: hardware-and-OS control that prevents a process from accessing memory outside its legal range?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ منع الوصول خارج المنطقة المسموحة",
  "ex": "memory protection — hardware-and-OS control that prevents a process from accessing memory outside its legal range",
  "exar": "منع الوصول خارج المنطقة المسموحة",
  "type": "Term",
  "options": [
   {
    "text": "external fragmentation",
    "correct": false
   },
   {
    "text": "memory protection",
    "correct": true
   },
   {
    "text": "first fit",
    "correct": false
   },
   {
    "text": "hierarchical paging",
    "correct": false
   }
  ]
 },
 {
  "id": "t12-22",
  "w": 12,
  "n": 22,
  "p": 182,
  "key": "A",
  "stem": "Which statement best describes address translation?",
  "ar": "أي عبارة تصف مصطلح ⁦address translation⁩ بصورة أدق؟",
  "ex": "address translation — conversion from a CPU-generated logical address to a physical memory address",
  "exar": "تحويل عنوان منطقي إلى فيزيائي",
  "type": "Description",
  "options": [
   {
    "text": "conversion from a CPU-generated logical address to a physical memory address",
    "correct": true
   },
   {
    "text": "case in which the needed translation is not in the TLB and the page table must be consulted",
    "correct": false
   },
   {
    "text": "case in which the needed page-to-frame translation is found in the translation lookaside buffer",
    "correct": false
   },
   {
    "text": "Movement of memory contents, especially pages in modern treatment, between RAM and backing storage",
    "correct": false
   }
  ]
 },
 {
  "id": "t12-23",
  "w": 12,
  "n": 23,
  "p": 183,
  "key": "A",
  "stem": "Which term best matches this description: base-address mechanism used to map process addresses into physical memory?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ قيمة أساس تضاف للعنوان عند نقله",
  "ex": "relocation register concept — base-address mechanism used to map process addresses into physical memory",
  "exar": "قيمة أساس تضاف للعنوان عند نقله",
  "type": "Term",
  "options": [
   {
    "text": "relocation register concept",
    "correct": true
   },
   {
    "text": "TLB hit",
    "correct": false
   },
   {
    "text": "main memory",
    "correct": false
   },
   {
    "text": "first fit",
    "correct": false
   }
  ]
 },
 {
  "id": "t12-24",
  "w": 12,
  "n": 24,
  "p": 183,
  "key": "D",
  "stem": "Which statement best describes limit register concept?",
  "ar": "أي عبارة تصف مصطلح ⁦limit register concept⁩ بصورة أدق؟",
  "ex": "limit register concept — bound used to verify that a logical address lies within the process legal range",
  "exar": "قيمة تحدد المجال المسموح",
  "type": "Description",
  "options": [
   {
    "text": "physical-frame identifier obtained from the page-table translation",
    "correct": false
   },
   {
    "text": "Block of available free memory",
    "correct": false
   },
   {
    "text": "case in which the needed page-to-frame translation is found in the translation lookaside buffer",
    "correct": false
   },
   {
    "text": "bound used to verify that a logical address lies within the process legal range",
    "correct": true
   }
  ]
 },
 {
  "id": "t12-25",
  "w": 12,
  "n": 25,
  "p": 183,
  "key": "C",
  "stem": "Which term best matches this description: contiguous allocation region sized according to a process requirement?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ منطقة تخصيص يختلف حجمها حسب الطلب",
  "ex": "variable-size partition — contiguous allocation region sized according to a process requirement",
  "exar": "منطقة تخصيص يختلف حجمها حسب الطلب",
  "type": "Term",
  "options": [
   {
    "text": "address translation",
    "correct": false
   },
   {
    "text": "paging",
    "correct": false
   },
   {
    "text": "variable-size partition",
    "correct": true
   },
   {
    "text": "external fragmentation",
    "correct": false
   }
  ]
 },
 {
  "id": "t12-26",
  "w": 12,
  "n": 26,
  "p": 183,
  "key": "B",
  "stem": "Which statement best describes free-space list?",
  "ar": "أي عبارة تصف مصطلح ⁦free-space list⁩ بصورة أدق؟",
  "ex": "free-space list — record of available memory holes used by contiguous allocation",
  "exar": "قائمة بالمناطق الحرة",
  "type": "Description",
  "options": [
   {
    "text": "Page-table organization with entries associated primarily with physical frames",
    "correct": false
   },
   {
    "text": "record of available memory holes used by contiguous allocation",
    "correct": true
   },
   {
    "text": "physical-frame identifier obtained from the page-table translation",
    "correct": false
   },
   {
    "text": "Fixed-size block of physical memory",
    "correct": false
   }
  ]
 },
 {
  "id": "t12-27",
  "w": 12,
  "n": 27,
  "p": 184,
  "key": "D",
  "stem": "Which term best matches this description: logical-address field used to index the page table?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ فهرس الصفحة المنطقية",
  "ex": "page number — logical-address field used to index the page table",
  "exar": "فهرس الصفحة المنطقية",
  "type": "Term",
  "options": [
   {
    "text": "hierarchical paging",
    "correct": false
   },
   {
    "text": "offset",
    "correct": false
   },
   {
    "text": "contiguous memory allocation",
    "correct": false
   },
   {
    "text": "page number",
    "correct": true
   }
  ]
 },
 {
  "id": "t12-28",
  "w": 12,
  "n": 28,
  "p": 184,
  "key": "C",
  "stem": "Which statement best describes frame number?",
  "ar": "أي عبارة تصف مصطلح ⁦frame number⁩ بصورة أدق؟",
  "ex": "frame number — physical-frame identifier obtained from the page-table translation",
  "exar": "معرف الإطار الفيزيائي",
  "type": "Description",
  "options": [
   {
    "text": "Scheme in which each process occupies one contiguous region of physical memory",
    "correct": false
   },
   {
    "text": "Directly addressable storage that holds instructions and data needed for execution",
    "correct": false
   },
   {
    "text": "physical-frame identifier obtained from the page-table translation",
    "correct": true
   },
   {
    "text": "contiguous allocation region sized according to a process requirement",
    "correct": false
   }
  ]
 },
 {
  "id": "t12-29",
  "w": 12,
  "n": 29,
  "p": 184,
  "key": "C",
  "stem": "Which term best matches this description: case in which the needed page-to-frame translation is found in the translation lookaside buffer?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ وجود الترجمة المطلوبة بالمخبأ",
  "ex": "TLB hit — case in which the needed page-to-frame translation is found in the translation lookaside buffer",
  "exar": "وجود الترجمة المطلوبة بالمخبأ",
  "type": "Term",
  "options": [
   {
    "text": "main memory",
    "correct": false
   },
   {
    "text": "offset",
    "correct": false
   },
   {
    "text": "TLB hit",
    "correct": true
   },
   {
    "text": "contiguous memory allocation",
    "correct": false
   }
  ]
 },
 {
  "id": "t12-30",
  "w": 12,
  "n": 30,
  "p": 184,
  "key": "A",
  "stem": "Which statement best describes TLB miss?",
  "ar": "أي عبارة تصف مصطلح ⁦TLB miss⁩ بصورة أدق؟",
  "ex": "TLB miss — case in which the needed translation is not in the TLB and the page table must be consulted",
  "exar": "غياب الترجمة والحاجة لجدول الصفحات",
  "type": "Description",
  "options": [
   {
    "text": "case in which the needed translation is not in the TLB and the page table must be consulted",
    "correct": true
   },
   {
    "text": "Free memory split into many noncontiguous holes",
    "correct": false
   },
   {
    "text": "Unused space inside an allocated memory unit",
    "correct": false
   },
   {
    "text": "Allocation strategy choosing the smallest hole large enough for a request",
    "correct": false
   }
  ]
 },
 {
  "id": "t13-1",
  "w": 13,
  "n": 1,
  "p": 193,
  "key": "C",
  "stem": "Which term best matches this description: Address generated from the executing program's view?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ عنوان يولده المعالج",
  "ex": "logical address — Address generated from the executing program's view",
  "exar": "عنوان يولده المعالج",
  "type": "Term",
  "options": [
   {
    "text": "segment descriptor",
    "correct": false
   },
   {
    "text": "compile-time binding",
    "correct": false
   },
   {
    "text": "logical address",
    "correct": true
   },
   {
    "text": "segment selector field",
    "correct": false
   }
  ]
 },
 {
  "id": "t13-2",
  "w": 13,
  "n": 2,
  "p": 193,
  "key": "A",
  "stem": "Which statement best describes segment descriptor?",
  "ar": "أي عبارة تصف مصطلح ⁦segment descriptor⁩ بصورة أدق؟",
  "ex": "segment descriptor — Entry containing information such as a segment base and limit",
  "exar": "مدخل يحوي أساس المقطع وحده وخصائصه",
  "type": "Description",
  "options": [
   {
    "text": "Entry containing information such as a segment base and limit",
    "correct": true
   },
   {
    "text": "IA-32 stage that can translate the linear address into a physical address",
    "correct": false
   },
   {
    "text": "Movement of memory contents to combine scattered free holes into a larger block",
    "correct": false
   },
   {
    "text": "address adjustment performed when a relocatable program is loaded",
    "correct": false
   }
  ]
 },
 {
  "id": "t13-3",
  "w": 13,
  "n": 3,
  "p": 193,
  "key": "B",
  "stem": "Which term best matches this description: Association of program instructions and data with memory addresses?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ ربط عناوين البرنامج بمواقع الذاكرة",
  "ex": "address binding — Association of program instructions and data with memory addresses",
  "exar": "ربط عناوين البرنامج بمواقع الذاكرة",
  "type": "Term",
  "options": [
   {
    "text": "external fragmentation",
    "correct": false
   },
   {
    "text": "address binding",
    "correct": true
   },
   {
    "text": "segment base",
    "correct": false
   },
   {
    "text": "segment logical unit",
    "correct": false
   }
  ]
 },
 {
  "id": "t13-4",
  "w": 13,
  "n": 4,
  "p": 193,
  "key": "D",
  "stem": "Which statement best describes relocation?",
  "ar": "أي عبارة تصف مصطلح ⁦relocation⁩ بصورة أدق؟",
  "ex": "relocation — Adjustment or translation of addresses when a program is placed or moved in memory",
  "exar": "تعديل العناوين عند تغيير الموقع",
  "type": "Description",
  "options": [
   {
    "text": "IA-32 logical-address displacement within the selected segment",
    "correct": false
   },
   {
    "text": "Starting linear address associated with a segment descriptor",
    "correct": false
   },
   {
    "text": "Value constraining the valid size or range of a segment",
    "correct": false
   },
   {
    "text": "Adjustment or translation of addresses when a program is placed or moved in memory",
    "correct": true
   }
  ]
 },
 {
  "id": "t13-5",
  "w": 13,
  "n": 5,
  "p": 194,
  "key": "D",
  "stem": "Which term best matches this description: Free space divided into scattered holes?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ توزع الذاكرة الحرة في فجوات منفصلة",
  "ex": "external fragmentation — Free space divided into scattered holes",
  "exar": "توزع الذاكرة الحرة في فجوات منفصلة",
  "type": "Term",
  "options": [
   {
    "text": "segment logical unit",
    "correct": false
   },
   {
    "text": "selector",
    "correct": false
   },
   {
    "text": "compaction",
    "correct": false
   },
   {
    "text": "external fragmentation",
    "correct": true
   }
  ]
 },
 {
  "id": "t13-6",
  "w": 13,
  "n": 6,
  "p": 194,
  "key": "A",
  "stem": "Which statement best describes linear address?",
  "ar": "أي عبارة تصف مصطلح ⁦linear address⁩ بصورة أدق؟",
  "ex": "linear address — Address produced after IA-32 segmentation and before optional paging translation",
  "exar": "ناتج جمع الأساس والإزاحة الصالحة",
  "type": "Description",
  "options": [
   {
    "text": "Address produced after IA-32 segmentation and before optional paging translation",
    "correct": true
   },
   {
    "text": "Part of an IA-32 logical address used to identify a segment descriptor",
    "correct": false
   },
   {
    "text": "IA-32 logical-address displacement within the selected segment",
    "correct": false
   },
   {
    "text": "IA-32 stage that can translate the linear address into a physical address",
    "correct": false
   }
  ]
 },
 {
  "id": "t13-7",
  "w": 13,
  "n": 7,
  "p": 194,
  "key": "A",
  "stem": "Which term best matches this description: The edition removed general segmentation coverage, so the syllabus topic is tied to §9.6.1.1?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ تعتمد الطبعة العاشرة تقسيم IA-32 ضمن القسم المحدد",
  "ex": "10th-edition segmentation note — The edition removed general segmentation coverage, so the syllabus topic is tied to §9.6.1.1",
  "exar": "تعتمد الطبعة العاشرة تقسيم IA-32 ضمن القسم المحدد",
  "type": "Term",
  "options": [
   {
    "text": "10th-edition segmentation note",
    "correct": true
   },
   {
    "text": "load-time binding",
    "correct": false
   },
   {
    "text": "load-time relocation",
    "correct": false
   },
   {
    "text": "execution-time binding",
    "correct": false
   }
  ]
 },
 {
  "id": "t13-8",
  "w": 13,
  "n": 8,
  "p": 194,
  "key": "C",
  "stem": "Which statement best describes selector?",
  "ar": "أي عبارة تصف مصطلح ⁦selector⁩ بصورة أدق؟",
  "ex": "selector — Part of an IA-32 logical address used to identify a segment descriptor",
  "exar": "حقل يختار واصف المقطع",
  "type": "Description",
  "options": [
   {
    "text": "Memory view based on variable-size logical units such as code, data, or stack",
    "correct": false
   },
   {
    "text": "dynamic translation that allows a process to move during execution",
    "correct": false
   },
   {
    "text": "Part of an IA-32 logical address used to identify a segment descriptor",
    "correct": true
   },
   {
    "text": "IA-32 translation path in which segmentation forms a linear address that may then be paged",
    "correct": false
   }
  ]
 },
 {
  "id": "t13-9",
  "w": 13,
  "n": 9,
  "p": 195,
  "key": "D",
  "stem": "Which term best matches this description: Dynamic binding performed while a process executes?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ ترجمة ديناميكية أثناء التشغيل",
  "ex": "execution-time binding — Dynamic binding performed while a process executes",
  "exar": "ترجمة ديناميكية أثناء التشغيل",
  "type": "Term",
  "options": [
   {
    "text": "address binding",
    "correct": false
   },
   {
    "text": "load-time binding",
    "correct": false
   },
   {
    "text": "segmentation-to-paging path",
    "correct": false
   },
   {
    "text": "execution-time binding",
    "correct": true
   }
  ]
 },
 {
  "id": "t13-10",
  "w": 13,
  "n": 10,
  "p": 195,
  "key": "B",
  "stem": "Which statement best describes compile-time binding?",
  "ar": "أي عبارة تصف مصطلح ⁦compile-time binding⁩ بصورة أدق؟",
  "ex": "compile-time binding — Binding performed when the final memory location is known at compilation",
  "exar": "تثبيت العناوين المطلقة عند الترجمة",
  "type": "Description",
  "options": [
   {
    "text": "Movement of memory contents to combine scattered free holes into a larger block",
    "correct": false
   },
   {
    "text": "Binding performed when the final memory location is known at compilation",
    "correct": true
   },
   {
    "text": "Free space divided into scattered holes",
    "correct": false
   },
   {
    "text": "address adjustment performed when a relocatable program is loaded",
    "correct": false
   }
  ]
 },
 {
  "id": "t13-11",
  "w": 13,
  "n": 11,
  "p": 195,
  "key": "C",
  "stem": "Which term best matches this description: Memory view based on variable-size logical units such as code, data, or stack?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ تقسيم منطقي إلى مقاطع مع إزاحات",
  "ex": "segmentation — Memory view based on variable-size logical units such as code, data, or stack",
  "exar": "تقسيم منطقي إلى مقاطع مع إزاحات",
  "type": "Term",
  "options": [
   {
    "text": "segment base",
    "correct": false
   },
   {
    "text": "load-time relocation",
    "correct": false
   },
   {
    "text": "segmentation",
    "correct": true
   },
   {
    "text": "compaction",
    "correct": false
   }
  ]
 },
 {
  "id": "t13-12",
  "w": 13,
  "n": 12,
  "p": 195,
  "key": "C",
  "stem": "Which statement best describes load-time binding?",
  "ar": "أي عبارة تصف مصطلح ⁦load-time binding⁩ بصورة أدق؟",
  "ex": "load-time binding — Binding delayed until the program is loaded into memory",
  "exar": "تحديد العناوين النهائية عند التحميل",
  "type": "Description",
  "options": [
   {
    "text": "IA-32 stage that can translate the linear address into a physical address",
    "correct": false
   },
   {
    "text": "IA-32 translation path in which segmentation forms a linear address that may then be paged",
    "correct": false
   },
   {
    "text": "Binding delayed until the program is loaded into memory",
    "correct": true
   },
   {
    "text": "The edition removed general segmentation coverage, so the syllabus topic is tied to §9.6.1.1",
    "correct": false
   }
  ]
 },
 {
  "id": "t13-13",
  "w": 13,
  "n": 13,
  "p": 195,
  "key": "B",
  "stem": "Which term best matches this description: IA-32 stage that can translate the linear address into a physical address?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ ترجمة العنوان الخطي إلى فيزيائي بعد التقسيم",
  "ex": "paging after segmentation — IA-32 stage that can translate the linear address into a physical address",
  "exar": "ترجمة العنوان الخطي إلى فيزيائي بعد التقسيم",
  "type": "Term",
  "options": [
   {
    "text": "run-time relocation",
    "correct": false
   },
   {
    "text": "paging after segmentation",
    "correct": true
   },
   {
    "text": "selector",
    "correct": false
   },
   {
    "text": "segmentation",
    "correct": false
   }
  ]
 },
 {
  "id": "t13-14",
  "w": 13,
  "n": 14,
  "p": 196,
  "key": "B",
  "stem": "Which statement best describes compaction?",
  "ar": "أي عبارة تصف مصطلح ⁦compaction⁩ بصورة أدق؟",
  "ex": "compaction — Movement of memory contents to combine scattered free holes into a larger block",
  "exar": "جمع الفجوات بنقل المناطق المشغولة",
  "type": "Description",
  "options": [
   {
    "text": "Dynamic binding performed while a process executes",
    "correct": false
   },
   {
    "text": "Movement of memory contents to combine scattered free holes into a larger block",
    "correct": true
   },
   {
    "text": "condition that permits absolute code to be generated during compilation",
    "correct": false
   },
   {
    "text": "Part of an IA-32 logical address used to identify a segment descriptor",
    "correct": false
   }
  ]
 },
 {
  "id": "t13-15",
  "w": 13,
  "n": 15,
  "p": 196,
  "key": "D",
  "stem": "Which term best matches this description: Displacement within the selected segment?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ موضع داخل الصفحة أو المقطع",
  "ex": "offset — Displacement within the selected segment",
  "exar": "موضع داخل الصفحة أو المقطع",
  "type": "Term",
  "options": [
   {
    "text": "load-time binding",
    "correct": false
   },
   {
    "text": "segment descriptor",
    "correct": false
   },
   {
    "text": "compile-time location knowledge",
    "correct": false
   },
   {
    "text": "offset",
    "correct": true
   }
  ]
 },
 {
  "id": "t13-16",
  "w": 13,
  "n": 16,
  "p": 196,
  "key": "D",
  "stem": "Which statement best describes physical address?",
  "ar": "أي عبارة تصف مصطلح ⁦physical address⁩ بصورة أدق؟",
  "ex": "physical address — Actual main-memory address",
  "exar": "عنوان فعلي يقدم للذاكرة",
  "type": "Description",
  "options": [
   {
    "text": "final fixed memory address after binding or relocation",
    "correct": false
   },
   {
    "text": "variable-size program unit such as code, data, or stack",
    "correct": false
   },
   {
    "text": "Binding performed when the final memory location is known at compilation",
    "correct": false
   },
   {
    "text": "Actual main-memory address",
    "correct": true
   }
  ]
 },
 {
  "id": "t13-17",
  "w": 13,
  "n": 17,
  "p": 196,
  "key": "A",
  "stem": "Which term best matches this description: Unused space within an allocated region?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ مساحة مهدرة داخل الوحدة المخصصة",
  "ex": "internal fragmentation — Unused space within an allocated region",
  "exar": "مساحة مهدرة داخل الوحدة المخصصة",
  "type": "Term",
  "options": [
   {
    "text": "internal fragmentation",
    "correct": true
   },
   {
    "text": "paging after segmentation",
    "correct": false
   },
   {
    "text": "physical address",
    "correct": false
   },
   {
    "text": "absolute address",
    "correct": false
   }
  ]
 },
 {
  "id": "t13-18",
  "w": 13,
  "n": 18,
  "p": 197,
  "key": "B",
  "stem": "Which statement best describes IA-32 segmentation?",
  "ar": "أي عبارة تصف مصطلح ⁦IA-32 segmentation⁩ بصورة أدق؟",
  "ex": "IA-32 segmentation — Architecture-specific segmentation mechanism retained in the 10th-edition memory chapter example",
  "exar": "اختيار واصف وفحص الإزاحة وتكوين عنوان خطي",
  "type": "Description",
  "options": [
   {
    "text": "Displacement within the selected segment",
    "correct": false
   },
   {
    "text": "Architecture-specific segmentation mechanism retained in the 10th-edition memory chapter example",
    "correct": true
   },
   {
    "text": "condition that permits absolute code to be generated during compilation",
    "correct": false
   },
   {
    "text": "Value constraining the valid size or range of a segment",
    "correct": false
   }
  ]
 },
 {
  "id": "t13-19",
  "w": 13,
  "n": 19,
  "p": 197,
  "key": "D",
  "stem": "Which term best matches this description: Starting linear address associated with a segment descriptor?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ عنوان بداية المقطع",
  "ex": "segment base — Starting linear address associated with a segment descriptor",
  "exar": "عنوان بداية المقطع",
  "type": "Term",
  "options": [
   {
    "text": "symbolic address",
    "correct": false
   },
   {
    "text": "segment selector field",
    "correct": false
   },
   {
    "text": "offset",
    "correct": false
   },
   {
    "text": "segment base",
    "correct": true
   }
  ]
 },
 {
  "id": "t13-20",
  "w": 13,
  "n": 20,
  "p": 197,
  "key": "C",
  "stem": "Which statement best describes segment limit?",
  "ar": "أي عبارة تصف مصطلح ⁦segment limit⁩ بصورة أدق؟",
  "ex": "segment limit — Value constraining the valid size or range of a segment",
  "exar": "حد الإزاحة المسموحة",
  "type": "Description",
  "options": [
   {
    "text": "Starting linear address associated with a segment descriptor",
    "correct": false
   },
   {
    "text": "Entry containing information such as a segment base and limit",
    "correct": false
   },
   {
    "text": "Value constraining the valid size or range of a segment",
    "correct": true
   },
   {
    "text": "Free space divided into scattered holes",
    "correct": false
   }
  ]
 },
 {
  "id": "t13-21",
  "w": 13,
  "n": 21,
  "p": 197,
  "key": "D",
  "stem": "Which term best matches this description: source-program address expressed using names or symbols before translation?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ عنوان يمثل باسم في الشيفرة",
  "ex": "symbolic address — source-program address expressed using names or symbols before translation",
  "exar": "عنوان يمثل باسم في الشيفرة",
  "type": "Term",
  "options": [
   {
    "text": "relocation",
    "correct": false
   },
   {
    "text": "segment descriptor",
    "correct": false
   },
   {
    "text": "segmentation-to-paging path",
    "correct": false
   },
   {
    "text": "symbolic address",
    "correct": true
   }
  ]
 },
 {
  "id": "t13-22",
  "w": 13,
  "n": 22,
  "p": 197,
  "key": "A",
  "stem": "Which statement best describes relocatable address?",
  "ar": "أي عبارة تصف مصطلح ⁦relocatable address⁩ بصورة أدق؟",
  "ex": "relocatable address — address expressed relative to a module so it can be adjusted when placed in memory",
  "exar": "عنوان يمكن تعديله عند اختيار الموقع",
  "type": "Description",
  "options": [
   {
    "text": "address expressed relative to a module so it can be adjusted when placed in memory",
    "correct": true
   },
   {
    "text": "Movement of memory contents to combine scattered free holes into a larger block",
    "correct": false
   },
   {
    "text": "Dynamic binding performed while a process executes",
    "correct": false
   },
   {
    "text": "Binding performed when the final memory location is known at compilation",
    "correct": false
   }
  ]
 },
 {
  "id": "t13-23",
  "w": 13,
  "n": 23,
  "p": 198,
  "key": "C",
  "stem": "Which term best matches this description: final fixed memory address after binding or relocation?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ عنوان نهائي ثابت",
  "ex": "absolute address — final fixed memory address after binding or relocation",
  "exar": "عنوان نهائي ثابت",
  "type": "Term",
  "options": [
   {
    "text": "internal fragmentation",
    "correct": false
   },
   {
    "text": "run-time relocation",
    "correct": false
   },
   {
    "text": "absolute address",
    "correct": true
   },
   {
    "text": "segment base",
    "correct": false
   }
  ]
 },
 {
  "id": "t13-24",
  "w": 13,
  "n": 24,
  "p": 198,
  "key": "A",
  "stem": "Which statement best describes compile-time location knowledge?",
  "ar": "أي عبارة تصف مصطلح ⁦compile-time location knowledge⁩ بصورة أدق؟",
  "ex": "compile-time location knowledge — condition that permits absolute code to be generated during compilation",
  "exar": "معرفة موقع البرنامج مسبقاً عند الترجمة",
  "type": "Description",
  "options": [
   {
    "text": "condition that permits absolute code to be generated during compilation",
    "correct": true
   },
   {
    "text": "variable-size program unit such as code, data, or stack",
    "correct": false
   },
   {
    "text": "Displacement within the selected segment",
    "correct": false
   },
   {
    "text": "IA-32 logical-address part used to choose a segment descriptor",
    "correct": false
   }
  ]
 },
 {
  "id": "t13-25",
  "w": 13,
  "n": 25,
  "p": 198,
  "key": "B",
  "stem": "Which term best matches this description: address adjustment performed when a relocatable program is loaded?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ تعديل العناوين بحسب الموقع المختار عند التحميل",
  "ex": "load-time relocation — address adjustment performed when a relocatable program is loaded",
  "exar": "تعديل العناوين بحسب الموقع المختار عند التحميل",
  "type": "Term",
  "options": [
   {
    "text": "IA-32 segmentation",
    "correct": false
   },
   {
    "text": "load-time relocation",
    "correct": true
   },
   {
    "text": "execution-time binding",
    "correct": false
   },
   {
    "text": "selector",
    "correct": false
   }
  ]
 },
 {
  "id": "t13-26",
  "w": 13,
  "n": 26,
  "p": 198,
  "key": "C",
  "stem": "Which statement best describes run-time relocation?",
  "ar": "أي عبارة تصف مصطلح ⁦run-time relocation⁩ بصورة أدق؟",
  "ex": "run-time relocation — dynamic translation that allows a process to move during execution",
  "exar": "نقل العناوين ديناميكياً أثناء التنفيذ",
  "type": "Description",
  "options": [
   {
    "text": "Memory view based on variable-size logical units such as code, data, or stack",
    "correct": false
   },
   {
    "text": "Starting linear address associated with a segment descriptor",
    "correct": false
   },
   {
    "text": "dynamic translation that allows a process to move during execution",
    "correct": true
   },
   {
    "text": "address adjustment performed when a relocatable program is loaded",
    "correct": false
   }
  ]
 },
 {
  "id": "t13-27",
  "w": 13,
  "n": 27,
  "p": 199,
  "key": "B",
  "stem": "Which term best matches this description: variable-size program unit such as code, data, or stack?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ جزء منطقي من البرنامج",
  "ex": "segment logical unit — variable-size program unit such as code, data, or stack",
  "exar": "جزء منطقي من البرنامج",
  "type": "Term",
  "options": [
   {
    "text": "internal fragmentation",
    "correct": false
   },
   {
    "text": "segment logical unit",
    "correct": true
   },
   {
    "text": "selector",
    "correct": false
   },
   {
    "text": "segmentation",
    "correct": false
   }
  ]
 },
 {
  "id": "t13-28",
  "w": 13,
  "n": 28,
  "p": 199,
  "key": "A",
  "stem": "Which statement best describes segment selector field?",
  "ar": "أي عبارة تصف مصطلح ⁦segment selector field⁩ بصورة أدق؟",
  "ex": "segment selector field — IA-32 logical-address part used to choose a segment descriptor",
  "exar": "حقل يحدد مدخل الواصف",
  "type": "Description",
  "options": [
   {
    "text": "IA-32 logical-address part used to choose a segment descriptor",
    "correct": true
   },
   {
    "text": "final fixed memory address after binding or relocation",
    "correct": false
   },
   {
    "text": "Association of program instructions and data with memory addresses",
    "correct": false
   },
   {
    "text": "Architecture-specific segmentation mechanism retained in the 10th-edition memory chapter example",
    "correct": false
   }
  ]
 },
 {
  "id": "t13-29",
  "w": 13,
  "n": 29,
  "p": 199,
  "key": "A",
  "stem": "Which term best matches this description: IA-32 logical-address displacement within the selected segment?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ حقل يحدد موضعاً داخل المقطع",
  "ex": "segment offset field — IA-32 logical-address displacement within the selected segment",
  "exar": "حقل يحدد موضعاً داخل المقطع",
  "type": "Term",
  "options": [
   {
    "text": "segment offset field",
    "correct": true
   },
   {
    "text": "load-time binding",
    "correct": false
   },
   {
    "text": "compaction",
    "correct": false
   },
   {
    "text": "linear address",
    "correct": false
   }
  ]
 },
 {
  "id": "t13-30",
  "w": 13,
  "n": 30,
  "p": 199,
  "key": "B",
  "stem": "Which statement best describes segmentation-to-paging path?",
  "ar": "أي عبارة تصف مصطلح ⁦segmentation-to-paging path⁩ بصورة أدق؟",
  "ex": "segmentation-to-paging path — IA-32 translation path in which segmentation forms a linear address that may then be paged",
  "exar": "إنتاج عنوان خطي بالتقسيم ثم ترجمته بالصفحات",
  "type": "Description",
  "options": [
   {
    "text": "Architecture-specific segmentation mechanism retained in the 10th-edition memory chapter example",
    "correct": false
   },
   {
    "text": "IA-32 translation path in which segmentation forms a linear address that may then be paged",
    "correct": true
   },
   {
    "text": "Actual main-memory address",
    "correct": false
   },
   {
    "text": "address expressed relative to a module so it can be adjusted when placed in memory",
    "correct": false
   }
  ]
 },
 {
  "id": "t14-1",
  "w": 14,
  "n": 1,
  "p": 208,
  "key": "B",
  "stem": "Which term best matches this description: Coordination of concurrent activities that access shared data or resources?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ تنسيق وصول العمليات إلى البيانات المشتركة",
  "ex": "process synchronization — Coordination of concurrent activities that access shared data or resources",
  "exar": "تنسيق وصول العمليات إلى البيانات المشتركة",
  "type": "Term",
  "options": [
   {
    "text": "bounded waiting",
    "correct": false
   },
   {
    "text": "process synchronization",
    "correct": true
   },
   {
    "text": "counting semaphore",
    "correct": false
   },
   {
    "text": "semaphore",
    "correct": false
   }
  ]
 },
 {
  "id": "t14-2",
  "w": 14,
  "n": 2,
  "p": 208,
  "key": "C",
  "stem": "Which statement best describes spinlock?",
  "ar": "أي عبارة تصف مصطلح ⁦spinlock⁩ بصورة أدق؟",
  "ex": "spinlock — Lock for which a waiting thread repeatedly tests while busy waiting",
  "exar": "قفل يعيد الفحص أثناء الانتظار",
  "type": "Description",
  "options": [
   {
    "text": "Atomic instruction that conditionally updates a value when it matches an expected value",
    "correct": false
   },
   {
    "text": "Requirement that there be a bound on how many times others may enter after a process requests entry",
    "correct": false
   },
   {
    "text": "Lock for which a waiting thread repeatedly tests while busy waiting",
    "correct": true
   },
   {
    "text": "operation performed before entering a protected critical section",
    "correct": false
   }
  ]
 },
 {
  "id": "t14-3",
  "w": 14,
  "n": 3,
  "p": 208,
  "key": "C",
  "stem": "Which term best matches this description: Requirement that selection of the next critical-section entrant not be postponed unnecessarily?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ حسم اختيار الداخل عند خلو القسم دون تأجيل دائم",
  "ex": "progress — Requirement that selection of the next critical-section entrant not be postponed unnecessarily",
  "exar": "حسم اختيار الداخل عند خلو القسم دون تأجيل دائم",
  "type": "Term",
  "options": [
   {
    "text": "semaphore",
    "correct": false
   },
   {
    "text": "race condition",
    "correct": false
   },
   {
    "text": "progress",
    "correct": true
   },
   {
    "text": "process synchronization",
    "correct": false
   }
  ]
 },
 {
  "id": "t14-4",
  "w": 14,
  "n": 4,
  "p": 208,
  "key": "A",
  "stem": "Which statement best describes turn variable?",
  "ar": "أي عبارة تصف مصطلح ⁦turn variable⁩ بصورة أدق؟",
  "ex": "turn variable — Peterson-solution variable used to indicate which process should be favored when both want entry",
  "exar": "متغير يحدد من له الدور",
  "type": "Description",
  "options": [
   {
    "text": "Peterson-solution variable used to indicate which process should be favored when both want entry",
    "correct": true
   },
   {
    "text": "operation performed before entering a protected critical section",
    "correct": false
   },
   {
    "text": "Semaphore whose value can represent multiple available instances of a resource",
    "correct": false
   },
   {
    "text": "atomic semaphore operation that increments the value and can make a waiting activity eligible to proceed",
    "correct": false
   }
  ]
 },
 {
  "id": "t14-5",
  "w": 14,
  "n": 5,
  "p": 209,
  "key": "D",
  "stem": "Which term best matches this description: Peterson-solution variable indicating that a process wants to enter its critical section?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ علم يبين رغبة عملية بالدخول",
  "ex": "intent flag — Peterson-solution variable indicating that a process wants to enter its critical section",
  "exar": "علم يبين رغبة عملية بالدخول",
  "type": "Term",
  "options": [
   {
    "text": "two-process mutual exclusion",
    "correct": false
   },
   {
    "text": "remainder section",
    "correct": false
   },
   {
    "text": "mutex lock",
    "correct": false
   },
   {
    "text": "intent flag",
    "correct": true
   }
  ]
 },
 {
  "id": "t14-6",
  "w": 14,
  "n": 6,
  "p": 209,
  "key": "D",
  "stem": "Which statement best describes bounded waiting?",
  "ar": "أي عبارة تصف مصطلح ⁦bounded waiting⁩ بصورة أدق؟",
  "ex": "bounded waiting — Requirement that there be a bound on how many times others may enter after a process requests entry",
  "exar": "وجود حد لعدد مرات دخول الآخرين بعد تقديم الطلب",
  "type": "Description",
  "options": [
   {
    "text": "Peterson-solution variable used to indicate which process should be favored when both want entry",
    "correct": false
   },
   {
    "text": "semaphore restricted to two logical states and usable for mutual exclusion",
    "correct": false
   },
   {
    "text": "Operation that appears indivisible with respect to concurrent execution",
    "correct": false
   },
   {
    "text": "Requirement that there be a bound on how many times others may enter after a process requests entry",
    "correct": true
   }
  ]
 },
 {
  "id": "t14-7",
  "w": 14,
  "n": 7,
  "p": 209,
  "key": "B",
  "stem": "Which term best matches this description: Code that requests permission to enter a critical section?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ شيفرة تطلب إذن دخول القسم الحرج",
  "ex": "entry section — Code that requests permission to enter a critical section",
  "exar": "شيفرة تطلب إذن دخول القسم الحرج",
  "type": "Term",
  "options": [
   {
    "text": "critical section",
    "correct": false
   },
   {
    "text": "entry section",
    "correct": true
   },
   {
    "text": "binary semaphore",
    "correct": false
   },
   {
    "text": "shared-data consistency",
    "correct": false
   }
  ]
 },
 {
  "id": "t14-8",
  "w": 14,
  "n": 8,
  "p": 209,
  "key": "D",
  "stem": "Which statement best describes race condition?",
  "ar": "أي عبارة تصف مصطلح ⁦race condition⁩ بصورة أدق؟",
  "ex": "race condition — Situation in which the result depends on the timing or order of concurrent execution",
  "exar": "اعتماد النتيجة على ترتيب تداخل التنفيذ",
  "type": "Description",
  "options": [
   {
    "text": "Mutual-exclusion lock acquired before and released after a critical section",
    "correct": false
   },
   {
    "text": "Classic two-process software solution illustrating critical-section correctness",
    "correct": false
   },
   {
    "text": "operation performed before entering a protected critical section",
    "correct": false
   },
   {
    "text": "Situation in which the result depends on the timing or order of concurrent execution",
    "correct": true
   }
  ]
 },
 {
  "id": "t14-9",
  "w": 14,
  "n": 9,
  "p": 210,
  "key": "C",
  "stem": "Which term best matches this description: Classic two-process software solution illustrating critical-section correctness?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ حل لعمليتين بعلمين ومتغير للدور",
  "ex": "Peterson's solution — Classic two-process software solution illustrating critical-section correctness",
  "exar": "حل لعمليتين بعلمين ومتغير للدور",
  "type": "Term",
  "options": [
   {
    "text": "intent flag",
    "correct": false
   },
   {
    "text": "progress",
    "correct": false
   },
   {
    "text": "Peterson's solution",
    "correct": true
   },
   {
    "text": "bounded waiting",
    "correct": false
   }
  ]
 },
 {
  "id": "t14-10",
  "w": 14,
  "n": 10,
  "p": 210,
  "key": "D",
  "stem": "Which statement best describes mutual exclusion?",
  "ar": "أي عبارة تصف مصطلح ⁦mutual exclusion⁩ بصورة أدق؟",
  "ex": "mutual exclusion — Requirement that at most one relevant process be in its critical section at a time",
  "exar": "السماح لعملية واحدة فقط بالدخول في الوقت نفسه",
  "type": "Description",
  "options": [
   {
    "text": "Portion of a process outside the entry, critical, and exit sections",
    "correct": false
   },
   {
    "text": "problem of designing a protocol for processes that share data so their critical sections execute correctly",
    "correct": false
   },
   {
    "text": "Situation in which the result depends on the timing or order of concurrent execution",
    "correct": false
   },
   {
    "text": "Requirement that at most one relevant process be in its critical section at a time",
    "correct": true
   }
  ]
 },
 {
  "id": "t14-11",
  "w": 14,
  "n": 11,
  "p": 210,
  "key": "A",
  "stem": "Which term best matches this description: Code region in which a process or thread accesses shared data that must be protected?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ شيفرة تتعامل مع بيانات مشتركة تحتاج حماية",
  "ex": "critical section — Code region in which a process or thread accesses shared data that must be protected",
  "exar": "شيفرة تتعامل مع بيانات مشتركة تحتاج حماية",
  "type": "Term",
  "options": [
   {
    "text": "critical section",
    "correct": true
   },
   {
    "text": "process synchronization",
    "correct": false
   },
   {
    "text": "counting semaphore",
    "correct": false
   },
   {
    "text": "semaphore",
    "correct": false
   }
  ]
 },
 {
  "id": "t14-12",
  "w": 14,
  "n": 12,
  "p": 210,
  "key": "A",
  "stem": "Which statement best describes test-and-set?",
  "ar": "أي عبارة تصف مصطلح ⁦test-and-set⁩ بصورة أدق؟",
  "ex": "test-and-set — Atomic hardware instruction usable as a synchronization primitive",
  "exar": "فحص قيمة وتعديلها كعملية واحدة",
  "type": "Description",
  "options": [
   {
    "text": "Atomic hardware instruction usable as a synchronization primitive",
    "correct": true
   },
   {
    "text": "Atomic instruction that conditionally updates a value when it matches an expected value",
    "correct": false
   },
   {
    "text": "goal of ensuring concurrent accesses do not produce timing-dependent incorrect results",
    "correct": false
   },
   {
    "text": "Portion of a process outside the entry, critical, and exit sections",
    "correct": false
   }
  ]
 },
 {
  "id": "t14-13",
  "w": 14,
  "n": 13,
  "p": 211,
  "key": "B",
  "stem": "Which term best matches this description: Semaphore whose value can represent multiple available instances of a resource?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ عداد يمثل عدة نسخ متاحة من مورد",
  "ex": "counting semaphore — Semaphore whose value can represent multiple available instances of a resource",
  "exar": "عداد يمثل عدة نسخ متاحة من مورد",
  "type": "Term",
  "options": [
   {
    "text": "semaphore wait",
    "correct": false
   },
   {
    "text": "counting semaphore",
    "correct": true
   },
   {
    "text": "binary semaphore",
    "correct": false
   },
   {
    "text": "turn variable",
    "correct": false
   }
  ]
 },
 {
  "id": "t14-14",
  "w": 14,
  "n": 14,
  "p": 211,
  "key": "C",
  "stem": "Which statement best describes memory barrier?",
  "ar": "أي عبارة تصف مصطلح ⁦memory barrier⁩ بصورة أدق؟",
  "ex": "memory barrier — Hardware/architectural mechanism used to enforce ordering of memory operations",
  "exar": "فرض ترتيب ظهور عمليات الذاكرة",
  "type": "Description",
  "options": [
   {
    "text": "Lock for which a waiting thread repeatedly tests while busy waiting",
    "correct": false
   },
   {
    "text": "goal of ensuring concurrent accesses do not produce timing-dependent incorrect results",
    "correct": false
   },
   {
    "text": "Hardware/architectural mechanism used to enforce ordering of memory operations",
    "correct": true
   },
   {
    "text": "Code that releases permission after leaving a critical section",
    "correct": false
   }
  ]
 },
 {
  "id": "t14-15",
  "w": 14,
  "n": 15,
  "p": 211,
  "key": "A",
  "stem": "Which term best matches this description: Integer synchronization abstraction manipulated through atomic wait and signal operations?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ متغير مزامنة صحيح يستعمل الانتظار والإشارة",
  "ex": "semaphore — Integer synchronization abstraction manipulated through atomic wait and signal operations",
  "exar": "متغير مزامنة صحيح يستعمل الانتظار والإشارة",
  "type": "Term",
  "options": [
   {
    "text": "semaphore",
    "correct": true
   },
   {
    "text": "race condition",
    "correct": false
   },
   {
    "text": "intent flag",
    "correct": false
   },
   {
    "text": "shared-data consistency",
    "correct": false
   }
  ]
 },
 {
  "id": "t14-16",
  "w": 14,
  "n": 16,
  "p": 211,
  "key": "B",
  "stem": "Which statement best describes atomic operation?",
  "ar": "أي عبارة تصف مصطلح ⁦atomic operation⁩ بصورة أدق؟",
  "ex": "atomic operation — Operation that appears indivisible with respect to concurrent execution",
  "exar": "عملية غير قابلة للتجزئة",
  "type": "Description",
  "options": [
   {
    "text": "Situation in which the result depends on the timing or order of concurrent execution",
    "correct": false
   },
   {
    "text": "Operation that appears indivisible with respect to concurrent execution",
    "correct": true
   },
   {
    "text": "setting illustrated by Peterson solution for two cooperating processes",
    "correct": false
   },
   {
    "text": "Semaphore whose value can represent multiple available instances of a resource",
    "correct": false
   }
  ]
 },
 {
  "id": "t14-17",
  "w": 14,
  "n": 17,
  "p": 211,
  "key": "B",
  "stem": "Which term best matches this description: Code that releases permission after leaving a critical section?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ شيفرة تحرر حق الدخول",
  "ex": "exit section — Code that releases permission after leaving a critical section",
  "exar": "شيفرة تحرر حق الدخول",
  "type": "Term",
  "options": [
   {
    "text": "atomic operation",
    "correct": false
   },
   {
    "text": "exit section",
    "correct": true
   },
   {
    "text": "lock release",
    "correct": false
   },
   {
    "text": "mutex lock",
    "correct": false
   }
  ]
 },
 {
  "id": "t14-18",
  "w": 14,
  "n": 18,
  "p": 212,
  "key": "C",
  "stem": "Which statement best describes remainder section?",
  "ar": "أي عبارة تصف مصطلح ⁦remainder section⁩ بصورة أدق؟",
  "ex": "remainder section — Portion of a process outside the entry, critical, and exit sections",
  "exar": "بقية الشيفرة خارج الدخول والحرج والخروج",
  "type": "Description",
  "options": [
   {
    "text": "Coordination of concurrent activities that access shared data or resources",
    "correct": false
   },
   {
    "text": "Lock for which a waiting thread repeatedly tests while busy waiting",
    "correct": false
   },
   {
    "text": "Portion of a process outside the entry, critical, and exit sections",
    "correct": true
   },
   {
    "text": "Peterson-solution variable used to indicate which process should be favored when both want entry",
    "correct": false
   }
  ]
 },
 {
  "id": "t14-19",
  "w": 14,
  "n": 19,
  "p": 212,
  "key": "C",
  "stem": "Which term best matches this description: Atomic instruction that conditionally updates a value when it matches an expected value?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ مقارنة قيمة وتغييرها عند التطابق بصورة ذرية",
  "ex": "compare-and-swap — Atomic instruction that conditionally updates a value when it matches an expected value",
  "exar": "مقارنة قيمة وتغييرها عند التطابق بصورة ذرية",
  "type": "Term",
  "options": [
   {
    "text": "test-and-set",
    "correct": false
   },
   {
    "text": "semaphore",
    "correct": false
   },
   {
    "text": "compare-and-swap",
    "correct": true
   },
   {
    "text": "Peterson's solution",
    "correct": false
   }
  ]
 },
 {
  "id": "t14-20",
  "w": 14,
  "n": 20,
  "p": 212,
  "key": "B",
  "stem": "Which statement best describes mutex lock?",
  "ar": "أي عبارة تصف مصطلح ⁦mutex lock⁩ بصورة أدق؟",
  "ex": "mutex lock — Mutual-exclusion lock acquired before and released after a critical section",
  "exar": "قفل يكتسبه مالك واحد ثم يحرره",
  "type": "Description",
  "options": [
   {
    "text": "Atomic hardware instruction usable as a synchronization primitive",
    "correct": false
   },
   {
    "text": "Mutual-exclusion lock acquired before and released after a critical section",
    "correct": true
   },
   {
    "text": "semaphore restricted to two logical states and usable for mutual exclusion",
    "correct": false
   },
   {
    "text": "Lock for which a waiting thread repeatedly tests while busy waiting",
    "correct": false
   }
  ]
 },
 {
  "id": "t14-21",
  "w": 14,
  "n": 21,
  "p": 212,
  "key": "C",
  "stem": "Which term best matches this description: problem of designing a protocol for processes that share data so their critical sections execute correctly?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ تصميم بروتوكول يحقق الاستبعاد والتقدم والانتظار المحدود",
  "ex": "critical-section problem — problem of designing a protocol for processes that share data so their critical sections execute correctly",
  "exar": "تصميم بروتوكول يحقق الاستبعاد والتقدم والانتظار المحدود",
  "type": "Term",
  "options": [
   {
    "text": "race condition",
    "correct": false
   },
   {
    "text": "test-and-set",
    "correct": false
   },
   {
    "text": "critical-section problem",
    "correct": true
   },
   {
    "text": "atomic operation",
    "correct": false
   }
  ]
 },
 {
  "id": "t14-22",
  "w": 14,
  "n": 22,
  "p": 213,
  "key": "B",
  "stem": "Which statement best describes two-process mutual exclusion?",
  "ar": "أي عبارة تصف مصطلح ⁦two-process mutual exclusion⁩ بصورة أدق؟",
  "ex": "two-process mutual exclusion — setting illustrated by Peterson solution for two cooperating processes",
  "exar": "منع عمليتين من دخول القسم معاً",
  "type": "Description",
  "options": [
   {
    "text": "Operation that appears indivisible with respect to concurrent execution",
    "correct": false
   },
   {
    "text": "setting illustrated by Peterson solution for two cooperating processes",
    "correct": true
   },
   {
    "text": "atomic instructions and memory-ordering mechanisms used to implement synchronization",
    "correct": false
   },
   {
    "text": "operation performed after leaving a protected critical section",
    "correct": false
   }
  ]
 },
 {
  "id": "t14-23",
  "w": 14,
  "n": 23,
  "p": 213,
  "key": "D",
  "stem": "Which term best matches this description: repeated checking of a condition while consuming CPU cycles?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ تكرار الفحص بدلاً من النوم",
  "ex": "busy waiting — repeated checking of a condition while consuming CPU cycles",
  "exar": "تكرار الفحص بدلاً من النوم",
  "type": "Term",
  "options": [
   {
    "text": "semaphore wait",
    "correct": false
   },
   {
    "text": "remainder section",
    "correct": false
   },
   {
    "text": "lock acquisition",
    "correct": false
   },
   {
    "text": "busy waiting",
    "correct": true
   }
  ]
 },
 {
  "id": "t14-24",
  "w": 14,
  "n": 24,
  "p": 213,
  "key": "A",
  "stem": "Which statement best describes lock acquisition?",
  "ar": "أي عبارة تصف مصطلح ⁦lock acquisition⁩ بصورة أدق؟",
  "ex": "lock acquisition — operation performed before entering a protected critical section",
  "exar": "الحصول على القفل قبل الدخول",
  "type": "Description",
  "options": [
   {
    "text": "operation performed before entering a protected critical section",
    "correct": true
   },
   {
    "text": "Requirement that at most one relevant process be in its critical section at a time",
    "correct": false
   },
   {
    "text": "Situation in which the result depends on the timing or order of concurrent execution",
    "correct": false
   },
   {
    "text": "Requirement that selection of the next critical-section entrant not be postponed unnecessarily",
    "correct": false
   }
  ]
 },
 {
  "id": "t14-25",
  "w": 14,
  "n": 25,
  "p": 213,
  "key": "A",
  "stem": "Which term best matches this description: operation performed after leaving a protected critical section?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ تحرير القفل بعد الخروج",
  "ex": "lock release — operation performed after leaving a protected critical section",
  "exar": "تحرير القفل بعد الخروج",
  "type": "Term",
  "options": [
   {
    "text": "lock release",
    "correct": true
   },
   {
    "text": "critical-section problem",
    "correct": false
   },
   {
    "text": "binary semaphore",
    "correct": false
   },
   {
    "text": "semaphore",
    "correct": false
   }
  ]
 },
 {
  "id": "t14-26",
  "w": 14,
  "n": 26,
  "p": 213,
  "key": "D",
  "stem": "Which statement best describes semaphore wait?",
  "ar": "أي عبارة تصف مصطلح ⁦semaphore wait⁩ بصورة أدق؟",
  "ex": "semaphore wait — atomic semaphore operation that may decrement the value and block or delay a caller when access is unavailable",
  "exar": "طلب وحدة متاحة أو الانتظار",
  "type": "Description",
  "options": [
   {
    "text": "Situation in which the result depends on the timing or order of concurrent execution",
    "correct": false
   },
   {
    "text": "Peterson-solution variable indicating that a process wants to enter its critical section",
    "correct": false
   },
   {
    "text": "Requirement that selection of the next critical-section entrant not be postponed unnecessarily",
    "correct": false
   },
   {
    "text": "atomic semaphore operation that may decrement the value and block or delay a caller when access is unavailable",
    "correct": true
   }
  ]
 },
 {
  "id": "t14-27",
  "w": 14,
  "n": 27,
  "p": 214,
  "key": "A",
  "stem": "Which term best matches this description: atomic semaphore operation that increments the value and can make a waiting activity eligible to proceed?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ إرجاع وحدة أو إيقاظ منتظر",
  "ex": "semaphore signal — atomic semaphore operation that increments the value and can make a waiting activity eligible to proceed",
  "exar": "إرجاع وحدة أو إيقاظ منتظر",
  "type": "Term",
  "options": [
   {
    "text": "semaphore signal",
    "correct": true
   },
   {
    "text": "bounded waiting",
    "correct": false
   },
   {
    "text": "entry section",
    "correct": false
   },
   {
    "text": "critical-section problem",
    "correct": false
   }
  ]
 },
 {
  "id": "t14-28",
  "w": 14,
  "n": 28,
  "p": 214,
  "key": "A",
  "stem": "Which statement best describes binary semaphore?",
  "ar": "أي عبارة تصف مصطلح ⁦binary semaphore⁩ بصورة أدق؟",
  "ex": "binary semaphore — semaphore restricted to two logical states and usable for mutual exclusion",
  "exar": "سمافور بحالتين صفر وواحد",
  "type": "Description",
  "options": [
   {
    "text": "semaphore restricted to two logical states and usable for mutual exclusion",
    "correct": true
   },
   {
    "text": "Portion of a process outside the entry, critical, and exit sections",
    "correct": false
   },
   {
    "text": "Peterson-solution variable indicating that a process wants to enter its critical section",
    "correct": false
   },
   {
    "text": "Hardware/architectural mechanism used to enforce ordering of memory operations",
    "correct": false
   }
  ]
 },
 {
  "id": "t14-29",
  "w": 14,
  "n": 29,
  "p": 214,
  "key": "B",
  "stem": "Which term best matches this description: atomic instructions and memory-ordering mechanisms used to implement synchronization?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ تعليمات ذرية وحواجز لترتيب الذاكرة",
  "ex": "hardware synchronization support — atomic instructions and memory-ordering mechanisms used to implement synchronization",
  "exar": "تعليمات ذرية وحواجز لترتيب الذاكرة",
  "type": "Term",
  "options": [
   {
    "text": "semaphore",
    "correct": false
   },
   {
    "text": "hardware synchronization support",
    "correct": true
   },
   {
    "text": "intent flag",
    "correct": false
   },
   {
    "text": "turn variable",
    "correct": false
   }
  ]
 },
 {
  "id": "t14-30",
  "w": 14,
  "n": 30,
  "p": 214,
  "key": "D",
  "stem": "Which statement best describes shared-data consistency?",
  "ar": "أي عبارة تصف مصطلح ⁦shared-data consistency⁩ بصورة أدق؟",
  "ex": "shared-data consistency — goal of ensuring concurrent accesses do not produce timing-dependent incorrect results",
  "exar": "الحفاظ على صحة البيانات مع التحديثات المتزامنة",
  "type": "Description",
  "options": [
   {
    "text": "operation performed before entering a protected critical section",
    "correct": false
   },
   {
    "text": "Code that releases permission after leaving a critical section",
    "correct": false
   },
   {
    "text": "Mutual-exclusion lock acquired before and released after a critical section",
    "correct": false
   },
   {
    "text": "goal of ensuring concurrent accesses do not produce timing-dependent incorrect results",
    "correct": true
   }
  ]
 },
 {
  "id": "t15-1",
  "w": 15,
  "n": 1,
  "p": 224,
  "key": "A",
  "stem": "For review, which term best matches this description: Keeping several processes available so the CPU can run another when one waits for I/O?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ إبقاء عدة عمليات متاحة لتعمل إحداها عند انتظار الأخرى للإدخال والإخراج",
  "ex": "multiprogramming — Keeping several processes available so the CPU can run another when one waits for I/O",
  "exar": "إبقاء عدة عمليات متاحة لتعمل إحداها عند انتظار الأخرى للإدخال والإخراج",
  "type": "Term",
  "options": [
   {
    "text": "multiprogramming",
    "correct": true
   },
   {
    "text": "system operation service",
    "correct": false
   },
   {
    "text": "command interpreter",
    "correct": false
   },
   {
    "text": "memory protection",
    "correct": false
   }
  ]
 },
 {
  "id": "t15-2",
  "w": 15,
  "n": 2,
  "p": 224,
  "key": "B",
  "stem": "For review, which statement best describes computer system?",
  "ar": "أي عبارة تصف مصطلح ⁦computer system⁩ بصورة أدق؟",
  "ex": "computer system — The combination of hardware, operating system, application programs, and users",
  "exar": "منظومة تضم العتاد والنظام والتطبيقات والمستخدمين",
  "type": "Description",
  "options": [
   {
    "text": "assignment of main-memory space among processes",
    "correct": false
   },
   {
    "text": "The combination of hardware, operating system, application programs, and users",
    "correct": true
   },
   {
    "text": "Policy such as aging that prevents permanent neglect of waiting processes",
    "correct": false
   },
   {
    "text": "property that FCFS results can change substantially when process order changes",
    "correct": false
   }
  ]
 },
 {
  "id": "t15-3",
  "w": 15,
  "n": 3,
  "p": 224,
  "key": "B",
  "stem": "For review, which term best matches this description: use of a hardware timer to ensure the OS can regain CPU control?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ استعمال المؤقت لضمان استعادة المعالج",
  "ex": "timer-based protection — use of a hardware timer to ensure the OS can regain CPU control",
  "exar": "استعمال المؤقت لضمان استعادة المعالج",
  "type": "Term",
  "options": [
   {
    "text": "quantum expiration",
    "correct": false
   },
   {
    "text": "timer-based protection",
    "correct": true
   },
   {
    "text": "system operation service",
    "correct": false
   },
   {
    "text": "shared-data consistency",
    "correct": false
   }
  ]
 },
 {
  "id": "t15-4",
  "w": 15,
  "n": 4,
  "p": 224,
  "key": "D",
  "stem": "For review, which statement best describes loadable kernel module?",
  "ar": "أي عبارة تصف مصطلح ⁦loadable kernel module⁩ بصورة أدق؟",
  "ex": "loadable kernel module — Kernel component that can be dynamically added or removed",
  "exar": "مكوّن يضاف للنواة ويزال أثناء التشغيل",
  "type": "Description",
  "options": [
   {
    "text": "condition under which SJF achieves minimum average waiting time for a ready set",
    "correct": false
   },
   {
    "text": "Program that accepts user commands and arranges for their execution",
    "correct": false
   },
   {
    "text": "The combination of hardware, operating system, application programs, and users",
    "correct": false
   },
   {
    "text": "Kernel component that can be dynamically added or removed",
    "correct": true
   }
  ]
 },
 {
  "id": "t15-5",
  "w": 15,
  "n": 5,
  "p": 225,
  "key": "A",
  "stem": "For review, which term best matches this description: Privileged address space in which kernel components execute?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ منطقة تنفيذ شيفرة النظام ذات الامتيازات",
  "ex": "kernel space — Privileged address space in which kernel components execute",
  "exar": "منطقة تنفيذ شيفرة النظام ذات الامتيازات",
  "type": "Term",
  "options": [
   {
    "text": "kernel space",
    "correct": true
   },
   {
    "text": "minimize",
    "correct": false
   },
   {
    "text": "CPU scheduler",
    "correct": false
   },
   {
    "text": "computer system",
    "correct": false
   }
  ]
 },
 {
  "id": "t15-6",
  "w": 15,
  "n": 6,
  "p": 225,
  "key": "C",
  "stem": "For review, which statement best describes command interpreter?",
  "ar": "أي عبارة تصف مصطلح ⁦command interpreter⁩ بصورة أدق؟",
  "ex": "command interpreter — Program that accepts user commands and arranges for their execution",
  "exar": "استقبال الأوامر النصية وتنفيذها",
  "type": "Description",
  "options": [
   {
    "text": "Event occurring when a process uses its whole time quantum without finishing",
    "correct": false
   },
   {
    "text": "Peterson-solution variable indicating that a process wants to enter its critical section",
    "correct": false
   },
   {
    "text": "Program that accepts user commands and arranges for their execution",
    "correct": true
   },
   {
    "text": "OS component that selects a process from the ready queue",
    "correct": false
   }
  ]
 },
 {
  "id": "t15-7",
  "w": 15,
  "n": 7,
  "p": 225,
  "key": "C",
  "stem": "For review, which term best matches this description: Service primarily supporting efficient, safe management of the computer system?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ خدمة تدعم تشغيل النظام بكفاءة وأمان",
  "ex": "system operation service — Service primarily supporting efficient, safe management of the computer system",
  "exar": "خدمة تدعم تشغيل النظام بكفاءة وأمان",
  "type": "Term",
  "options": [
   {
    "text": "remainder section",
    "correct": false
   },
   {
    "text": "dispatch overhead",
    "correct": false
   },
   {
    "text": "system operation service",
    "correct": true
   },
   {
    "text": "command interpreter",
    "correct": false
   }
  ]
 },
 {
  "id": "t15-8",
  "w": 15,
  "n": 8,
  "p": 225,
  "key": "B",
  "stem": "For review, which statement best describes memory resource allocation?",
  "ar": "أي عبارة تصف مصطلح ⁦memory resource allocation⁩ بصورة أدق؟",
  "ex": "memory resource allocation — assignment of main-memory space among processes",
  "exar": "توزيع مساحة الذاكرة بين البرامج",
  "type": "Description",
  "options": [
   {
    "text": "hardware-and-OS control that prevents a process from accessing memory outside its legal range",
    "correct": false
   },
   {
    "text": "assignment of main-memory space among processes",
    "correct": true
   },
   {
    "text": "Privileged address space in which kernel components execute",
    "correct": false
   },
   {
    "text": "Period during which a process executes instructions on the CPU",
    "correct": false
   }
  ]
 },
 {
  "id": "t15-9",
  "w": 15,
  "n": 9,
  "p": 226,
  "key": "C",
  "stem": "For review, which term best matches this description: Program that translates source code into object code?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ تحويل الشيفرة المصدرية إلى شيفرة كائنية",
  "ex": "compiler — Program that translates source code into object code",
  "exar": "تحويل الشيفرة المصدرية إلى شيفرة كائنية",
  "type": "Term",
  "options": [
   {
    "text": "quantum-completion case",
    "correct": false
   },
   {
    "text": "minimize",
    "correct": false
   },
   {
    "text": "compiler",
    "correct": true
   },
   {
    "text": "CPU burst",
    "correct": false
   }
  ]
 },
 {
  "id": "t15-10",
  "w": 15,
  "n": 10,
  "p": 226,
  "key": "C",
  "stem": "For review, which statement best describes run-time support?",
  "ar": "أي عبارة تصف مصطلح ⁦run-time support⁩ بصورة أدق؟",
  "ex": "run-time support — library or execution support that helps arrange a program request for a system call",
  "exar": "مكتبة تهيئ الطلب أثناء التشغيل وتعيد النتيجة",
  "type": "Description",
  "options": [
   {
    "text": "property that FCFS results can change substantially when process order changes",
    "correct": false
   },
   {
    "text": "hardware-and-OS control that prevents a process from accessing memory outside its legal range",
    "correct": false
   },
   {
    "text": "library or execution support that helps arrange a program request for a system call",
    "correct": true
   },
   {
    "text": "Position within a page that is preserved during page-to-frame translation",
    "correct": false
   }
  ]
 },
 {
  "id": "t15-11",
  "w": 15,
  "n": 11,
  "p": 226,
  "key": "A",
  "stem": "For review, which term best matches this description: Period during which a process executes instructions on the CPU?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ فترة ينفذ فيها المعالج تعليمات عملية",
  "ex": "CPU burst — Period during which a process executes instructions on the CPU",
  "exar": "فترة ينفذ فيها المعالج تعليمات عملية",
  "type": "Term",
  "options": [
   {
    "text": "CPU burst",
    "correct": true
   },
   {
    "text": "fairness mechanism",
    "correct": false
   },
   {
    "text": "schedule calculation",
    "correct": false
   },
   {
    "text": "linear address",
    "correct": false
   }
  ]
 },
 {
  "id": "t15-12",
  "w": 15,
  "n": 12,
  "p": 226,
  "key": "A",
  "stem": "For review, which statement best describes CPU scheduler?",
  "ar": "أي عبارة تصف مصطلح ⁦CPU scheduler⁩ بصورة أدق؟",
  "ex": "CPU scheduler — OS component that selects a process from the ready queue",
  "exar": "الجزء الذي يختار عملية من طابور الجاهزين",
  "type": "Description",
  "options": [
   {
    "text": "OS component that selects a process from the ready queue",
    "correct": true
   },
   {
    "text": "CPU time consumed by changing execution from one process to another",
    "correct": false
   },
   {
    "text": "Privileged address space in which kernel components execute",
    "correct": false
   },
   {
    "text": "Portion of a process outside the entry, critical, and exit sections",
    "correct": false
   }
  ]
 },
 {
  "id": "t15-13",
  "w": 15,
  "n": 13,
  "p": 226,
  "key": "B",
  "stem": "For review, which term best matches this description: principle that no single scheduling rule is best for every workload?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ اختيار الجدولة وفق طبيعة النظام",
  "ex": "environment-dependent scheduling — principle that no single scheduling rule is best for every workload",
  "exar": "اختيار الجدولة وفق طبيعة النظام",
  "type": "Term",
  "options": [
   {
    "text": "known-burst assumption",
    "correct": false
   },
   {
    "text": "environment-dependent scheduling",
    "correct": true
   },
   {
    "text": "schedule calculation",
    "correct": false
   },
   {
    "text": "symbolic address",
    "correct": false
   }
  ]
 },
 {
  "id": "t15-14",
  "w": 15,
  "n": 14,
  "p": 227,
  "key": "D",
  "stem": "For review, which statement best describes minimize?",
  "ar": "أي عبارة تصف مصطلح ⁦minimize⁩ بصورة أدق؟",
  "ex": "minimize — Optimization direction used for waiting, turnaround, and response times",
  "exar": "خفض قيمة المعيار قدر الإمكان",
  "type": "Description",
  "options": [
   {
    "text": "Kernel component that can be dynamically added or removed",
    "correct": false
   },
   {
    "text": "OS component that selects a process from the ready queue",
    "correct": false
   },
   {
    "text": "Policy such as aging that prevents permanent neglect of waiting processes",
    "correct": false
   },
   {
    "text": "Optimization direction used for waiting, turnaround, and response times",
    "correct": true
   }
  ]
 },
 {
  "id": "t15-15",
  "w": 15,
  "n": 15,
  "p": 227,
  "key": "C",
  "stem": "For review, which term best matches this description: CPU time consumed by changing execution from one process to another?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ الوقت المستهلك في تسليم التحكم",
  "ex": "dispatch overhead — CPU time consumed by changing execution from one process to another",
  "exar": "الوقت المستهلك في تسليم التحكم",
  "type": "Term",
  "options": [
   {
    "text": "symbolic address",
    "correct": false
   },
   {
    "text": "timer-based protection",
    "correct": false
   },
   {
    "text": "dispatch overhead",
    "correct": true
   },
   {
    "text": "offset",
    "correct": false
   }
  ]
 },
 {
  "id": "t15-16",
  "w": 15,
  "n": 16,
  "p": 227,
  "key": "B",
  "stem": "For review, which statement best describes schedule calculation?",
  "ar": "أي عبارة تصف مصطلح ⁦schedule calculation⁩ بصورة أدق؟",
  "ex": "schedule calculation — Procedure of building the timeline and deriving completion, turnaround, and waiting times",
  "exar": "حساب أوقات البدء والانتهاء من ترتيب التنفيذ",
  "type": "Description",
  "options": [
   {
    "text": "Event occurring when a process uses its whole time quantum without finishing",
    "correct": false
   },
   {
    "text": "Procedure of building the timeline and deriving completion, turnaround, and waiting times",
    "correct": true
   },
   {
    "text": "OS component that selects a process from the ready queue",
    "correct": false
   },
   {
    "text": "library or execution support that helps arrange a program request for a system call",
    "correct": false
   }
  ]
 },
 {
  "id": "t15-17",
  "w": 15,
  "n": 17,
  "p": 227,
  "key": "D",
  "stem": "For review, which term best matches this description: property that FCFS results can change substantially when process order changes?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ تأثر الأداء بترتيب الوصول",
  "ex": "arrival-order dependence — property that FCFS results can change substantially when process order changes",
  "exar": "تأثر الأداء بترتيب الوصول",
  "type": "Term",
  "options": [
   {
    "text": "loadable kernel module",
    "correct": false
   },
   {
    "text": "intent flag",
    "correct": false
   },
   {
    "text": "minimize",
    "correct": false
   },
   {
    "text": "arrival-order dependence",
    "correct": true
   }
  ]
 },
 {
  "id": "t15-18",
  "w": 15,
  "n": 18,
  "p": 228,
  "key": "B",
  "stem": "For review, which statement best describes prediction error?",
  "ar": "أي عبارة تصف مصطلح ⁦prediction error⁩ بصورة أدق؟",
  "ex": "prediction error — Difference between predicted and actual next CPU-burst length",
  "exar": "الفرق بين الفترة المتوقعة والفعلية",
  "type": "Description",
  "options": [
   {
    "text": "Program that translates source code into object code",
    "correct": false
   },
   {
    "text": "Difference between predicted and actual next CPU-burst length",
    "correct": true
   },
   {
    "text": "Policy such as aging that prevents permanent neglect of waiting processes",
    "correct": false
   },
   {
    "text": "Service primarily supporting efficient, safe management of the computer system",
    "correct": false
   }
  ]
 },
 {
  "id": "t15-19",
  "w": 15,
  "n": 19,
  "p": 228,
  "key": "D",
  "stem": "For review, which term best matches this description: condition under which SJF achieves minimum average waiting time for a ready set?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ الشرط الذي يتيح تحقيق أقل متوسط انتظار لمجموعة العمليات الجاهزة",
  "ex": "known-burst assumption — condition under which SJF achieves minimum average waiting time for a ready set",
  "exar": "الشرط الذي يتيح تحقيق أقل متوسط انتظار لمجموعة العمليات الجاهزة",
  "type": "Term",
  "options": [
   {
    "text": "kernel space",
    "correct": false
   },
   {
    "text": "fairness mechanism",
    "correct": false
   },
   {
    "text": "CPU scheduler",
    "correct": false
   },
   {
    "text": "known-burst assumption",
    "correct": true
   }
  ]
 },
 {
  "id": "t15-20",
  "w": 15,
  "n": 20,
  "p": 228,
  "key": "B",
  "stem": "For review, which statement best describes quantum expiration?",
  "ar": "أي عبارة تصف مصطلح ⁦quantum expiration⁩ بصورة أدق؟",
  "ex": "quantum expiration — Event occurring when a process uses its whole time quantum without finishing",
  "exar": "انتهاء المدة المحددة للدور",
  "type": "Description",
  "options": [
   {
    "text": "Program that accepts user commands and arranges for their execution",
    "correct": false
   },
   {
    "text": "Event occurring when a process uses its whole time quantum without finishing",
    "correct": true
   },
   {
    "text": "Program that translates source code into object code",
    "correct": false
   },
   {
    "text": "CPU time consumed by changing execution from one process to another",
    "correct": false
   }
  ]
 },
 {
  "id": "t15-21",
  "w": 15,
  "n": 21,
  "p": 228,
  "key": "D",
  "stem": "For review, which term best matches this description: case in which a process finishes before its quantum expires and leaves the CPU?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ اختيار التالية فور انتهاء المهمة قبل نفاد شريحتها",
  "ex": "quantum-completion case — case in which a process finishes before its quantum expires and leaves the CPU",
  "exar": "اختيار التالية فور انتهاء المهمة قبل نفاد شريحتها",
  "type": "Term",
  "options": [
   {
    "text": "minimize",
    "correct": false
   },
   {
    "text": "remainder section",
    "correct": false
   },
   {
    "text": "timer-based protection",
    "correct": false
   },
   {
    "text": "quantum-completion case",
    "correct": true
   }
  ]
 },
 {
  "id": "t15-22",
  "w": 15,
  "n": 22,
  "p": 228,
  "key": "A",
  "stem": "For review, which statement best describes fairness mechanism?",
  "ar": "أي عبارة تصف مصطلح ⁦fairness mechanism⁩ بصورة أدق؟",
  "ex": "fairness mechanism — Policy such as aging that prevents permanent neglect of waiting processes",
  "exar": "آلية تقلل إهمال العمليات المنتظرة",
  "type": "Description",
  "options": [
   {
    "text": "Policy such as aging that prevents permanent neglect of waiting processes",
    "correct": true
   },
   {
    "text": "Privileged address space in which kernel components execute",
    "correct": false
   },
   {
    "text": "Peterson-solution variable indicating that a process wants to enter its critical section",
    "correct": false
   },
   {
    "text": "CPU time consumed by changing execution from one process to another",
    "correct": false
   }
  ]
 },
 {
  "id": "t15-23",
  "w": 15,
  "n": 23,
  "p": 229,
  "key": "B",
  "stem": "For review, which term best matches this description: set of ready processes with the same priority that may be ordered by another rule?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ طابور لعمليات متساوية الرتبة",
  "ex": "equal-priority queue — set of ready processes with the same priority that may be ordered by another rule",
  "exar": "طابور لعمليات متساوية الرتبة",
  "type": "Term",
  "options": [
   {
    "text": "shared-data consistency",
    "correct": false
   },
   {
    "text": "equal-priority queue",
    "correct": true
   },
   {
    "text": "environment-dependent scheduling",
    "correct": false
   },
   {
    "text": "CPU scheduler",
    "correct": false
   }
  ]
 },
 {
  "id": "t15-24",
  "w": 15,
  "n": 24,
  "p": 229,
  "key": "A",
  "stem": "For review, which statement best describes offset?",
  "ar": "أي عبارة تصف مصطلح ⁦offset⁩ بصورة أدق؟",
  "ex": "offset — Position within a page that is preserved during page-to-frame translation",
  "exar": "موضع داخل الصفحة أو المقطع",
  "type": "Description",
  "options": [
   {
    "text": "Position within a page that is preserved during page-to-frame translation",
    "correct": true
   },
   {
    "text": "set of ready processes with the same priority that may be ordered by another rule",
    "correct": false
   },
   {
    "text": "Difference between predicted and actual next CPU-burst length",
    "correct": false
   },
   {
    "text": "Service primarily supporting efficient, safe management of the computer system",
    "correct": false
   }
  ]
 },
 {
  "id": "t15-25",
  "w": 15,
  "n": 25,
  "p": 229,
  "key": "A",
  "stem": "For review, which term best matches this description: hardware-and-OS control that prevents a process from accessing memory outside its legal range?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ منع الوصول خارج المنطقة المسموحة",
  "ex": "memory protection — hardware-and-OS control that prevents a process from accessing memory outside its legal range",
  "exar": "منع الوصول خارج المنطقة المسموحة",
  "type": "Term",
  "options": [
   {
    "text": "memory protection",
    "correct": true
   },
   {
    "text": "system operation service",
    "correct": false
   },
   {
    "text": "offset",
    "correct": false
   },
   {
    "text": "run-time support",
    "correct": false
   }
  ]
 },
 {
  "id": "t15-26",
  "w": 15,
  "n": 26,
  "p": 229,
  "key": "C",
  "stem": "For review, which statement best describes linear address?",
  "ar": "أي عبارة تصف مصطلح ⁦linear address⁩ بصورة أدق؟",
  "ex": "linear address — Address produced after IA-32 segmentation and before optional paging translation",
  "exar": "ناتج جمع الأساس والإزاحة الصالحة",
  "type": "Description",
  "options": [
   {
    "text": "Service primarily supporting efficient, safe management of the computer system",
    "correct": false
   },
   {
    "text": "Position within a page that is preserved during page-to-frame translation",
    "correct": false
   },
   {
    "text": "Address produced after IA-32 segmentation and before optional paging translation",
    "correct": true
   },
   {
    "text": "assignment of main-memory space among processes",
    "correct": false
   }
  ]
 },
 {
  "id": "t15-27",
  "w": 15,
  "n": 27,
  "p": 230,
  "key": "D",
  "stem": "For review, which term best matches this description: source-program address expressed using names or symbols before translation?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ عنوان يمثل باسم في الشيفرة",
  "ex": "symbolic address — source-program address expressed using names or symbols before translation",
  "exar": "عنوان يمثل باسم في الشيفرة",
  "type": "Term",
  "options": [
   {
    "text": "equal-priority queue",
    "correct": false
   },
   {
    "text": "multiprogramming",
    "correct": false
   },
   {
    "text": "linear address",
    "correct": false
   },
   {
    "text": "symbolic address",
    "correct": true
   }
  ]
 },
 {
  "id": "t15-28",
  "w": 15,
  "n": 28,
  "p": 230,
  "key": "D",
  "stem": "For review, which statement best describes intent flag?",
  "ar": "أي عبارة تصف مصطلح ⁦intent flag⁩ بصورة أدق؟",
  "ex": "intent flag — Peterson-solution variable indicating that a process wants to enter its critical section",
  "exar": "علم يبين رغبة عملية بالدخول",
  "type": "Description",
  "options": [
   {
    "text": "library or execution support that helps arrange a program request for a system call",
    "correct": false
   },
   {
    "text": "Period during which a process executes instructions on the CPU",
    "correct": false
   },
   {
    "text": "Procedure of building the timeline and deriving completion, turnaround, and waiting times",
    "correct": false
   },
   {
    "text": "Peterson-solution variable indicating that a process wants to enter its critical section",
    "correct": true
   }
  ]
 },
 {
  "id": "t15-29",
  "w": 15,
  "n": 29,
  "p": 230,
  "key": "C",
  "stem": "For review, which term best matches this description: Portion of a process outside the entry, critical, and exit sections?",
  "ar": "أي مصطلح يطابق هذا الوصف؟ بقية الشيفرة خارج الدخول والحرج والخروج",
  "ex": "remainder section — Portion of a process outside the entry, critical, and exit sections",
  "exar": "بقية الشيفرة خارج الدخول والحرج والخروج",
  "type": "Term",
  "options": [
   {
    "text": "memory protection",
    "correct": false
   },
   {
    "text": "kernel space",
    "correct": false
   },
   {
    "text": "remainder section",
    "correct": true
   },
   {
    "text": "minimize",
    "correct": false
   }
  ]
 },
 {
  "id": "t15-30",
  "w": 15,
  "n": 30,
  "p": 230,
  "key": "A",
  "stem": "For review, which statement best describes shared-data consistency?",
  "ar": "أي عبارة تصف مصطلح ⁦shared-data consistency⁩ بصورة أدق؟",
  "ex": "shared-data consistency — goal of ensuring concurrent accesses do not produce timing-dependent incorrect results",
  "exar": "الحفاظ على صحة البيانات مع التحديثات المتزامنة",
  "type": "Description",
  "options": [
   {
    "text": "goal of ensuring concurrent accesses do not produce timing-dependent incorrect results",
    "correct": true
   },
   {
    "text": "Position within a page that is preserved during page-to-frame translation",
    "correct": false
   },
   {
    "text": "principle that no single scheduling rule is best for every workload",
    "correct": false
   },
   {
    "text": "Difference between predicted and actual next CPU-burst length",
    "correct": false
   }
  ]
 }
];
