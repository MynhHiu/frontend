<script setup>
import { ref } from 'vue'

const hoTen = ref('Võ Minh Huy')
const chuyenNganh = ref('Lập trình Web')
const diaChi = ref('Đắk Lắk, Việt Nam')
const email = ref('huyvmpk03975@gmail.com')
const sdt = ref('0915003540')

const newHoTen = ref(hoTen.value)
const newChuyenNganh = ref(chuyenNganh.value)
const newDiaChi = ref(diaChi.value)
const newEmail = ref(email.value)
const newSdt = ref(sdt.value)

function updateHoTen() {
  hoTen.value = newHoTen.value
}
function updateChuyenNganh() {
  chuyenNganh.value = newChuyenNganh.value
}
function updateDiaChi() {
  diaChi.value = newDiaChi.value
}
function updateEmail() {
  email.value = newEmail.value
}
function updateSdt() {
  sdt.value = newSdt.value
}

</script>

<template>
  <div class="container">
    <div class="row justify-content-center">
      <div class="col-md-4">
        <div class="chinhAnh">
          <img class="anhDaiDien" src="./image/z5355762048079_79b6e4578deceaeda4aaf48f92e16e34.jpg" alt="">
        </div>
        <div class="hoTen">
          <h5>{{ hoTen }}</h5>
          <p>{{ chuyenNganh }}</p>
        </div>
        <div class="khungThongTin">
          <p><i class="fa-solid fa-phone"></i> {{ sdt }}</p>
          <p><i class="fa-solid fa-square-envelope"></i> {{ email }}</p>
          <p><i class="fa-solid fa-house"></i> {{ diaChi }}</p>
        </div>
        <h5>Kỹ năng</h5>
        <p>HTML, CSS and Javascript</p>
        <div class="circle"><i class="fa-solid fa-circle"></i><i class="fa-solid fa-circle"></i><i class="fa-solid fa-circle"></i><i class="fa-solid fa-circle"></i><i class="fa-solid fa-circle"></i></div>
        <p>Git, GitHub, GitLab</p>
        <div class="circle"><i class="fa-solid fa-circle"></i><i class="fa-solid fa-circle"></i><i class="fa-solid fa-circle"></i><i class="fa-solid fa-circle"></i><i class="fa-solid fa-circle"></i></div>
        <p>Thiết kế responsive cho website</p>
        <div class="circle"><i class="fa-solid fa-circle"></i><i class="fa-solid fa-circle"></i><i class="fa-solid fa-circle"></i><i class="fa-solid fa-circle"></i><i class="fa-solid fa-circle"></i></div>
        <p>Khả năng tư học và cập nhật mới công nghệ liên tục</p>
        <div class="circle"><i class="fa-solid fa-circle"></i><i class="fa-solid fa-circle"></i><i class="fa-solid fa-circle"></i><i class="fa-solid fa-circle"></i><i class="fa-solid fa-circle"></i></div>
        <p>Khả năng làm việc nhóm và giao tiếp hiệu quả</p>
        <div class="circle"><i class="fa-solid fa-circle"></i><i class="fa-solid fa-circle"></i><i class="fa-solid fa-circle"></i><i class="fa-solid fa-circle"></i><i class="fa-solid fa-circle"></i></div>
        <div class="khungThanhDoc">
          <div class="thanhDoc"></div>
          <h5>Chứng chỉ</h5>
        </div>
        <p><span class="inDam"> 2023</span><br>Ba tấm bằng tốt nghiệp</p>
        
        <div class="khungThanhDoc">
          <div class="thanhDoc"></div>
          <h5>Danh hiệu và giải thưởng</h5>
        </div>
        <p><span class="inDam"> 2016</span><br>Học xong cấp 1</p>
        <p><span class="inDam"> 2020</span><br>Học xong cấp 2</p>
        <p><span class="inDam"> 2023</span><br>Học xong cấp 3</p>

      </div>
      <div class="col-md-8">
        <div class="khungThanhDoc">
          <div class="thanhDoc"></div>
          <h5>Mục tiêu nghề nghiệp</h5>
        </div>
        <p>Trở thành Senior Front-End Developer, đam mê xây dựng giao diện người dùng thân thiện, đóng góp vào cả Front-End và Back-End.</p>
        
        <div class="khungThanhDoc">
          <div class="thanhDoc"></div>
          <h5>Học vấn</h5>
        </div>
        <p>Sinh Viên Cao Đẳng FPT</p>

        <div class="khungThanhDoc">
          <div class="thanhDoc"></div>
          <h5>Kinh nghiệm làm việc</h5>
        </div>
        <p>2021 – 2024 <br><span class="inDam">SVT Investment & Development Co., Ltd </span><br>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</p>
        <p>2018 – 2021 <br><span class="inDam">FPT Software </span><br>There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text. All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary, making this the first true generator on the Internet. It uses a dictionary of over 200 Latin words, combined with a handful of model sentence structures, to generate Lorem Ipsum which looks reasonable. The generated Lorem Ipsum is therefore always free from repetition, injected humour, or non-characteristic words etc.</p>
        <p>2016 – 2018 <br><span class="inDam">KMP Company</span><br>Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum" (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. The first line of Lorem Ipsum, "Lorem ipsum dolor sit amet..", comes from a line in section 1.10.32.</p>
      </div>
    </div>

  </div>
  <form class="form-update mt-4 p-4 bg-light rounded shadow">
    <h5 class="mb-3">Cập nhật thông tin cá nhân</h5>
    <div class="mb-3 row align-items-center">
      <label class="col-sm-2 col-form-label">Họ tên:</label>
      <div class="col-sm-7">
        <input v-model="newHoTen" type="text" class="form-control" />
      </div>
      <div class="col-sm-3">
        <button type="button" class="btn btn-primary w-100" @click="updateHoTen">Cập nhật</button>
      </div>
    </div>
    <div class="mb-3 row align-items-center">
      <label class="col-sm-2 col-form-label">Chuyên ngành:</label>
      <div class="col-sm-7">
        <input v-model="newChuyenNganh" type="text" class="form-control" />
      </div>
      <div class="col-sm-3">
        <button type="button" class="btn btn-primary w-100" @click="updateChuyenNganh">Cập nhật</button>
      </div>
    </div>
    <div class="mb-3 row align-items-center">
      <label class="col-sm-2 col-form-label">Địa chỉ:</label>
      <div class="col-sm-7">
        <input v-model="newDiaChi" type="text" class="form-control" />
      </div>
      <div class="col-sm-3">
        <button type="button" class="btn btn-primary w-100" @click="updateDiaChi">Cập nhật</button>
      </div>
    </div>
    <div class="mb-3 row align-items-center">
      <label class="col-sm-2 col-form-label">Email:</label>
      <div class="col-sm-7">
        <input v-model="newEmail" type="text" class="form-control" />
      </div>
      <div class="col-sm-3">
        <button type="button" class="btn btn-primary w-100" @click="updateEmail">Cập nhật</button>
      </div>
    </div>
    <div class="mb-3 row align-items-center">
      <label class="col-sm-2 col-form-label">Số điện thoại:</label>
      <div class="col-sm-7">
        <input v-model="newSdt" type="text" class="form-control" />
      </div>
      <div class="col-sm-3">
        <button type="button" class="btn btn-primary w-100" @click="updateSdt">Cập nhật</button>
      </div>
    </div>
  </form>
