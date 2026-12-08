// Browser adapter for the original SE 0.10.4 C++ runtime. No alternate parser.
#include "s/checker.hpp"
#include "s/modules.hpp"
#include "s/interpreter.hpp"
#include "s/error.hpp"
#include <emscripten.h>
#include <cstdio>
#include <fstream>
#include <sstream>
#include <streambuf>
#include <set>
#include <string>

namespace {
constexpr std::size_t max_output = 8192;
class BoundedOutput : public std::streambuf {
public:
  std::string data;
  bool exceeded = false;
protected:
  std::streamsize xsputn(const char* s, std::streamsize n) override {
    if(n < 0 || static_cast<std::size_t>(n) > max_output-data.size()){
      exceeded=true; throw std::runtime_error("OUTPUT_LIMIT");
    }
    data.append(s,static_cast<std::size_t>(n));return n;
  }
  int_type overflow(int_type ch) override {
    if(traits_type::eq_int_type(ch,traits_type::eof()))return traits_type::not_eof(ch);
    char c=traits_type::to_char_type(ch);xsputn(&c,1);return ch;
  }
};
std::string quote(const std::string& value) {
  std::string out="\""; const char* hex="0123456789abcdef";
  for(unsigned char c:value){
    if(c=='"'||c=='\\'){out+='\\';out+=static_cast<char>(c);}
    else if(c<32){out+="\\u00";out+=hex[c>>4];out+=hex[c&15];}
    else out+=static_cast<char>(c);
  }return out+"\"";
}
std::string reply(const std::string& status,const std::string& actual="",const std::string& detail=""){
  return "{\"status\":"+quote(status)+",\"actual\":"+quote(actual)+",\"detail\":"+quote(detail.substr(0,max_output))+"}";
}
s::ast::Program checked(const std::string& source){
  // ModuleLoader and Checker are the same entry path as the original se check/run CLI.
  const char* path="/se-practice-main.se";
  {std::ofstream file(path,std::ios::binary|std::ios::trunc);file<<source;if(!file)throw std::runtime_error("Virtual source file failed");}
  s::ModuleLoader loader;
  auto program=loader.load(path);
  std::remove(path);
  const std::set<std::string> allowed={"math","random","statistics","text","encoding","json","path","option","result","numeric","test"};
  for(const auto& m:program.modules){
    if(m.name==program.entry&&!m.builtin&&!m.native)continue;
    if(!m.builtin||m.native||!allowed.contains(m.name))
      throw s::Error({1,1},"Module '"+m.name+"' is not enabled in SE Practice WASM. Use the local official SE CLI for this module.");
  }
  s::Checker{}.check(program);
  return program;
}
}
extern "C" EMSCRIPTEN_KEEPALIVE const char* se_practice_execute(const char* src,const char* stdin_text,int check_only){
  static std::string response;
  const std::string source=src?src:"",input=stdin_text?stdin_text:"";
  if(source.size()>32768||input.size()>32768){response=reply("IE","","Source/input exceeds browser limit");return response.c_str();}
  BoundedOutput buffer;std::ostream out(&buffer);out.exceptions(std::ios::badbit|std::ios::failbit);
  bool running=false;
  try{
    const auto program=checked(source);
    if(!check_only){running=true;std::istringstream in(input);s::Interpreter interpreter(in,out);interpreter.run(program);}
    response=buffer.exceeded?reply("OLE",buffer.data,"Output limit exceeded"):reply("OK",buffer.data);
  }catch(const s::Error& e){
    response=reply(buffer.exceeded?"OLE":running?"RE":"CE",buffer.data,s::format_error(e,source,false));
  }catch(const s::RuntimeFailure& e){
    response=reply(buffer.exceeded?"OLE":running?"RE":"CE",buffer.data,e.what());
  }catch(const std::exception& e){
    response=reply(buffer.exceeded?"OLE":running?"RE":"IE",buffer.data,e.what());
  }catch(...){response=reply(buffer.exceeded?"OLE":"IE",buffer.data,"Unexpected SE runtime failure");}
  std::remove("/se-practice-main.se");
  return response.c_str();
}
