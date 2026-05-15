package com.bodycare.config;

import com.bodycare.domain.BodyPart;
import com.bodycare.domain.Category;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.convert.converter.Converter;
import org.springframework.format.FormatterRegistry;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

/**
 * 개발 중 프론트엔드(Vite dev server :5173) 에서의 CORS 허용 +
 * enum 쿼리 파라미터를 대소문자 무관하게 받기 위한 컨버터 등록.
 */
@Configuration
public class WebConfig implements WebMvcConfigurer {

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins("http://localhost:5173", "http://127.0.0.1:5173")
                .allowedMethods("GET")
                .allowedHeaders("*");
    }

    @Override
    public void addFormatters(FormatterRegistry registry) {
        registry.addConverter(new Converter<String, BodyPart>() {
            @Override
            public BodyPart convert(String source) {
                return BodyPart.valueOf(source.trim().toUpperCase());
            }
        });
        registry.addConverter(new Converter<String, Category>() {
            @Override
            public Category convert(String source) {
                return Category.valueOf(source.trim().toUpperCase());
            }
        });
    }
}