</template>

<style scoped>
body {
  font-family: Arial, sans-serif;
}
.container{
  margin-top: 20px;
  margin-bottom: 20px;
  background-image: url('./image/snapedit_1758765194037.jpg');
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center;
  width: 800px;
  padding: 20px;
}
.col-md-4{
  border-right: 2px solid rgb(199, 199, 199);
}
.anhDaiDien {
  width: 180px;
  border-radius: 50%;
  border: 5px solid rgb(199, 199, 199);
}
.chinhAnh{
  margin-top: 20px;
  margin-bottom: 20px;
  text-align: center;
}
.hoTen{
  text-align: center;
}
.hoTen h5{
  font-size: 18px;
  font-weight: bold;
}
.khungThongTin{
  background-color: #F5F5F5;
  font-size: 14px;
  padding: 10px 0px 5px 10px;
  margin: 10px 0px;
}
.khungThongTin p{
  margin-left: 0px;
}
h5{
  font-size: 15px;
  margin-left: 15px;
}
.khungThanhDoc{
  display: flex;
  align-items: center;
  margin-top: 10px;
}
.thanhDoc{
  width: 6px;
  height: 25px;
  background-color: #000;
  border-radius: 10px; /* Bo tròn cả 4 góc */
}
.khungThanhDoc h5{
  margin-left: 10px;
}
.circle{
  font-size: 12px;
  margin-right:5px;
  color: #333A4D;
  margin-left: 15px;
}
p{
  font-size: 13px;
  margin-bottom: 0px;
  margin-left: 15px;
}
.inDam{
  font-weight: bold;
  font-size: 15px;
}
</style>
