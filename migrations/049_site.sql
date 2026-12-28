CREATE INDEX idx_public_posts_order ON posts(board,display_order,id) WHERE deleted_at IS NULL AND approval_status='approved' AND visibility='public';
CREATE INDEX idx_consultation_recent ON form_submissions(form_id,created_at DESC,id,status);
UPDATE site_settings SET setting_value='["dashboard","users","posts","media","settings","modules","audit","forms"]' WHERE setting_key='enabled_modules';
INSERT INTO boards(slug,name,description,default_sort,categories_enabled,created_at,updated_at) VALUES('info','기본 정보','첫 번째 글의 제목은 학원 이름이며, 전화번호와 주소, 안내가 홈페이지 전체에 표시됩니다.','display_asc',0,unixepoch()*1000,unixepoch()*1000);
INSERT INTO board_fields(id,board_slug,field_key,field_label,field_type,required,options_json,description,placeholder,sort_order,created_at,updated_at) VALUES
 ('info-phone','info','phone','전화번호','text',1,'[]','','02-000-0000',0,unixepoch()*1000,unixepoch()*1000),
 ('info-address','info','address','주소','text',1,'[]','','',1,unixepoch()*1000,unixepoch()*1000),
 ('info-hours','info','hours','상담 시간 안내','text',0,'[]','','',2,unixepoch()*1000,unixepoch()*1000),
 ('info-notice','info','notice','오시는 길 안내','textarea',0,'[]','한 줄에 하나씩 적습니다.','',3,unixepoch()*1000,unixepoch()*1000),
 ('info-business','info','business','사업자 정보','text',0,'[]','','사업자등록번호 000-00-00000',4,unixepoch()*1000,unixepoch()*1000);
INSERT INTO posts(board,slug,title,excerpt,body,display_order,status,published,created_at,updated_at) VALUES
 ('info','info-1','조립음악학원','','<p>조립음악학원</p>',0,'published',1,unixepoch()*1000,unixepoch()*1000);
WITH v(slug,field_id,value_text) AS (VALUES
 ('info-1','info-phone','02-000-0000'),
 ('info-1','info-address','서울특별시 은평구 조립로 27, 2층'),
 ('info-1','info-hours','평일 오후 1시부터 8시까지, 토요일은 오후 2시까지입니다.'),
 ('info-1','info-notice','1층 빵집 옆 계단으로 올라오세요
아이를 데리러 오실 때 건물 앞에 10분까지 차를 세울 수 있습니다'),
 ('info-1','info-business','사업자등록번호 000-00-00000, 학원 등록 제0000호'))
INSERT INTO post_field_values(post_id,field_id,value_text,updated_at) SELECT p.id,v.field_id,v.value_text,unixepoch()*1000 FROM v JOIN posts p ON p.board='info' AND p.slug=v.slug;
INSERT INTO boards(slug,name,description,default_sort,categories_enabled,created_at,updated_at) VALUES('courses','과정','앞의 6개 글이 오선 위의 음표로 표시됩니다. 제목은 악기, 요약은 수업 소개입니다.','display_asc',0,unixepoch()*1000,unixepoch()*1000);
INSERT INTO board_fields(id,board_slug,field_key,field_label,field_type,required,options_json,description,placeholder,sort_order,created_at,updated_at) VALUES
 ('courses-age','courses','age','시작하는 나이','text',1,'[]','','6세부터',0,unixepoch()*1000,unixepoch()*1000),
 ('courses-time','courses','time','수업 시간','text',1,'[]','','주 2회 50분',1,unixepoch()*1000,unixepoch()*1000),
 ('courses-price','courses','price','한 달 수강료','text',1,'[]','','160,000원',2,unixepoch()*1000,unixepoch()*1000);
INSERT INTO posts(board,slug,title,excerpt,body,display_order,status,published,created_at,updated_at) VALUES
 ('courses','courses-1','피아노','손 모양보다 귀로 듣는 법을 먼저 배웁니다. 첫 달에 두 손으로 한 곡을 칩니다.','<p>손 모양보다 귀로 듣는 법을 먼저 배웁니다. 첫 달에 두 손으로 한 곡을 칩니다.</p>',0,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('courses','courses-2','바이올린','키에 맞는 악기를 빌려 드립니다. 활을 바로 쥐는 데 한 달을 씁니다.','<p>키에 맞는 악기를 빌려 드립니다. 활을 바로 쥐는 데 한 달을 씁니다.</p>',1,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('courses','courses-3','첼로','앉아서 켜는 악기라 자세가 편합니다. 낮은 음부터 천천히 시작합니다.','<p>앉아서 켜는 악기라 자세가 편합니다. 낮은 음부터 천천히 시작합니다.</p>',2,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('courses','courses-4','플루트','숨 쉬는 연습부터 합니다. 앞니가 모두 난 뒤에 시작하는 편이 좋습니다.','<p>숨 쉬는 연습부터 합니다. 앞니가 모두 난 뒤에 시작하는 편이 좋습니다.</p>',3,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('courses','courses-5','통기타','코드 네 개로 부를 수 있는 노래를 고릅니다. 어른 수강생이 가장 많습니다.','<p>코드 네 개로 부를 수 있는 노래를 고릅니다. 어른 수강생이 가장 많습니다.</p>',4,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('courses','courses-6','노래','말하듯 부르는 법을 배웁니다. 부르고 싶은 노래를 가져오시면 됩니다.','<p>말하듯 부르는 법을 배웁니다. 부르고 싶은 노래를 가져오시면 됩니다.</p>',5,'published',1,unixepoch()*1000,unixepoch()*1000);
WITH v(slug,field_id,value_text) AS (VALUES
 ('courses-1','courses-age','6세부터'),
 ('courses-1','courses-time','주 2회 50분'),
 ('courses-1','courses-price','160,000원'),
 ('courses-2','courses-age','7세부터'),
 ('courses-2','courses-time','주 1회 50분'),
 ('courses-2','courses-price','150,000원'),
 ('courses-3','courses-age','8세부터'),
 ('courses-3','courses-time','주 1회 50분'),
 ('courses-3','courses-price','160,000원'),
 ('courses-4','courses-age','9세부터'),
 ('courses-4','courses-time','주 1회 50분'),
 ('courses-4','courses-price','150,000원'),
 ('courses-5','courses-age','10세부터'),
 ('courses-5','courses-time','주 1회 60분'),
 ('courses-5','courses-price','130,000원'),
 ('courses-6','courses-age','8세부터'),
 ('courses-6','courses-time','주 1회 50분'),
 ('courses-6','courses-price','140,000원'))
INSERT INTO post_field_values(post_id,field_id,value_text,updated_at) SELECT p.id,v.field_id,v.value_text,unixepoch()*1000 FROM v JOIN posts p ON p.board='courses' AND p.slug=v.slug;
INSERT INTO boards(slug,name,description,default_sort,categories_enabled,created_at,updated_at) VALUES('lessons','시간표','글 하나가 수업 하나입니다. 제목은 과정 이름과 같게 적고 요일과 시작, 끝 시각을 넣습니다.','display_asc',0,unixepoch()*1000,unixepoch()*1000);
INSERT INTO board_fields(id,board_slug,field_key,field_label,field_type,required,options_json,description,placeholder,sort_order,created_at,updated_at) VALUES
 ('lessons-day','lessons','day','요일','text',1,'[]','','월',0,unixepoch()*1000,unixepoch()*1000),
 ('lessons-start','lessons','start','시작','text',1,'[]','','14:00',1,unixepoch()*1000,unixepoch()*1000),
 ('lessons-end','lessons','end','끝','text',1,'[]','','14:50',2,unixepoch()*1000,unixepoch()*1000),
 ('lessons-level','lessons','level','대상','text',0,'[]','','초등 저학년',3,unixepoch()*1000,unixepoch()*1000);
INSERT INTO posts(board,slug,title,excerpt,body,display_order,status,published,created_at,updated_at) VALUES
 ('lessons','lessons-1','피아노','','<p>피아노</p>',0,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('lessons','lessons-2','피아노','','<p>피아노</p>',1,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('lessons','lessons-3','통기타','','<p>통기타</p>',2,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('lessons','lessons-4','바이올린','','<p>바이올린</p>',3,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('lessons','lessons-5','노래','','<p>노래</p>',4,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('lessons','lessons-6','피아노','','<p>피아노</p>',5,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('lessons','lessons-7','피아노','','<p>피아노</p>',6,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('lessons','lessons-8','피아노','','<p>피아노</p>',7,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('lessons','lessons-9','플루트','','<p>플루트</p>',8,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('lessons','lessons-10','첼로','','<p>첼로</p>',9,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('lessons','lessons-11','바이올린','','<p>바이올린</p>',10,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('lessons','lessons-12','통기타','','<p>통기타</p>',11,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('lessons','lessons-13','피아노','','<p>피아노</p>',12,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('lessons','lessons-14','노래','','<p>노래</p>',13,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('lessons','lessons-15','피아노','','<p>피아노</p>',14,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('lessons','lessons-16','첼로','','<p>첼로</p>',15,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('lessons','lessons-17','플루트','','<p>플루트</p>',16,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('lessons','lessons-18','피아노','','<p>피아노</p>',17,'published',1,unixepoch()*1000,unixepoch()*1000);
WITH v(slug,field_id,value_text) AS (VALUES
 ('lessons-1','lessons-day','월'),
 ('lessons-1','lessons-start','14:00'),
 ('lessons-1','lessons-end','14:50'),
 ('lessons-1','lessons-level','유치부'),
 ('lessons-2','lessons-day','월'),
 ('lessons-2','lessons-start','16:00'),
 ('lessons-2','lessons-end','16:50'),
 ('lessons-2','lessons-level','초등'),
 ('lessons-3','lessons-day','월'),
 ('lessons-3','lessons-start','19:00'),
 ('lessons-3','lessons-end','20:00'),
 ('lessons-3','lessons-level','어른'),
 ('lessons-4','lessons-day','화'),
 ('lessons-4','lessons-start','15:00'),
 ('lessons-4','lessons-end','15:50'),
 ('lessons-4','lessons-level','초등'),
 ('lessons-5','lessons-day','화'),
 ('lessons-5','lessons-start','17:00'),
 ('lessons-5','lessons-end','17:50'),
 ('lessons-5','lessons-level','초등'),
 ('lessons-6','lessons-day','화'),
 ('lessons-6','lessons-start','18:30'),
 ('lessons-6','lessons-end','19:20'),
 ('lessons-6','lessons-level','어른'),
 ('lessons-7','lessons-day','수'),
 ('lessons-7','lessons-start','14:00'),
 ('lessons-7','lessons-end','14:50'),
 ('lessons-7','lessons-level','유치부'),
 ('lessons-8','lessons-day','수'),
 ('lessons-8','lessons-start','16:00'),
 ('lessons-8','lessons-end','16:50'),
 ('lessons-8','lessons-level','초등'),
 ('lessons-9','lessons-day','수'),
 ('lessons-9','lessons-start','17:30'),
 ('lessons-9','lessons-end','18:20'),
 ('lessons-9','lessons-level','초등'),
 ('lessons-10','lessons-day','목'),
 ('lessons-10','lessons-start','15:00'),
 ('lessons-10','lessons-end','15:50'),
 ('lessons-10','lessons-level','초등'),
 ('lessons-11','lessons-day','목'),
 ('lessons-11','lessons-start','16:30'),
 ('lessons-11','lessons-end','17:20'),
 ('lessons-11','lessons-level','중고생'),
 ('lessons-12','lessons-day','목'),
 ('lessons-12','lessons-start','19:00'),
 ('lessons-12','lessons-end','20:00'),
 ('lessons-12','lessons-level','어른'),
 ('lessons-13','lessons-day','금'),
 ('lessons-13','lessons-start','15:00'),
 ('lessons-13','lessons-end','15:50'),
 ('lessons-13','lessons-level','중고생'),
 ('lessons-14','lessons-day','금'),
 ('lessons-14','lessons-start','16:30'),
 ('lessons-14','lessons-end','17:20'),
 ('lessons-14','lessons-level','중고생'),
 ('lessons-15','lessons-day','금'),
 ('lessons-15','lessons-start','18:30'),
 ('lessons-15','lessons-end','19:20'),
 ('lessons-15','lessons-level','어른'),
 ('lessons-16','lessons-day','토'),
 ('lessons-16','lessons-start','10:00'),
 ('lessons-16','lessons-end','10:50'),
 ('lessons-16','lessons-level','어른'),
 ('lessons-17','lessons-day','토'),
 ('lessons-17','lessons-start','11:00'),
 ('lessons-17','lessons-end','11:50'),
 ('lessons-17','lessons-level','초등'),
 ('lessons-18','lessons-day','토'),
 ('lessons-18','lessons-start','13:00'),
 ('lessons-18','lessons-end','13:50'),
 ('lessons-18','lessons-level','초등'))
INSERT INTO post_field_values(post_id,field_id,value_text,updated_at) SELECT p.id,v.field_id,v.value_text,unixepoch()*1000 FROM v JOIN posts p ON p.board='lessons' AND p.slug=v.slug;
INSERT INTO boards(slug,name,description,default_sort,categories_enabled,created_at,updated_at) VALUES('teachers','선생님','제목은 이름, 요약은 소개이며 악기와 전공이 함께 표시됩니다.','display_asc',0,unixepoch()*1000,unixepoch()*1000);
INSERT INTO board_fields(id,board_slug,field_key,field_label,field_type,required,options_json,description,placeholder,sort_order,created_at,updated_at) VALUES
 ('teachers-instrument','teachers','instrument','가르치는 악기','text',1,'[]','','피아노',0,unixepoch()*1000,unixepoch()*1000),
 ('teachers-major','teachers','major','전공과 경력','text',0,'[]','','피아노 전공, 지도 12년',1,unixepoch()*1000,unixepoch()*1000);
INSERT INTO posts(board,slug,title,excerpt,body,display_order,status,published,created_at,updated_at) VALUES
 ('teachers','teachers-1','민다온','아이가 틀린 음을 스스로 찾을 때까지 기다립니다.','<p>아이가 틀린 음을 스스로 찾을 때까지 기다립니다.</p>',0,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('teachers','teachers-2','서이현','활 소리가 무섭지 않게, 첫 주는 손가락으로만 뜯습니다.','<p>활 소리가 무섭지 않게, 첫 주는 손가락으로만 뜯습니다.</p>',1,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('teachers','teachers-3','오하람','숨을 길게 쓰는 놀이로 수업을 시작합니다.','<p>숨을 길게 쓰는 놀이로 수업을 시작합니다.</p>',2,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('teachers','teachers-4','강태오','퇴근하고 오신 분께는 숙제를 내지 않습니다.','<p>퇴근하고 오신 분께는 숙제를 내지 않습니다.</p>',3,'published',1,unixepoch()*1000,unixepoch()*1000);
WITH v(slug,field_id,value_text) AS (VALUES
 ('teachers-1','teachers-instrument','피아노'),
 ('teachers-1','teachers-major','피아노 전공, 지도 14년'),
 ('teachers-2','teachers-instrument','바이올린, 첼로'),
 ('teachers-2','teachers-major','관현악 전공, 지도 9년'),
 ('teachers-3','teachers-instrument','플루트, 노래'),
 ('teachers-3','teachers-major','성악 전공, 지도 8년'),
 ('teachers-4','teachers-instrument','통기타'),
 ('teachers-4','teachers-major','실용음악 전공, 지도 11년'))
INSERT INTO post_field_values(post_id,field_id,value_text,updated_at) SELECT p.id,v.field_id,v.value_text,unixepoch()*1000 FROM v JOIN posts p ON p.board='teachers' AND p.slug=v.slug;
INSERT INTO boards(slug,name,description,default_sort,categories_enabled,created_at,updated_at) VALUES('weeks','첫 달','앞의 4개 글이 첫째 주부터 넷째 주까지 차례로 표시됩니다.','display_asc',0,unixepoch()*1000,unixepoch()*1000);
INSERT INTO posts(board,slug,title,excerpt,body,display_order,status,published,created_at,updated_at) VALUES
 ('weeks','weeks-1','소리를 찾습니다','건반에서 도를 찾고, 아는 노래의 첫 음을 짚어 봅니다.','<p>건반에서 도를 찾고, 아는 노래의 첫 음을 짚어 봅니다.</p>',0,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('weeks','weeks-2','오른손으로 부릅니다','한 손으로 짧은 노래를 끝까지 칩니다.','<p>한 손으로 짧은 노래를 끝까지 칩니다.</p>',1,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('weeks','weeks-3','왼손이 들어옵니다','왼손은 음 하나만 길게 누르며 오른손을 받쳐 줍니다.','<p>왼손은 음 하나만 길게 누르며 오른손을 받쳐 줍니다.</p>',2,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('weeks','weeks-4','두 손으로 한 곡','집에서 들려줄 수 있는 첫 곡을 완성합니다. 연습 영상을 보내 드립니다.','<p>집에서 들려줄 수 있는 첫 곡을 완성합니다. 연습 영상을 보내 드립니다.</p>',3,'published',1,unixepoch()*1000,unixepoch()*1000);
INSERT INTO boards(slug,name,description,default_sort,categories_enabled,created_at,updated_at) VALUES('concerts','연주회 소식','제목은 소식, 요약은 내용이며 날짜가 함께 표시됩니다.','display_asc',0,unixepoch()*1000,unixepoch()*1000);
INSERT INTO board_fields(id,board_slug,field_key,field_label,field_type,required,options_json,description,placeholder,sort_order,created_at,updated_at) VALUES
 ('concerts-date','concerts','date','날짜','text',1,'[]','','2027.02.20',0,unixepoch()*1000,unixepoch()*1000);
INSERT INTO posts(board,slug,title,excerpt,body,display_order,status,published,created_at,updated_at) VALUES
 ('concerts','concerts-1','겨울 연주회','한 해 동안 배운 곡을 가족 앞에서 연주합니다. 은평구 작은 공연장에서 오후 3시에 시작합니다.','<p>한 해 동안 배운 곡을 가족 앞에서 연주합니다. 은평구 작은 공연장에서 오후 3시에 시작합니다.</p>',0,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('concerts','concerts-2','어른 반 하우스 콘서트','통기타와 피아노 수강생 열 분이 학원에서 연주합니다. 차와 과자를 준비합니다.','<p>통기타와 피아노 수강생 열 분이 학원에서 연주합니다. 차와 과자를 준비합니다.</p>',1,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('concerts','concerts-3','악기 체험의 날','여섯 가지 악기를 하나씩 만져 볼 수 있습니다. 누구나 무료로 오실 수 있습니다.','<p>여섯 가지 악기를 하나씩 만져 볼 수 있습니다. 누구나 무료로 오실 수 있습니다.</p>',2,'published',1,unixepoch()*1000,unixepoch()*1000);
WITH v(slug,field_id,value_text) AS (VALUES
 ('concerts-1','concerts-date','2027.02.20'),
 ('concerts-2','concerts-date','2027.01.16'),
 ('concerts-3','concerts-date','2027.01.09'))
INSERT INTO post_field_values(post_id,field_id,value_text,updated_at) SELECT p.id,v.field_id,v.value_text,unixepoch()*1000 FROM v JOIN posts p ON p.board='concerts' AND p.slug=v.slug;
INSERT INTO forms(id,slug,title,description,kind,fields_json,consent_text,enabled,created_at,updated_at) VALUES('consultation','consultation','체험 수업 신청','30분 체험 수업은 무료입니다. 남겨 주시면 하루 안에 전화로 시각을 정합니다.','consultation','[{"key":"who","label":"누가 배우나요","type":"select","required":true,"options":["유치부","초등학생","중고등학생","어른"]},{"key":"course","label":"배우고 싶은 악기","type":"select","required":true,"options":["피아노","바이올린","첼로","플루트","통기타","노래"]},{"key":"level","label":"배운 적이 있나요","type":"select","required":true,"options":["처음이에요","조금 배웠어요","1년 넘게 배웠어요"]},{"key":"day","label":"편한 요일","type":"select","required":true,"options":["월","화","수","목","금","토"]},{"key":"name","label":"이름","type":"text","required":true},{"key":"phone","label":"전화번호","type":"tel","required":true},{"key":"message","label":"미리 알려 주실 내용","type":"textarea","required":false}]','이름과 전화번호, 신청 내용을 체험 수업 안내에 사용하는 데 동의합니다.',1,unixepoch()*1000,unixepoch()*1000);
